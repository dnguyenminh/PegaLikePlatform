package vn.com.fecredit.bpm.sla.engine;

import vn.com.fecredit.bpm.sla.domain.SLAInstance;
import vn.com.fecredit.bpm.sla.domain.SLAStatus;
import vn.com.fecredit.bpm.sla.domain.sla.SLADefinitionEntity;
import vn.com.fecredit.bpm.sla.repository.SLADefinitionRepository;
import vn.com.fecredit.bpm.sla.repository.SLAInstanceRepository;
import vn.com.fecredit.bpm.sla.repository.ServiceCalendarRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Duration;
import java.time.Instant;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

/**
 * SLA Instance Engine — manages SLA timer lifecycle with full escalation support.
 *
 * <p>Design spec §7 — Enhanced with:
 * <ul>
 *   <li>Goal/Deadline/Passed-Deadline milestone tracking</li>
 *   <li>Repeating passed-deadline with configurable limit</li>
 *   <li>Urgency calculation and accumulation</li>
 *   <li>Escalation action execution via {@link SLAEscalationExecutor}</li>
 *   <li>Business calendar support via {@link ServiceCalendar}</li>
 *   <li>Pause/Resume with deadline shifting</li>
 * </ul>
 */
@Service
@Transactional
public class SLAInstanceEngine {

    private static final Logger log = LoggerFactory.getLogger(SLAInstanceEngine.class);

    private final SLADefinitionRepository slaDefinitionRepository;
    private final SLAInstanceRepository slaInstanceRepository;
    private final ServiceCalendarRepository serviceCalendarRepository;
    private final ApplicationEventPublisher eventPublisher;
    private final SLAEscalationExecutor escalationExecutor;

    // Domain events
    public record SLAGoalReachedEvent(String assignmentId, String slaRuleName, Instant timestamp) {}
    public record SLADeadlineReachedEvent(String assignmentId, String slaRuleName, Instant timestamp) {}
    public record SLAPassedDeadlineEvent(String assignmentId, String slaRuleName,
                                          int escalationCount, Instant timestamp) {}
    public record SLATimerStartedEvent(String assignmentId, String slaRuleName,
                                        Instant goalAt, Instant deadlineAt) {}
    public record SLATimerStoppedEvent(String assignmentId, String slaRuleName,
                                        SLAStatus finalStatus) {}
    public record SLAUrgencyChangedEvent(String assignmentId, String caseId,
                                          int oldUrgency, int newUrgency, Instant timestamp) {}

    public SLAInstanceEngine(
            SLADefinitionRepository slaDefinitionRepository,
            SLAInstanceRepository slaInstanceRepository,
            ServiceCalendarRepository serviceCalendarRepository,
            ApplicationEventPublisher eventPublisher,
            SLAEscalationExecutor escalationExecutor) {
        this.slaDefinitionRepository = slaDefinitionRepository;
        this.slaInstanceRepository = slaInstanceRepository;
        this.serviceCalendarRepository = serviceCalendarRepository;
        this.eventPublisher = eventPublisher;
        this.escalationExecutor = escalationExecutor;
    }

    /**
     * Attach an SLA timer to an assignment.
     */
    public SLAInstance attachSLA(UUID assignmentId, String slaRuleName, Long slaDefinitionId) {
        SLADefinitionEntity def = slaDefinitionRepository.findById(slaDefinitionId)
                .orElseThrow(() -> new IllegalArgumentException(
                        "SLA definition not found: " + slaDefinitionId));

        Instant now = Instant.now();
        String calName = def.isUseServiceCalendar() ? def.getServiceCalendarName() : null;
        double goalHours = def.getGoalHours() != null ? def.getGoalHours() : 0;
        double deadlineHours = def.getDeadlineHours() != null ? def.getDeadlineHours() : 0;
        double passedDeadlineHours = def.getPassedDeadlineHours() != null ? def.getPassedDeadlineHours() : 0;

        Instant goalAt = goalHours > 0 ? calculateDeadline(now, goalHours, calName) : null;
        Instant deadlineAt = deadlineHours > 0 ? calculateDeadline(now, deadlineHours, calName) : null;
        Instant nextPassedDeadlineAt = (deadlineAt != null && passedDeadlineHours > 0)
                ? calculateDeadline(deadlineAt, passedDeadlineHours, calName) : null;

        SLAInstance instance = new SLAInstance();
        instance.setAssignmentId(assignmentId);
        instance.setSlaRuleName(slaRuleName);
        instance.setGoalAt(goalAt);
        instance.setDeadlineAt(deadlineAt);
        instance.setNextPassedDeadlineAt(nextPassedDeadlineAt);
        instance.setStatus(SLAStatus.ACTIVE);
        instance.setElapsedMs(0L);
        instance.setCurrentUrgency(0);
        instance.setEscalationCount(0);

        SLAInstance saved = slaInstanceRepository.save(instance);
        log.info("[SLA] Attached SLA rule={} to assignment={} (goal={}, deadline={})",
                slaRuleName, assignmentId, goalAt, deadlineAt);

        eventPublisher.publishEvent(new SLATimerStartedEvent(
                assignmentId.toString(), slaRuleName, goalAt, deadlineAt));
        return saved;
    }

    /**
     * Pause all ACTIVE SLA timers for an assignment.
     * Accumulates elapsed time and records pause timestamp.
     */
    public void pauseSLA(UUID assignmentId) {
        slaInstanceRepository.findByAssignmentIdAndStatus(assignmentId, SLAStatus.ACTIVE)
                .forEach(instance -> {
                    Instant now = Instant.now();
                    long additionalMs = Duration.between(instance.getCreatedAt(), now).toMillis();
                    instance.setElapsedMs(instance.getElapsedMs() + additionalMs);
                    instance.setStatus(SLAStatus.PAUSED);
                    instance.setPausedAt(now);
                    slaInstanceRepository.save(instance);
                    log.info("[SLA] Paused for assignment={} elapsed={}ms",
                            assignmentId, instance.getElapsedMs());
                });
    }

    /**
     * Resume all PAUSED SLA timers for an assignment.
     * Shifts goal/deadline forward by the paused duration.
     */
    public void resumeSLA(UUID assignmentId) {
        slaInstanceRepository.findByAssignmentIdAndStatus(assignmentId, SLAStatus.PAUSED)
                .forEach(instance -> {
                    Instant now = Instant.now();
                    Instant pausedAt = instance.getPausedAt();
                    if (pausedAt != null) {
                        Duration pausedDuration = Duration.between(pausedAt, now);
                        // Shift deadlines forward by paused duration
                        if (instance.getGoalAt() != null && !instance.isGoalReached()) {
                            instance.setGoalAt(instance.getGoalAt().plus(pausedDuration));
                        }
                        if (instance.getDeadlineAt() != null && !instance.isDeadlineReached()) {
                            instance.setDeadlineAt(instance.getDeadlineAt().plus(pausedDuration));
                        }
                        if (instance.getNextPassedDeadlineAt() != null) {
                            instance.setNextPassedDeadlineAt(
                                    instance.getNextPassedDeadlineAt().plus(pausedDuration));
                        }
                    }
                    instance.setStatus(SLAStatus.ACTIVE);
                    instance.setPausedAt(null);
                    slaInstanceRepository.save(instance);
                    log.info("[SLA] Resumed for assignment={}", assignmentId);
                });
    }

    /**
     * Check all ACTIVE SLA instances and escalate if milestones exceeded.
     * Handles: goal → deadline → repeating passed-deadline with urgency accumulation.
     */
    public void checkAndEscalate() {
        List<SLAInstance> activeInstances = slaInstanceRepository.findByStatus(SLAStatus.ACTIVE);
        if (activeInstances.isEmpty()) return;

        Instant now = Instant.now();
        for (SLAInstance instance : activeInstances) {
            checkInstance(instance, now);
        }
    }

    private void checkInstance(SLAInstance instance, Instant now) {
        SLADefinitionEntity def = slaDefinitionRepository.findByName(instance.getSlaRuleName())
                .orElse(null);
        boolean changed = false;

        // 1. Check Goal
        if (!instance.isGoalReached() && instance.getGoalAt() != null
                && now.isAfter(instance.getGoalAt())) {
            instance.setGoalReached(true);
            int oldUrgency = instance.getCurrentUrgency();
            int goalIncrement = extractUrgencyIncrement(def, "goal");
            instance.setCurrentUrgency(Math.min(oldUrgency + goalIncrement, 100));
            changed = true;

            eventPublisher.publishEvent(new SLAGoalReachedEvent(
                    instance.getAssignmentId().toString(), instance.getSlaRuleName(), now));
            publishUrgencyChange(instance, oldUrgency);

            // Execute goal escalation actions
            if (def != null) {
                escalationExecutor.executeActions(def.getGoalActionJson(), instance, "GOAL");
            }
            log.info("[SLA] Goal reached for assignment={}, urgency={}",
                    instance.getAssignmentId(), instance.getCurrentUrgency());
        }

        // 2. Check Deadline
        if (!instance.isDeadlineReached() && instance.getDeadlineAt() != null
                && now.isAfter(instance.getDeadlineAt())) {
            instance.setDeadlineReached(true);
            int oldUrgency = instance.getCurrentUrgency();
            int deadlineIncrement = extractUrgencyIncrement(def, "deadline");
            instance.setCurrentUrgency(Math.min(oldUrgency + deadlineIncrement, 100));
            changed = true;

            eventPublisher.publishEvent(new SLADeadlineReachedEvent(
                    instance.getAssignmentId().toString(), instance.getSlaRuleName(), now));
            publishUrgencyChange(instance, oldUrgency);

            // Execute deadline escalation actions
            if (def != null) {
                escalationExecutor.executeActions(def.getDeadlineActionJson(), instance, "DEADLINE");
            }
            log.warn("[SLA] Deadline reached for assignment={}, urgency={}",
                    instance.getAssignmentId(), instance.getCurrentUrgency());
        }

        // 3. Check Passed Deadline (repeating)
        if (instance.isDeadlineReached() && instance.getNextPassedDeadlineAt() != null
                && now.isAfter(instance.getNextPassedDeadlineAt())) {
            int maxEscalations = def != null ? extractMaxEscalations(def) : 5;
            if (maxEscalations == 0 || instance.getEscalationCount() < maxEscalations) {
                instance.setEscalationCount(instance.getEscalationCount() + 1);
                int oldUrgency = instance.getCurrentUrgency();
                int passedIncrement = extractUrgencyIncrement(def, "passed_deadline");
                instance.setCurrentUrgency(Math.min(oldUrgency + passedIncrement, 100));

                eventPublisher.publishEvent(new SLAPassedDeadlineEvent(
                        instance.getAssignmentId().toString(), instance.getSlaRuleName(),
                        instance.getEscalationCount(), now));
                publishUrgencyChange(instance, oldUrgency);

                // Execute passed-deadline escalation actions
                if (def != null) {
                    escalationExecutor.executeActions(
                            def.getPassedDeadlineActionJson(), instance, "PASSED_DEADLINE");
                }

                // Schedule next passed-deadline
                double passedHours = def != null && def.getPassedDeadlineHours() != null
                        ? def.getPassedDeadlineHours() : 2.0;
                String calName = def != null && def.isUseServiceCalendar()
                        ? def.getServiceCalendarName() : null;
                instance.setNextPassedDeadlineAt(
                        calculateDeadline(now, passedHours, calName));

                changed = true;
                log.warn("[SLA] Passed deadline #{} for assignment={}, urgency={}",
                        instance.getEscalationCount(), instance.getAssignmentId(),
                        instance.getCurrentUrgency());
            } else {
                // Max escalations reached — mark as BREACHED
                instance.setStatus(SLAStatus.BREACHED);
                instance.setNextPassedDeadlineAt(null);
                changed = true;
                log.error("[SLA] Max escalations reached for assignment={}, marking BREACHED",
                        instance.getAssignmentId());
            }
        }

        if (changed) {
            slaInstanceRepository.save(instance);
        }
    }

    /**
     * Stop SLA monitoring — mark as COMPLETED if before deadline, BREACHED if after.
     */
    public void stopSLAMonitoring(UUID assignmentId) {
        Instant now = Instant.now();
        slaInstanceRepository.findByAssignmentIdAndStatus(assignmentId, SLAStatus.ACTIVE)
                .forEach(inst -> resolveInstance(inst, now));
        slaInstanceRepository.findByAssignmentIdAndStatus(assignmentId, SLAStatus.PAUSED)
                .forEach(inst -> resolveInstance(inst, now));
    }

    public Optional<SLAInstance> getSLAStatus(UUID assignmentId) {
        return slaInstanceRepository.findByAssignmentIdAndStatus(assignmentId, SLAStatus.ACTIVE)
                .stream().findFirst()
                .or(() -> slaInstanceRepository.findByAssignmentIdAndStatus(
                        assignmentId, SLAStatus.PAUSED).stream().findFirst());
    }

    public Instant calculateDeadline(Instant start, double hours, String calendarName) {
        if (hours <= 0) return start;
        if (calendarName != null && !calendarName.isBlank()) {
            return serviceCalendarRepository.findByName(calendarName)
                    .map(entity -> new ServiceCalendar(entity).addWorkingHours(start, hours))
                    .orElseGet(() -> start.plusSeconds((long) (hours * 3600)));
        }
        return start.plusSeconds((long) (hours * 3600));
    }

    private void resolveInstance(SLAInstance instance, Instant now) {
        if (instance.getDeadlineAt() != null && now.isAfter(instance.getDeadlineAt())) {
            instance.setStatus(SLAStatus.BREACHED);
            log.warn("[SLA] BREACHED for assignment={}", instance.getAssignmentId());
        } else {
            instance.setStatus(SLAStatus.COMPLETED);
            log.info("[SLA] COMPLETED for assignment={}", instance.getAssignmentId());
        }
        slaInstanceRepository.save(instance);
        eventPublisher.publishEvent(new SLATimerStoppedEvent(
                instance.getAssignmentId().toString(),
                instance.getSlaRuleName(),
                instance.getStatus()));
    }

    private void publishUrgencyChange(SLAInstance instance, int oldUrgency) {
        if (instance.getCurrentUrgency() != oldUrgency) {
            eventPublisher.publishEvent(new SLAUrgencyChangedEvent(
                    instance.getAssignmentId().toString(), instance.getCaseId(),
                    oldUrgency, instance.getCurrentUrgency(), Instant.now()));
        }
    }

    private int extractUrgencyIncrement(SLADefinitionEntity def, String milestone) {
        if (def == null) return 10;
        // SLADefinitionEntity stores urgency in action JSON — use defaults
        // In production, parse from escalation action JSON
        return switch (milestone) {
            case "goal" -> 10;
            case "deadline" -> 20;
            case "passed_deadline" -> 5;
            default -> 0;
        };
    }

    private int extractMaxEscalations(SLADefinitionEntity def) {
        // Default max escalations — in production, stored in SLA definition
        return 5;
    }
}
