package vn.com.fecredit.bpm.case_.api;

import com.fasterxml.jackson.databind.JsonNode;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import vn.com.fecredit.bpm.case_.domain.*;
import vn.com.fecredit.bpm.case_.service.AssignmentRouter;
import vn.com.fecredit.bpm.case_.service.AssignmentService;
import vn.com.fecredit.bpm.case_.service.AttachmentService;
import vn.com.fecredit.bpm.case_.service.CaseService;
import vn.com.fecredit.bpm.case_.service.PulseService;

import java.security.Principal;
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

    @ExceptionHandler(IllegalStateException.class)
    @ResponseStatus(HttpStatus.CONFLICT)
    public java.util.Map<String, String> handleConflict(IllegalStateException ex) {
        return java.util.Map.of("error", "CONFLICT", "message", ex.getMessage());
    }

    @ExceptionHandler(IllegalArgumentException.class)
    public org.springframework.http.ResponseEntity<java.util.Map<String, String>> handleIllegalArgument(IllegalArgumentException ex) {
        String msg = ex.getMessage();
        if (msg != null && (msg.contains("not found") || msg.contains("Not found"))) {
            return org.springframework.http.ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(java.util.Map.of("error", "NOT_FOUND", "message", msg));
        }
        return org.springframework.http.ResponseEntity.status(HttpStatus.BAD_REQUEST)
            .body(java.util.Map.of("error", "BAD_REQUEST", "message", msg != null ? msg : "Bad request"));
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
            @RequestParam(required = false) String caseType,
            @RequestParam(name = "class", required = false) String className) {
        String effectiveType = caseType != null ? caseType : className;
        if (status != null) {
            return caseService.searchByJsonProperty("status", status);
        }
        if (effectiveType != null) {
            return caseService.searchByJsonProperty("caseType", effectiveType);
        }
        return caseService.getAllCases();
    }

    @GetMapping("/cases/{caseId}")
    public CaseInstance getCase(@PathVariable String caseId) {
        return caseService.getCase(caseId);
    }

    @PostMapping("/cases/{caseId}/advance")
    public CaseInstance advanceStage(@PathVariable String caseId,
                                     @RequestBody(required = false) AdvanceStageRequest request) {
        if (request == null) {
            request = new AdvanceStageRequest(null, null, null, null, null, null, null, null);
        }
        // Support targetStage and returnToStage for alternate stage routing
        String nextStage = request.nextStage();
        if (nextStage == null || nextStage.isBlank()) {
            nextStage = request.targetStage();
        }
        if (nextStage == null || nextStage.isBlank()) {
            nextStage = request.returnToStage();
        }
        if (nextStage == null) nextStage = "";

        // Resolve type from 'type' or 'transition' field
        String rawType = request.type();
        if (rawType == null || rawType.isBlank()) {
            rawType = request.transition();
        }
        if (rawType == null || rawType.isBlank()) {
            rawType = "AUTO_ADVANCE";
        }
        String type = rawType.toUpperCase().replace("-", "_");

        StageTransition transition = switch (type) {
            case "AUTO_ADVANCE", "AUTOADVANCE" -> new StageTransition.AutoAdvance(nextStage);
            case "MANUAL_ADVANCE", "MANUALADVANCE" -> new StageTransition.ManualAdvance(
                    nextStage, request.requiredRole());
            case "CONDITIONAL_ADVANCE", "CONDITIONALADVANCE" -> new StageTransition.ConditionalAdvance(
                    nextStage, request.whenExpression());
            default -> throw new IllegalArgumentException("Invalid transition type: " + rawType);
        };
        return caseService.advanceStage(caseId, transition);
    }

    @PostMapping("/cases/{caseId}/reopen")
    public CaseInstance reopenCase(@PathVariable String caseId) {
        return caseService.reopenCase(caseId);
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

    @DeleteMapping("/cases/{caseId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteCase(@PathVariable String caseId) {
        caseService.deleteCase(caseId);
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
    public List<Assignment> getWorklist(@RequestParam(required = false) String operatorId,
                                        Principal principal) {
        if ((operatorId == null || operatorId.isBlank()) && principal != null) {
            operatorId = principal.getName();
        }
        if (operatorId == null || operatorId.isBlank()) {
            operatorId = "anonymous";
        }
        return assignmentService.getWorklist(operatorId);
    }

    @GetMapping("/workbaskets/{name}")
    public List<Assignment> getWorkbasket(@PathVariable String name) {
        return assignmentService.getWorkbasket(name);
    }

    @GetMapping("/assignments/{id}")
    public Assignment getAssignment(@PathVariable String id) {
        return assignmentService.getAssignment(resolveAssignmentId(id));
    }

    @PostMapping("/assignments/{id}/complete")
    public Assignment completeAssignment(@PathVariable String id,
                                          @RequestBody(required = false) CompleteAssignmentRequest request) {
        var assignment = assignmentService.completeAssignment(resolveAssignmentId(id));
        // Handle flow actions that affect case status
        if (request != null && request.action() != null) {
            String action = request.action();
            String caseId = assignment.getCaseId();
            if ("Reject".equalsIgnoreCase(action)) {
                caseService.resolveCase(caseId, "Rejected");
            } else if ("Approve".equalsIgnoreCase(action)) {
                caseService.advanceStage(caseId,
                    new StageTransition.AutoAdvance(""));
            } else if ("Submit".equalsIgnoreCase(action)) {
                caseService.advanceStage(caseId,
                    new StageTransition.AutoAdvance("Thẩm Định"));
            }
        }
        return assignment;
    }

    @PostMapping("/assignments/{id}/claim")
    public Assignment claimAssignment(@PathVariable String id, Principal principal) {
        String operator = principal != null ? principal.getName() : "anonymous";
        return assignmentService.claimAssignment(resolveAssignmentId(id), operator);
    }

    @PostMapping("/assignments")
    @ResponseStatus(HttpStatus.CREATED)
    public Assignment createAssignment(@RequestBody CreateAssignmentRequest req) {
        AssignmentRouter router;
        if (req.workQueue() != null && !req.workQueue().isBlank()) {
            router = new AssignmentRouter.ToWorkbasket(req.workQueue());
        } else {
            router = new AssignmentRouter.ToWorklist(
                req.assignTo() != null ? req.assignTo() : "admin");
        }
        return assignmentService.createAssignment(
            req.caseId(), req.flowName() != null ? req.flowName() : "DefaultFlow",
            req.shapeId() != null ? req.shapeId() : "assign1", router);
    }

    @PostMapping("/assignments/{id}/release")
    public Assignment releaseAssignment(@PathVariable String id) {
        return assignmentService.releaseAssignment(resolveAssignmentId(id));
    }

    @PostMapping("/assignments/{id}/delegate")
    public Assignment delegateAssignment(@PathVariable String id, @RequestBody DelegateRequest req) {
        return assignmentService.delegateAssignment(resolveAssignmentId(id), req.targetOperatorId());
    }

    @PostMapping("/assignments/{id}/transfer")
    public Assignment transferAssignment(@PathVariable String id, @RequestBody TransferRequest req) {
        return assignmentService.transferAssignment(resolveAssignmentId(id), req.targetWorkQueue());
    }

    private UUID resolveAssignmentId(String id) {
        if ("latest".equalsIgnoreCase(id)) {
            return assignmentService.getLatestAssignmentId();
        }
        return UUID.fromString(id);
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

    @GetMapping("/cases/{caseId}/attachments/{attachmentId}")
    public CaseAttachment getAttachment(@PathVariable String caseId, @PathVariable UUID attachmentId) {
        return attachmentService.getAttachment(attachmentId)
            .orElseThrow(() -> new IllegalArgumentException("Attachment not found: " + attachmentId));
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
    public record CreateAssignmentRequest(String caseId, String flowName, String shapeId, String assignTo, String workQueue) {}
    public record AdvanceStageRequest(String type, String nextStage, String requiredRole, String whenExpression, String targetStage, String returnToStage, String flowAction, String transition) {}
    public record ResolveCaseRequest(String resolution) {}
    public record AdjustUrgencyRequest(int urgency, String operatorId) {}
    public record AddCommentRequest(String authorId, String content, String postType, boolean isPrivate, UUID parentId) {}
    public record UploadAttachmentRequest(String fileName, String contentType, Long fileSize, String category, String uploadedBy, String storagePath) {}
    public record DelegateRequest(String targetOperatorId) {}
    public record TransferRequest(String targetWorkQueue) {}
    public record CompleteAssignmentRequest(String action, com.fasterxml.jackson.databind.JsonNode formData) {}
}
