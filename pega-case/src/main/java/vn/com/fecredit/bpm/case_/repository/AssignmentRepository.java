package vn.com.fecredit.bpm.case_.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import vn.com.fecredit.bpm.case_.domain.Assignment;
import vn.com.fecredit.bpm.case_.domain.AssignmentStatus;

import java.util.List;
import java.util.UUID;

@Repository
public interface AssignmentRepository extends JpaRepository<Assignment, UUID> {

    List<Assignment> findByAssignedToAndStatus(String assignedTo, AssignmentStatus status);

    List<Assignment> findByWorkQueueAndStatus(String workQueue, AssignmentStatus status);

    List<Assignment> findByCaseIdAndStatus(String caseId, AssignmentStatus status);

    List<Assignment> findByCaseId(String caseId);
}
