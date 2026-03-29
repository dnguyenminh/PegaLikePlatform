package vn.com.fecredit.bpm.case_.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import vn.com.fecredit.bpm.case_.domain.CaseInstance;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface CaseInstanceRepository extends JpaRepository<CaseInstance, UUID> {

    Optional<CaseInstance> findByCaseId(String caseId);

    List<CaseInstance> findByAssignedToAndStatusNot(String assignedTo, String excludeStatus);

    List<CaseInstance> findByWorkQueueAndStatusNot(String workQueue, String excludeStatus);

    List<CaseInstance> findByCaseType(String caseType);

    List<CaseInstance> findByParentCaseId(String parentCaseId);

    @Query("SELECT c FROM CaseInstance c WHERE c.status = :status AND c.caseType = :caseType")
    List<CaseInstance> findByStatusAndCaseType(@Param("status") String status, @Param("caseType") String caseType);

    @Query(value = "SELECT * FROM case_instances WHERE case_data ->> :key = :value", nativeQuery = true)
    List<CaseInstance> searchByJsonProperty(@Param("key") String key, @Param("value") String value);

    @Query(value = "SELECT * FROM case_instances WHERE case_data @> CAST(:jsonFilter AS jsonb)", nativeQuery = true)
    List<CaseInstance> searchByJsonContains(@Param("jsonFilter") String jsonFilter);
}
