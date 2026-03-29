package vn.com.fecredit.bpm.sla.engine;

import vn.com.fecredit.bpm.sla.domain.sla.SLADefinition;
import vn.com.fecredit.bpm.core.engine.event.BpmEventBus;
import vn.com.fecredit.bpm.core.engine.event.SLAEvent;
import vn.com.fecredit.bpm.sla.repository.SLARepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.*;

/**
 * SLA Engine - Service Level Agreement management.
 * Equivalent to Pega's SLA processing with Goal, Deadline, Passed Deadline intervals.
 */
@Service
@Transactional
public class SLAEngine {

    private static final Logger log = LoggerFactory.getLogger(SLAEngine.class);

    private final SLARepository slaRepo;
    private final BpmEventBus eventBus;

    public SLAEngine(SLARepository slaRepo, BpmEventBus eventBus) {
        this.slaRepo = slaRepo;
        this.eventBus = eventBus;
    }

    public SLADefinition saveSLA(SLADefinition sla) {
        var saved = slaRepo.save(sla);
        log.info("SLA saved: {} [type={}]", saved.getName(), saved.getSlaType());
        return saved;
    }

    public List<SLADefinition> listSLAs() {
        return slaRepo.findAll();
    }

    public Optional<SLADefinition> getSLA(Long id) {
        return slaRepo.findById(id);
    }

    public Optional<SLADefinition> getSLAByName(String name) {
        return slaRepo.findByName(name);
    }

    public List<SLADefinition> getSLAsByType(String slaType) {
        return slaRepo.findBySlaType(slaType);
    }

    /**
     * Calculate SLA milestones for a given start time.
     */
    public Map<String, Object> calculateMilestones(Long slaId, Instant startTime) {
        var sla = slaRepo.findById(slaId)
                .orElseThrow(() -> new RuntimeException("SLA not found: " + slaId));

        Instant goalTime = addInterval(startTime,
                sla.getGoalIntervalValue(), sla.getGoalIntervalUnit());
        Instant deadlineTime = addInterval(startTime,
                sla.getDeadlineIntervalValue(), sla.getDeadlineIntervalUnit());
        Instant passedDeadlineTime = addInterval(deadlineTime,
                sla.getPassedDeadlineIntervalValue(), sla.getPassedDeadlineIntervalUnit());

        Map<String, Object> milestones = new LinkedHashMap<>();
        milestones.put("slaName", sla.getName());
        milestones.put("slaType", sla.getSlaType());
        milestones.put("startTime", startTime.toString());
        milestones.put("goalTime", goalTime.toString());
        milestones.put("deadlineTime", deadlineTime.toString());
        milestones.put("passedDeadlineTime", passedDeadlineTime.toString());
        milestones.put("goalUrgencyIncrement", sla.getGoalUrgencyIncrement());
        milestones.put("deadlineUrgencyIncrement", sla.getDeadlineUrgencyIncrement());
        milestones.put("passedDeadlineUrgencyIncrement", sla.getPassedDeadlineUrgencyIncrement());
        milestones.put("maxEscalations", sla.getMaxEscalations());

        return milestones;
    }

    /**
     * Check SLA status for a case/assignment.
     */
    public Map<String, Object> checkSLAStatus(Long slaId, Instant startTime, Instant currentTime) {
        var sla = slaRepo.findById(slaId)
                .orElseThrow(() -> new RuntimeException("SLA not found: " + slaId));

        Instant goalTime = addInterval(startTime,
                sla.getGoalIntervalValue(), sla.getGoalIntervalUnit());
        Instant deadlineTime = addInterval(startTime,
                sla.getDeadlineIntervalValue(), sla.getDeadlineIntervalUnit());

        String status;
        int urgency = 0;

        if (currentTime.isBefore(goalTime)) {
            status = "ON_TRACK";
        } else if (currentTime.isBefore(deadlineTime)) {
            status = "GOAL_EXCEEDED";
            urgency = sla.getGoalUrgencyIncrement();

            eventBus.publish(new SLAEvent.SLAGoalReached(
                    UUID.randomUUID().toString(), "sla.goal.reached", Instant.now(),
                    null, null, Map.of("sla", sla.getName()),
                    "case", sla.getName()
            ));
        } else {
            status = "DEADLINE_EXCEEDED";
            urgency = sla.getGoalUrgencyIncrement() + sla.getDeadlineUrgencyIncrement();

            // Calculate passed deadline escalations
            Instant passedDeadlineInterval = addInterval(deadlineTime,
                    sla.getPassedDeadlineIntervalValue(), sla.getPassedDeadlineIntervalUnit());
            int escalationCount = 0;
            Instant escalationTime = passedDeadlineInterval;
            while (currentTime.isAfter(escalationTime) && escalationCount < sla.getMaxEscalations()) {
                escalationCount++;
                urgency += sla.getPassedDeadlineUrgencyIncrement();
                escalationTime = addInterval(escalationTime,
                        sla.getPassedDeadlineIntervalValue(), sla.getPassedDeadlineIntervalUnit());
            }

            if (escalationCount > 0) {
                status = "PASSED_DEADLINE";
            }

            eventBus.publish(new SLAEvent.SLADeadlineReached(
                    UUID.randomUUID().toString(), "sla.deadline.reached", Instant.now(),
                    null, null, Map.of("sla", sla.getName(), "escalations", escalationCount),
                    "case", sla.getName()
            ));
        }

        Map<String, Object> result = new LinkedHashMap<>();
        result.put("slaName", sla.getName());
        result.put("status", status);
        result.put("urgency", urgency);
        result.put("goalTime", goalTime.toString());
        result.put("deadlineTime", deadlineTime.toString());
        result.put("startTime", startTime.toString());
        result.put("currentTime", currentTime.toString());
        return result;
    }

    private Instant addInterval(Instant baseTime, int value, String unit) {
        return switch (unit) {
            case "Minutes" -> baseTime.plus(value, ChronoUnit.MINUTES);
            case "Hours" -> baseTime.plus(value, ChronoUnit.HOURS);
            case "Days" -> baseTime.plus(value, ChronoUnit.DAYS);
            default -> baseTime.plus(value, ChronoUnit.HOURS);
        };
    }
}