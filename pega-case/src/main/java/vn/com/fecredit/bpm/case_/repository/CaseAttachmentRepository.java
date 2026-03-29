package vn.com.fecredit.bpm.case_.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import vn.com.fecredit.bpm.case_.domain.CaseAttachment;

import java.util.List;
import java.util.UUID;

@Repository
public interface CaseAttachmentRepository extends JpaRepository<CaseAttachment, UUID> {
    List<CaseAttachment> findByCaseIdOrderByCreatedAtDesc(String caseId);
}
