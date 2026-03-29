package vn.com.fecredit.bpm.case_.service;

import org.springframework.context.ApplicationEventPublisher;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import vn.com.fecredit.bpm.case_.domain.*;
import vn.com.fecredit.bpm.case_.repository.AssignmentRepository;
import vn.com.fecredit.bpm.case_.repository.CaseHistoryRepository;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

@Service
@Transactional
public class AssignmentServiceImpl implements AssignmentService {

    private final AssignmentRepository assignmentRepo;
    private final CaseHistoryRepository historyRepo;
    private final ApplicationEventPublisher eventPublisher;

    public AssignmentServiceImpl(AssignmentRepository assignmentRepo,
                                 CaseHistoryRepository historyRepo,
                                 ApplicationEventPublisher eventPublisher) {
        this.assignmentRepo = assignmentRepo;
        this.historyRepo = historyRepo;
        this.eventPublisher = eventPublisher;
    }

    @Override
    public Assignment createAssignment(String caseId, String flowName,
                                       String shapeId, AssignmentRouter router) {
        var assignment = new Assignment(caseId, flowName, shapeId);
        router.route(assignment);
        assignment = assignmentRepo.save(assignment);

        historyRepo.save(new CaseHistory(
                caseId, "case.assigned", null,
                assignment.getAssignedTo() != null
                        ? assignment.getAssignedTo()
                        : assignment.getWorkQueue(),
                "system", null));

        eventPublisher.publishEvent(new CaseEvent.CaseAssigned(
                caseId, assignment.getAssignedTo(),
                assignment.getWorkQueue(), Instant.now()));

        return assignment;
    }

    @Override
    public Assignment completeAssignment(UUID assignmentId) {
        var assignment = assignmentRepo.findById(assignmentId)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Assignment not found: " + assignmentId));

        if (assignment.getStatus() != AssignmentStatus.OPEN) {
            throw new IllegalStateException(
                    "Cannot complete assignment with status: " + assignment.getStatus());
        }

        assignment.setStatus(AssignmentStatus.COMPLETED);
        assignment.setCompletedAt(Instant.now());
        return assignmentRepo.save(assignment);
    }

    @Override
    @Transactional(readOnly = true)
    public List<Assignment> getWorklist(String operatorId) {
        return assignmentRepo.findByAssignedToAndStatus(operatorId, AssignmentStatus.OPEN);
    }

    @Override
    @Transactional(readOnly = true)
    public List<Assignment> getWorkbasket(String workQueue) {
        return assignmentRepo.findByWorkQueueAndStatus(workQueue, AssignmentStatus.OPEN);
    }
}
