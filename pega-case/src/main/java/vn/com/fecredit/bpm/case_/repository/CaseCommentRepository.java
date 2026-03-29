package vn.com.fecredit.bpm.case_.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import vn.com.fecredit.bpm.case_.domain.CaseComment;

import java.util.List;
import java.util.UUID;

@Repository
public interface CaseCommentRepository extends JpaRepository<CaseComment, UUID> {
    List<CaseComment> findByCaseIdOrderByCreatedAtDesc(String caseId);
    List<CaseComment> findByParentIdOrderByCreatedAtAsc(UUID parentId);
}
