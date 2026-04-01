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
        var assignment = findAssignment(assignmentId);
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
    public Assignment getAssignment(UUID assignmentId) {
        return findAssignment(assignmentId);
    }

    @Override
    public Assignment claimAssignment(UUID assignmentId, String operatorId) {
        var assignment = findAssignment(assignmentId);
        if (assignment.getAssignedTo() != null && !assignment.getAssignedTo().isBlank()
                && !assignment.getAssignedTo().equals(operatorId)) {
            throw new IllegalStateException(
                    "Assignment already claimed by: " + assignment.getAssignedTo());
        }
        assignment.setAssignedTo(operatorId);
        return assignmentRepo.save(assignment);
    }

    @Override
    public Assignment releaseAssignment(UUID assignmentId) {
        var assignment = findAssignment(assignmentId);
        assignment.setAssignedTo(null);
        return assignmentRepo.save(assignment);
    }

    @Override
    public Assignment delegateAssignment(UUID assignmentId, String targetOperatorId) {
        var assignment = findAssignment(assignmentId);
        assignment.setAssignedTo(targetOperatorId);
        return assignmentRepo.save(assignment);
    }

    @Override
    public Assignment transferAssignment(UUID assignmentId, String targetWorkQueue) {
        var assignment = findAssignment(assignmentId);
        assignment.setWorkQueue(targetWorkQueue);
        assignment.setAssignedTo(null);
        return assignmentRepo.save(assignment);
    }

    private Assignment findAssignment(UUID assignmentId) {
        return assignmentRepo.findById(assignmentId)
                .orElseThrow(() -> new IllegalArgumentException(
                        "Assignment not found: " + assignmentId));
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

    @Override
    @Transactional(readOnly = true)
    public UUID getLatestAssignmentId() {
        return assignmentRepo.findAll(
                org.springframework.data.domain.Sort.by(org.springframework.data.domain.Sort.Direction.DESC, "createdAt"))
                .stream().findFirst()
                .map(Assignment::getId)
                .orElseThrow(() -> new IllegalArgumentException("No assignments found"));
    }
}
