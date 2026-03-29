package vn.com.fecredit.bpm.case_.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import vn.com.fecredit.bpm.case_.domain.*;
import vn.com.fecredit.bpm.case_.repository.CaseHistoryRepository;
import vn.com.fecredit.bpm.case_.repository.CaseInstanceRepository;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

/**
 * Case lifecycle implementation.
 * <p>
 * Lifecycle: New → Open → Pending-{Reason} → Resolved-{Result}
 * Every state change is audited in case_history.
 * Domain events are published for cross-module integration.
 */
@Service
@Transactional
public class CaseServiceImpl implements CaseService {

    private final CaseInstanceRepository caseRepo;
    private final CaseHistoryRepository historyRepo;
    private final ApplicationEventPublisher eventPublisher;
    private final ObjectMapper objectMapper;

    /** Default tenant for single-tenant mode */
    private static final UUID DEFAULT_TENANT = UUID.fromString("00000000-0000-0000-0000-000000000001");

    public CaseServiceImpl(CaseInstanceRepository caseRepo,
                           CaseHistoryRepository historyRepo,
                           ApplicationEventPublisher eventPublisher,
                           ObjectMapper objectMapper) {
        this.caseRepo = caseRepo;
        this.historyRepo = historyRepo;
        this.eventPublisher = eventPublisher;
        this.objectMapper = objectMapper;
    }

    @Override
    public CaseInstance createCase(String caseType, JsonNode initialData, String operatorId) {
        String caseId = generateCaseId();
        JsonNode data = initialData != null ? initialData : objectMapper.createObjectNode();

        var caseInstance = new CaseInstance(caseId, caseType, data, DEFAULT_TENANT, operatorId);
        caseInstance = caseRepo.save(caseInstance);

        recordHistory(caseId, "case.created", null, "New", operatorId, null);
        eventPublisher.publishEvent(
                new CaseEvent.CaseCreated(caseId, caseType, operatorId, Instant.now()));

        return caseInstance;
    }

    @Override
    @Transactional(readOnly = true)
    public CaseInstance getCase(String caseId) {
        return caseRepo.findByCaseId(caseId)
                .orElseThrow(() -> new IllegalArgumentException("Case not found: " + caseId));
    }

    @Override
    public CaseInstance advanceStage(String caseId, StageTransition transition) {
        var caseInstance = getCase(caseId);
        validateNotResolved(caseInstance);

        String oldStage = caseInstance.getCurrentStage();
        String newStage = transition.nextStage();
        String oldStatus = caseInstance.getStatus();

        // Set status to Open when advancing from New
        if ("New".equals(oldStatus)) {
            caseInstance.setStatus("Open");
        }

        caseInstance.setCurrentStage(newStage);
        caseInstance = caseRepo.save(caseInstance);

        recordHistory(caseId, "case.stage.entered", oldStage, newStage,
                "system", buildTransitionDetails(transition));
        eventPublisher.publishEvent(
                new CaseEvent.StageEntered(caseId, newStage, oldStage, Instant.now()));

        return caseInstance;
    }

    @Override
    public CaseInstance updateCaseData(String caseId, JsonNode patchData) {
        var caseInstance = getCase(caseId);
        validateNotResolved(caseInstance);

        JsonNode oldData = caseInstance.getCaseData();
        // Merge patch data into existing case data
        JsonNode merged = mergeJson(oldData, patchData);
        caseInstance.setCaseData(merged);
        caseInstance = caseRepo.save(caseInstance);

        recordHistory(caseId, "case.data.updated", null, null,
                "system", patchData);

        return caseInstance;
    }

    @Override
    public CaseInstance resolveCase(String caseId, String resolution) {
        var caseInstance = getCase(caseId);
        validateNotResolved(caseInstance);

        String oldStatus = caseInstance.getStatus();
        String newStatus = "Resolved-" + resolution;

        caseInstance.setStatus(newStatus);
        caseInstance.setResolvedAt(Instant.now());
        caseInstance = caseRepo.save(caseInstance);

        recordHistory(caseId, "case.resolved", oldStatus, newStatus, "system", null);
        eventPublisher.publishEvent(
                new CaseEvent.CaseResolved(caseId, resolution, Instant.now()));

        return caseInstance;
    }

    @Override
    @Transactional(readOnly = true)
    public List<CaseInstance> getWorklist(String operatorId) {
        return caseRepo.findByAssignedToAndStatusNot(operatorId, "Resolved-%");
    }

    @Override
    @Transactional(readOnly = true)
    public List<CaseInstance> getWorkbasket(String workQueue) {
        return caseRepo.findByWorkQueueAndStatusNot(workQueue, "Resolved-%");
    }

    @Override
    @Transactional(readOnly = true)
    public List<CaseHistory> getCaseHistory(String caseId) {
        return historyRepo.findByCaseIdOrderByPerformedAtAsc(caseId);
    }

    @Override
    public CaseInstance createChildCase(String parentCaseId, String caseType,
                                        JsonNode initialData, String operatorId) {
        // Validate parent exists and is not resolved
        var parent = getCase(parentCaseId);
        validateNotResolved(parent);

        String childCaseId = generateCaseId();
        JsonNode data = initialData != null ? initialData : objectMapper.createObjectNode();
        var child = new CaseInstance(childCaseId, caseType, data, DEFAULT_TENANT, operatorId);
        child.setParentCaseId(parentCaseId);
        child = caseRepo.save(child);

        recordHistory(childCaseId, "case.created", null, "New", operatorId,
                objectMapper.createObjectNode().put("parentCaseId", parentCaseId));
        recordHistory(parentCaseId, "case.child.created", null, childCaseId, operatorId, null);
        eventPublisher.publishEvent(
                new CaseEvent.CaseCreated(childCaseId, caseType, operatorId, Instant.now()));
        return child;
    }

    @Override
    public CaseInstance adjustUrgency(String caseId, int newUrgency, String operatorId) {
        var caseInstance = getCase(caseId);
        validateNotResolved(caseInstance);
        int clamped = Math.max(1, Math.min(100, newUrgency));
        int oldUrgency = caseInstance.getUrgency();
        caseInstance.setUrgency(clamped);
        caseInstance = caseRepo.save(caseInstance);
        recordHistory(caseId, "case.urgency.changed",
                String.valueOf(oldUrgency), String.valueOf(clamped), operatorId, null);
        return caseInstance;
    }

    @Override
    @Transactional(readOnly = true)
    public List<CaseInstance> getChildCases(String parentCaseId) {
        return caseRepo.findByParentCaseId(parentCaseId);
    }

    @Override
    @Transactional(readOnly = true)
    public List<CaseInstance> searchByJsonProperty(String key, String value) {
        return caseRepo.searchByJsonProperty(key, value);
    }

    @Override
    @Transactional(readOnly = true)
    public List<CaseInstance> searchByJsonContains(String jsonFilter) {
        return caseRepo.searchByJsonContains(jsonFilter);
    }

    // ─── Internal helpers ────────────────────────────────────

    private String generateCaseId() {
        // Use UUID-based unique suffix for simplicity without DB sequence dependency
        long seq = System.nanoTime() % 1_000_000 + 10001;
        return "C-" + seq;
    }

    private void validateNotResolved(CaseInstance caseInstance) {
        if (caseInstance.getStatus().startsWith("Resolved-")) {
            throw new IllegalStateException(
                    "Cannot modify resolved case: " + caseInstance.getCaseId());
        }
    }

    private void recordHistory(String caseId, String eventType, String oldValue,
                               String newValue, String performedBy, JsonNode details) {
        var history = new CaseHistory(caseId, eventType, oldValue, newValue, performedBy, details);
        historyRepo.save(history);
    }

    private JsonNode mergeJson(JsonNode base, JsonNode patch) {
        if (base == null || base.isNull()) return patch;
        if (patch == null || patch.isNull()) return base;

        ObjectNode result = base.deepCopy().isObject()
                ? (ObjectNode) base.deepCopy()
                : objectMapper.createObjectNode();

        patch.fields().forEachRemaining(entry ->
                result.set(entry.getKey(), entry.getValue()));

        return result;
    }

    private JsonNode buildTransitionDetails(StageTransition transition) {
        ObjectNode node = objectMapper.createObjectNode();
        switch (transition) {
            case StageTransition.AutoAdvance a ->
                    node.put("type", "AutoAdvance").put("nextStage", a.nextStage());
            case StageTransition.ManualAdvance m ->
                    node.put("type", "ManualAdvance")
                        .put("nextStage", m.nextStage())
                        .put("requiredRole", m.requiredRole());
            case StageTransition.ConditionalAdvance c ->
                    node.put("type", "ConditionalAdvance")
                        .put("nextStage", c.nextStage())
                        .put("whenExpression", c.whenExpression());
        }
        return node;
    }
}
