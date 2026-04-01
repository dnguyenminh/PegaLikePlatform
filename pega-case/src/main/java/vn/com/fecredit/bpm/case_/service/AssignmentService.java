package vn.com.fecredit.bpm.case_.service;

import vn.com.fecredit.bpm.case_.domain.Assignment;

import java.util.List;
import java.util.UUID;

/**
 * Service for managing assignments — worklist and workbasket operations.
 */
public interface AssignmentService {

    Assignment createAssignment(String caseId, String flowName, String shapeId, AssignmentRouter router);

    Assignment getAssignment(UUID assignmentId);

    Assignment completeAssignment(UUID assignmentId);

    Assignment claimAssignment(UUID assignmentId, String operatorId);

    Assignment releaseAssignment(UUID assignmentId);

    Assignment delegateAssignment(UUID assignmentId, String targetOperatorId);

    Assignment transferAssignment(UUID assignmentId, String targetWorkQueue);

    List<Assignment> getWorklist(String operatorId);

    List<Assignment> getWorkbasket(String workQueue);

    UUID getLatestAssignmentId();
}
