package com.antigravity.pega.service;

import com.antigravity.pega.domain.casemanagement.AssignmentEntity;
import com.antigravity.pega.engine.event.BpmEventBus;
import com.antigravity.pega.repository.AssignmentRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicInteger;

/**
 * Assignment Router — định tuyến assignment đến operator hoặc workbasket.
 * Hỗ trợ 5 chiến lược: Worklist, Workbasket, SkillBased, RoundRobin, LoadBased.
 */
@Service
@Transactional
public class AssignmentRouter {

    private static final Logger log = LoggerFactory.getLogger(AssignmentRouter.class);

    private final AssignmentRepository assignmentRepository;
    private final BpmEventBus eventBus;

    /** Bộ đếm RoundRobin theo từng nhóm (groupId → counter) */
    private final ConcurrentHashMap<String, AtomicInteger> roundRobinCounters = new ConcurrentHashMap<>();

    public AssignmentRouter(AssignmentRepository assignmentRepository, BpmEventBus eventBus) {
        this.assignmentRepository = assignmentRepository;
        this.eventBus = eventBus;
    }

    /**
     * Route assignment theo chiến lược được chỉ định.
     *
     * @param assignment    assignment cần route
     * @param strategy      chiến lược: WORKLIST, WORKBASKET, SKILL_BASED, ROUND_ROBIN, LOAD_BASED
     * @param targetId      operatorId (WORKLIST) hoặc queueId (WORKBASKET)
     * @param candidates    danh sách operator candidates (cho SKILL_BASED, ROUND_ROBIN, LOAD_BASED)
     * @param requiredSkill kỹ năng yêu cầu (cho SKILL_BASED)
     * @return assignment đã được route
     */
    public AssignmentEntity route(AssignmentEntity assignment, String strategy,
                                   String targetId, List<String> candidates, String requiredSkill) {
        log.info("Routing assignment {} với strategy={}", assignment.getAssignmentId(), strategy);

        return switch (strategy.toUpperCase()) {
            case "WORKLIST"    -> routeToWorklist(assignment, targetId);
            case "WORKBASKET"  -> routeToWorkbasket(assignment, targetId);
            case "SKILL_BASED" -> routeBySkill(assignment, candidates, requiredSkill);
            case "ROUND_ROBIN" -> routeRoundRobin(assignment, candidates, targetId);
            case "LOAD_BASED"  -> routeByLoad(assignment, candidates);
            default -> {
                log.warn("Chiến lược không hợp lệ: {}, fallback về WORKBASKET", strategy);
                yield routeToWorkbasket(assignment, "default-queue");
            }
        };
    }

    // ==================== Chiến lược Worklist ====================

    /**
     * Gán trực tiếp cho một operator cụ thể (Worklist).
     */
    private AssignmentEntity routeToWorklist(AssignmentEntity assignment, String operatorId) {
        assignment.setAssignedTo(operatorId);
        assignment.setWorkQueue(null);
        assignment.setRoutingType("Worklist");
        var saved = assignmentRepository.save(assignment);
        log.info("Assignment {} → Worklist của {}", assignment.getAssignmentId(), operatorId);
        return saved;
    }

    // ==================== Chiến lược Workbasket ====================

    /**
     * Gán vào workbasket (queue), không gán cho operator cụ thể.
     */
    private AssignmentEntity routeToWorkbasket(AssignmentEntity assignment, String queueId) {
        assignment.setWorkQueue(queueId);
        assignment.setAssignedTo(null);
        assignment.setRoutingType("Workbasket");
        var saved = assignmentRepository.save(assignment);
        log.info("Assignment {} → Workbasket {}", assignment.getAssignmentId(), queueId);
        return saved;
    }

    // ==================== Chiến lược SkillBased ====================

    /**
     * Route theo kỹ năng: tìm operator có skill phù hợp và tải thấp nhất.
     * Nếu không tìm được operator phù hợp, fallback về workbasket theo skill.
     */
    private AssignmentEntity routeBySkill(AssignmentEntity assignment,
                                           List<String> candidates, String requiredSkill) {
        if (candidates == null || candidates.isEmpty()) {
            return routeToWorkbasket(assignment, "skill-queue-" + requiredSkill);
        }

        // Tìm operator có skill phù hợp và ít assignment nhất
        String bestOperator = candidates.stream()
                .filter(op -> hasSkill(op, requiredSkill))
                .min(Comparator.comparingLong(op ->
                        assignmentRepository.countByAssignedToAndStatus(op, "Open")))
                .orElse(null);

        if (bestOperator == null) {
            log.warn("Không tìm thấy operator có skill {}, fallback về workbasket", requiredSkill);
            return routeToWorkbasket(assignment, "skill-queue-" + requiredSkill);
        }

        // Gán operator rồi đặt routing type là SkillBased
        assignment.setAssignedTo(bestOperator);
        assignment.setWorkQueue(null);
        assignment.setRoutingType("SkillBased");
        var saved = assignmentRepository.save(assignment);
        log.info("Assignment {} → SkillBased → {}", assignment.getAssignmentId(), bestOperator);
        return saved;
    }

    // ==================== Chiến lược RoundRobin ====================

    /**
     * Route theo RoundRobin: luân phiên đều giữa các operator trong nhóm.
     * Dùng AtomicInteger per-group để đảm bảo thread-safe.
     */
    private AssignmentEntity routeRoundRobin(AssignmentEntity assignment,
                                              List<String> candidates, String groupId) {
        if (candidates == null || candidates.isEmpty()) {
            return routeToWorkbasket(assignment, "rr-queue");
        }

        AtomicInteger counter = roundRobinCounters.computeIfAbsent(
                groupId != null ? groupId : "default", k -> new AtomicInteger(0));
        int index = Math.abs(counter.getAndIncrement() % candidates.size());
        String selectedOperator = candidates.get(index);

        // Gán operator rồi đặt routing type là RoundRobin
        assignment.setAssignedTo(selectedOperator);
        assignment.setWorkQueue(null);
        assignment.setRoutingType("RoundRobin");
        var saved = assignmentRepository.save(assignment);
        log.info("Assignment {} → RoundRobin → {}", assignment.getAssignmentId(), selectedOperator);
        return saved;
    }

    // ==================== Chiến lược LoadBased ====================

    /**
     * Route theo tải: phân công cho operator có ít assignment đang mở nhất.
     */
    private AssignmentEntity routeByLoad(AssignmentEntity assignment, List<String> candidates) {
        if (candidates == null || candidates.isEmpty()) {
            return routeToWorkbasket(assignment, "load-queue");
        }

        String leastLoadedOperator = candidates.stream()
                .min(Comparator.comparingLong(op ->
                        assignmentRepository.countByAssignedToAndStatus(op, "Open")))
                .orElse(candidates.get(0));

        // Gán operator rồi đặt routing type là LoadBased
        assignment.setAssignedTo(leastLoadedOperator);
        assignment.setWorkQueue(null);
        assignment.setRoutingType("LoadBased");
        var saved = assignmentRepository.save(assignment);
        log.info("Assignment {} → LoadBased → {}", assignment.getAssignmentId(), leastLoadedOperator);
        return saved;
    }

    // ==================== Auto-Transfer khi Operator bị vô hiệu hóa ====================

    /**
     * Chuyển tất cả assignment của operator bị vô hiệu hóa sang workbasket mặc định.
     * Đảm bảo không mất assignment nào khi operator bị disable.
     *
     * @param disabledOperatorId operator bị vô hiệu hóa
     * @param defaultWorkbasket  workbasket nhận assignment
     * @return số lượng assignment đã chuyển
     */
    @Transactional
    public int transferAssignmentsOnDisable(String disabledOperatorId, String defaultWorkbasket) {
        List<AssignmentEntity> openAssignments =
                assignmentRepository.findByAssignedToAndStatus(disabledOperatorId, "Open");

        for (AssignmentEntity assignment : openAssignments) {
            assignment.setAssignedTo(null);
            assignment.setWorkQueue(defaultWorkbasket);
            assignment.setRoutingType("Workbasket");
            assignmentRepository.save(assignment);
        }

        log.info("Chuyển {} assignments từ {} sang workbasket {}",
                openAssignments.size(), disabledOperatorId, defaultWorkbasket);
        return openAssignments.size();
    }

    // ==================== Escalation ====================

    /**
     * Leo thang assignment quá hạn SLA đến manager.
     *
     * @param assignmentId ID của assignment
     * @param managerId    ID của manager nhận escalation
     * @return assignment đã được escalate
     */
    @Transactional
    public AssignmentEntity escalateToManager(String assignmentId, String managerId) {
        return assignmentRepository.findByAssignmentId(assignmentId)
                .map(assignment -> {
                    String previousOperator = assignment.getAssignedTo();
                    assignment.setAssignedTo(managerId);
                    assignment.setRoutingType("Escalated");
                    assignment.setPriority(1); // Ưu tiên cao nhất
                    var saved = assignmentRepository.save(assignment);
                    log.info("Assignment {} escalated từ {} đến manager {}",
                            assignmentId, previousOperator, managerId);
                    return saved;
                })
                .orElseThrow(() -> new RuntimeException("Assignment not found: " + assignmentId));
    }

    // ==================== Utilities ====================

    /**
     * Kiểm tra operator có kỹ năng yêu cầu không.
     * Trong production: query từ operator profile/skills table.
     * Simplified: tất cả operator đều có skill nếu requiredSkill không null/blank.
     */
    private boolean hasSkill(String operatorId, String requiredSkill) {
        return requiredSkill == null || !requiredSkill.isBlank();
    }
}
