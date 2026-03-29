package vn.com.fecredit.bpm.case_.service;

import org.springframework.stereotype.Service;
import vn.com.fecredit.bpm.case_.domain.CaseComment;
import vn.com.fecredit.bpm.case_.repository.CaseCommentRepository;

import java.util.List;
import java.util.UUID;

/**
 * Pulse/Comments service (GAP-015).
 * Manages threaded comments, private comments, and post types.
 */
@Service
public class PulseService {

    private final CaseCommentRepository repository;

    public PulseService(CaseCommentRepository repository) {
        this.repository = repository;
    }

    public CaseComment addComment(CaseComment comment) {
        return repository.save(comment);
    }

    public List<CaseComment> getComments(String caseId) {
        return repository.findByCaseIdOrderByCreatedAtDesc(caseId);
    }

    public List<CaseComment> getReplies(UUID parentId) {
        return repository.findByParentIdOrderByCreatedAtAsc(parentId);
    }
}
