package vn.com.fecredit.bpm.case_.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import vn.com.fecredit.bpm.case_.domain.CaseHistory;

import java.util.List;
import java.util.UUID;

/**
 * Repository for immutable case history records.
 * Only save (insert) operations — no update or delete.
 */
@Repository
public interface CaseHistoryRepository extends JpaRepository<CaseHistory, UUID> {

    List<CaseHistory> findByCaseIdOrderByPerformedAtAsc(String caseId);

    long countByCaseId(String caseId);
}
