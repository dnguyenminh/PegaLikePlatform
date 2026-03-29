package vn.com.fecredit.bpm.case_.api;

import com.fasterxml.jackson.databind.JsonNode;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import vn.com.fecredit.bpm.case_.domain.*;
import vn.com.fecredit.bpm.case_.service.AssignmentService;
import vn.com.fecredit.bpm.case_.service.AttachmentService;
import vn.com.fecredit.bpm.case_.service.CaseService;
import vn.com.fecredit.bpm.case_.service.PulseService;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1")
public class CaseController {

    private final CaseService caseService;
    private final AssignmentService assignmentService;
    private final PulseService pulseService;
    private final AttachmentService attachmentService;

    public CaseController(CaseService caseService, AssignmentService assignmentService,
                          PulseService pulseService, AttachmentService attachmentService) {
        this.caseService = caseService;
        this.assignmentService = assignmentService;
        this.pulseService = pulseService;
        this.attachmentService = attachmentService;
    }

    // ─── Case endpoints ──────────────────────────────────────

    @PostMapping("/cases")
    @ResponseStatus(HttpStatus.CREATED)
    public CaseInstance createCase(@RequestBody CreateCaseRequest request) {
        return caseService.createCase(request.caseType(), request.initialData(),
                request.operatorId());
    }

    @GetMapping("/cases")
    public List<CaseInstance> listCases(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String caseType) {
        if (status != null && caseType != null) {
            return caseService.searchByJsonProperty("status", status);
        }
        if (caseType != null) {
            return caseService.searchByJsonProperty("caseType", caseType);
        }
        return caseService.searchByJsonContains("{}");
    }

    @GetMapping("/cases/{caseId}")
    public CaseInstance getCase(@PathVariable String caseId) {
        return caseService.getCase(caseId);
    }

    @PostMapping("/cases/{caseId}/advance")
    public CaseInstance advanceStage(@PathVariable String caseId,
                                     @RequestBody AdvanceStageRequest request) {
        StageTransition transition = switch (request.type()) {
            case "AutoAdvance" -> new StageTransition.AutoAdvance(request.nextStage());
            case "ManualAdvance" -> new StageTransition.ManualAdvance(
                    request.nextStage(), request.requiredRole());
            case "ConditionalAdvance" -> new StageTransition.ConditionalAdvance(
                    request.nextStage(), request.whenExpression());
            default -> throw new IllegalArgumentException(
                    "Unknown transition type: " + request.type());
        };
        return caseService.advanceStage(caseId, transition);
    }

    @PatchMapping("/cases/{caseId}/data")
    public CaseInstance updateCaseData(@PathVariable String caseId,
                                       @RequestBody JsonNode patchData) {
        return caseService.updateCaseData(caseId, patchData);
    }

    @PostMapping("/cases/{caseId}/resolve")
    public CaseInstance resolveCase(@PathVariable String caseId,
                                    @RequestBody ResolveCaseRequest request) {
        return caseService.resolveCase(caseId, request.resolution());
    }

    @GetMapping("/cases/{caseId}/history")
    public List<CaseHistory> getCaseHistory(@PathVariable String caseId) {
        return caseService.getCaseHistory(caseId);
    }

    @PostMapping("/cases/{caseId}/children")
    @ResponseStatus(HttpStatus.CREATED)
    public CaseInstance createChildCase(@PathVariable String caseId,
                                        @RequestBody CreateCaseRequest request) {
        return caseService.createChildCase(caseId, request.caseType(),
                request.initialData(), request.operatorId());
    }

    @GetMapping("/cases/{caseId}/children")
    public List<CaseInstance> getChildCases(@PathVariable String caseId) {
        return caseService.getChildCases(caseId);
    }

    @PatchMapping("/cases/{caseId}/urgency")
    public CaseInstance adjustUrgency(@PathVariable String caseId,
                                      @RequestBody AdjustUrgencyRequest request) {
        return caseService.adjustUrgency(caseId, request.urgency(), request.operatorId());
    }

    @GetMapping("/cases/search")
    public List<CaseInstance> searchCases(@RequestParam(required = false) String jsonKey,
                                          @RequestParam(required = false) String jsonValue,
                                          @RequestParam(required = false) String jsonFilter) {
        if (jsonFilter != null) {
            return caseService.searchByJsonContains(jsonFilter);
        }
        if (jsonKey != null && jsonValue != null) {
            return caseService.searchByJsonProperty(jsonKey, jsonValue);
        }
        return List.of();
    }

    // ─── Worklist / Workbasket endpoints ─────────────────────

    @GetMapping("/worklist")
    public List<Assignment> getWorklist(@RequestParam String operatorId) {
        return assignmentService.getWorklist(operatorId);
    }

    @GetMapping("/workbaskets/{name}")
    public List<Assignment> getWorkbasket(@PathVariable String name) {
        return assignmentService.getWorkbasket(name);
    }

    @PostMapping("/assignments/{id}/complete")
    public Assignment completeAssignment(@PathVariable UUID id) {
        return assignmentService.completeAssignment(id);
    }

    // ─── Pulse/Comments endpoints (GAP-L1) ─────────────────

    @GetMapping("/cases/{caseId}/comments")
    public List<CaseComment> getComments(@PathVariable String caseId) {
        return pulseService.getComments(caseId);
    }

    @PostMapping("/cases/{caseId}/comments")
    @ResponseStatus(HttpStatus.CREATED)
    public CaseComment addComment(@PathVariable String caseId, @RequestBody AddCommentRequest req) {
        var comment = new CaseComment();
        comment.setCaseId(caseId);
        comment.setAuthorId(req.authorId());
        comment.setContent(req.content());
        comment.setPostType(req.postType());
        comment.setPrivate(req.isPrivate());
        comment.setParentId(req.parentId());
        return pulseService.addComment(comment);
    }

    // ─── Attachment endpoints (GAP-L1) ───────────────────────

    @GetMapping("/cases/{caseId}/attachments")
    public List<CaseAttachment> getAttachments(@PathVariable String caseId) {
        return attachmentService.getAttachments(caseId);
    }

    @PostMapping("/cases/{caseId}/attachments")
    @ResponseStatus(HttpStatus.CREATED)
    public CaseAttachment uploadAttachment(@PathVariable String caseId, @RequestBody UploadAttachmentRequest req) {
        var att = new CaseAttachment();
        att.setCaseId(caseId);
        att.setFileName(req.fileName());
        att.setContentType(req.contentType());
        att.setFileSize(req.fileSize());
        att.setCategory(req.category());
        att.setUploadedBy(req.uploadedBy());
        att.setStoragePath(req.storagePath());
        return attachmentService.upload(att);
    }

    @DeleteMapping("/cases/{caseId}/attachments/{attachmentId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteAttachment(@PathVariable String caseId, @PathVariable UUID attachmentId) {
        attachmentService.delete(attachmentId);
    }

    // ─── Request DTOs ────────────────────────────────────────

    public record CreateCaseRequest(String caseType, JsonNode initialData, String operatorId) {}
    public record AdvanceStageRequest(String type, String nextStage, String requiredRole, String whenExpression) {}
    public record ResolveCaseRequest(String resolution) {}
    public record AdjustUrgencyRequest(int urgency, String operatorId) {}
    public record AddCommentRequest(String authorId, String content, String postType, boolean isPrivate, UUID parentId) {}
    public record UploadAttachmentRequest(String fileName, String contentType, Long fileSize, String category, String uploadedBy, String storagePath) {}
}
