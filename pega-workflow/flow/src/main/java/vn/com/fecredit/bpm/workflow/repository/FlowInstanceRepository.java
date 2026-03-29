package vn.com.fecredit.bpm.workflow.repository;

import vn.com.fecredit.bpm.workflow.domain.workflow.FlowInstance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FlowInstanceRepository extends JpaRepository<FlowInstance, Long> {
    List<FlowInstance> findByCaseId(String caseId);
    List<FlowInstance> findByStatus(String status);
    List<FlowInstance> findByCaseIdAndIsWaitingTrue(String caseId);
}