package com.antigravity.pega.repository;

import com.antigravity.pega.domain.casemanagement.CaseInstance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CaseInstanceRepository extends JpaRepository<CaseInstance, String> {
    List<CaseInstance> findByAssignedTo(String operatorId);
    List<CaseInstance> findByWorkQueue(String queueId);
    List<CaseInstance> findByStatus(String status);
    List<CaseInstance> findByParentCaseId(String parentCaseId);
    List<CaseInstance> findByAssignedToAndStatusNot(String operatorId, String excludeStatus);

    @Query("SELECT c FROM CaseInstance c WHERE c.status NOT IN ('Resolved-Completed', 'Resolved-Withdrawn')")
    List<CaseInstance> findAllOpen();

    @Query("SELECT COUNT(c) FROM CaseInstance c")
    long countTotal();

    @Query("SELECT c.status, COUNT(c) FROM CaseInstance c GROUP BY c.status")
    List<Object[]> countByStatus();

    @Query("SELECT DISTINCT c.workQueue FROM CaseInstance c")
    List<String> findDistinctWorkQueues();
}