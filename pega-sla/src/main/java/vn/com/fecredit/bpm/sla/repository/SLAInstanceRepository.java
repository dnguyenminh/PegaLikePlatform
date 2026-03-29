package vn.com.fecredit.bpm.sla.repository;

import vn.com.fecredit.bpm.sla.domain.SLAInstance;
import vn.com.fecredit.bpm.sla.domain.SLAStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

/**
 * Repository for {@link SLAInstance} — queries by assignmentId and status.
 */
@Repository
public interface SLAInstanceRepository extends JpaRepository<SLAInstance, UUID> {

    List<SLAInstance> findByAssignmentId(UUID assignmentId);

    List<SLAInstance> findByStatus(SLAStatus status);

    List<SLAInstance> findByAssignmentIdAndStatus(UUID assignmentId, SLAStatus status);
}
