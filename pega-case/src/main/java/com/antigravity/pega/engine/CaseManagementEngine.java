package com.antigravity.pega.engine;

import com.antigravity.pega.domain.casemanagement.*;
import com.antigravity.pega.engine.event.*;
import com.antigravity.pega.repository.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.concurrent.atomic.AtomicLong;

/**
 * Core Case Management Engine - handles case lifecycle operations.
 * Uses Java 21 features: Virtual Threads, Pattern Matching, Records.
 * Mirrors Pega Infinity 25 Case Management capabilities.
 */
@Service
public class CaseManagementEngine {

    private static final Logger log = LoggerFactory.getLogger(CaseManagementEngine.class);
    private final AtomicLong caseSequence = new AtomicLong(0);

    private final CaseTypeRepository caseTypeRepository;
    private final CaseInstanceRepository caseInstanceRepository;
    private final CaseHistoryRepository caseHistoryRepository;
    private final BpmEventBus eventBus;

    public CaseManagementEngine(CaseTypeRepository caseTypeRepository,
                                 CaseInstanceRepository caseInstanceRepository,
                                 CaseHistoryRepository caseHistoryRepository,
                                 BpmEventBus eventBus) {
        this.caseTypeRepository = caseTypeRepository;
        this.caseInstanceRepository = caseInstanceRepository;
        this.caseHistoryRepository = caseHistoryRepository;
        this.eventBus = eventBus;
    }

    // ==================== Case Type Operations ====================

    @Transactional
    public CaseType createCaseType(CaseType caseType) {
        log.info("Creating case type: {}", caseType.getName());
        // Fill in defaults for required fields to make API calls easier and avoid DB constraint violations.
        if (caseType.getLabel() == null || caseType.getLabel().isBlank()) {
            caseType.setLabel(caseType.getName());
        }
        if (caseType.getAppName() == null || caseType.getAppName().isBlank()) {
            caseType.setAppName("DefaultApp");
        }
        if (caseType.getRulesetName() == null || caseType.getRulesetName().isBlank()) {
            caseType.setRulesetName("Default");
        }
        if (caseType.getRulesetVersion() == null || caseType.getRulesetVersion().isBlank()) {
            caseType.setRulesetVersion("1.0");
        }
        if (caseType.getDataClass() == null || caseType.getDataClass().isBlank()) {
            caseType.setDataClass("Work-" + caseType.getName());
        }
        if (caseType.getStatus() == null || caseType.getStatus().isBlank()) {
            caseType.setStatus("Available");
        }
        caseType.setCreatedAt(LocalDateTime.now());
        caseType.setUpdatedAt(LocalDateTime.now());
        return caseTypeRepository.save(caseType);
    }

    public List<CaseType> getAllCaseTypes() {
        return caseTypeRepository.findAll();
    }

    public CaseType getCaseType(Long id) {
        return caseTypeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Case type not found: " + id));
    }

    public CaseType getCaseTypeByName(String name) {
        return caseTypeRepository.findByName(name)
                .orElseThrow(() -> new RuntimeException("Case type not found: " + name));
    }

    // ==================== Case Instance Operations ====================

    @Transactional
    public CaseInstance createCase(Long caseTypeId, String operatorId, Map<String, Object> initialData) {
        CaseType caseType = getCaseType(caseTypeId);
        String caseId = CaseInstance.generateCaseId(caseSequence.incrementAndGet());

        CaseInstance caseInstance = CaseInstance.builder()
                .id(caseId)
                .caseType(caseType)
                .status("New")
                .currentStage("Create")
                .priority("Medium")
                .urgency(10)
                .createdBy(operatorId)
                .caseDataJson(toJson(initialData))
                .build();

        CaseInstance saved = caseInstanceRepository.save(caseInstance);

        // Record history
        recordHistory(caseId, "Case Created", null, "New", null, "Create", operatorId, initialData);

        // Publish event
        eventBus.publishWithTrace(new CaseEvent.CaseCreated(caseId, caseType.getName(), initialData, operatorId));

        log.info("Case created: {} (type={})", caseId, caseType.getName());
        return saved;
    }

    public CaseInstance getCaseDetails(String caseId) {
        return caseInstanceRepository.findById(caseId)
                .orElseThrow(() -> new RuntimeException("Case not found: " + caseId));
    }

    public List<CaseInstance> getWorklist(String operatorId) {
        return caseInstanceRepository.findByAssignedToAndStatusNot(operatorId, "Resolved-Completed");
    }

    public List<CaseInstance> getWorkbasket(String queueId) {
        return caseInstanceRepository.findByWorkQueue(queueId);
    }

    public List<String> listWorkbaskets() {
        return caseInstanceRepository.findDistinctWorkQueues();
    }

    @Transactional
    public CaseInstance updateCaseData(String caseId, Map<String, Object> updatedData) {
        CaseInstance caseInstance = getCaseDetails(caseId);
        caseInstance.setCaseDataJson(toJson(updatedData));
        CaseInstance saved = caseInstanceRepository.save(caseInstance);
        recordHistory(caseId, "Case Data Updated", caseInstance.getStatus(), caseInstance.getStatus(),
                caseInstance.getCurrentStage(), caseInstance.getCurrentStage(), "system", updatedData);
        return saved;
    }

    @Transactional
    public void deleteCase(String caseId) {
        if (caseInstanceRepository.existsById(caseId)) {
            caseInstanceRepository.deleteById(caseId);
        }
    }

    public List<CaseInstance> getAllOpenCases() {
        return caseInstanceRepository.findAllOpen();
    }

    @Transactional
    public CaseInstance advanceStage(String caseId, String nextStage, String operatorId) {
        CaseInstance caseInstance = getCaseDetails(caseId);
        String previousStage = caseInstance.getCurrentStage();
        String previousStatus = caseInstance.getStatus();

        // Exit current stage
        eventBus.publishWithTrace(new CaseEvent.CaseStageExited(
                BpmEvent.generateEventId(), "case.stage.exited", Instant.now(),
                caseId, operatorId, Map.of(),
                caseId, previousStage, nextStage));

        // Update case
        caseInstance.setCurrentStage(nextStage);
        caseInstance.setStatus("Open");
        CaseInstance saved = caseInstanceRepository.save(caseInstance);

        // Record history
        recordHistory(caseId, "Stage Advanced", previousStatus, "Open", previousStage, nextStage, operatorId, Map.of());

        // Enter new stage
        eventBus.publishWithTrace(new CaseEvent.CaseStageEntered(
                BpmEvent.generateEventId(), "case.stage.entered", Instant.now(),
                caseId, operatorId, Map.of(),
                caseId, nextStage, previousStage));

        log.info("Case {} advanced from stage '{}' to '{}'", caseId, previousStage, nextStage);
        return saved;
    }

    @Transactional
    public CaseInstance assignCase(String caseId, String assigneeId, String routingType, String operatorId) {
        CaseInstance caseInstance = getCaseDetails(caseId);
        caseInstance.setAssignedTo(assigneeId);
        CaseInstance saved = caseInstanceRepository.save(caseInstance);

        var details = new java.util.LinkedHashMap<String, Object>();
        if (assigneeId != null) details.put("assignee", assigneeId);
        if (routingType != null) details.put("routingType", routingType);
        recordHistory(caseId, "Case Assigned", null, null, null, null, operatorId, details);

        eventBus.publishWithTrace(new CaseEvent.CaseAssigned(
            BpmEvent.generateEventId(), "case.assigned", Instant.now(),
            caseId, operatorId, Map.of(),
            caseId, assigneeId, null, routingType));

        log.info("Case {} assigned to {}", caseId, assigneeId);
        return saved;
    }

    @Transactional
    public CaseInstance resolveCase(String caseId, String resolution, String operatorId) {
        CaseInstance caseInstance = getCaseDetails(caseId);
        String previousStatus = caseInstance.getStatus();

        caseInstance.setStatus("Resolved-Completed");
        caseInstance.setCurrentStage("Resolution");
        CaseInstance saved = caseInstanceRepository.save(caseInstance);

        recordHistory(caseId, "Case Resolved", previousStatus, "Resolved-Completed",
                caseInstance.getCurrentStage(), "Resolution", operatorId,
                Map.of("resolution", resolution));

        eventBus.publishWithTrace(new CaseEvent.CaseResolved(
                BpmEvent.generateEventId(), "case.resolved", Instant.now(),
                caseId, operatorId, Map.of(),
                caseId, resolution, operatorId));

        log.info("Case {} resolved: {}", caseId, resolution);
        return saved;
    }

    @Transactional
    public CaseInstance escalateCase(String caseId, String escalateTo, String reason, int urgencyIncrease, String operatorId) {
        CaseInstance caseInstance = getCaseDetails(caseId);
        caseInstance.setAssignedTo(escalateTo);
        caseInstance.setUrgency(caseInstance.getUrgency() + urgencyIncrease);
        CaseInstance saved = caseInstanceRepository.save(caseInstance);

        recordHistory(caseId, "Case Escalated", null, null, null, null, operatorId,
                Map.of("escalatedTo", escalateTo, "reason", reason));

        eventBus.publishWithTrace(new CaseEvent.CaseEscalated(
                BpmEvent.generateEventId(), "case.escalated", Instant.now(),
                caseId, operatorId, Map.of(),
                caseId, escalateTo, reason, caseInstance.getUrgency()));

        log.info("Case {} escalated to {} (reason: {})", caseId, escalateTo, reason);
        return saved;
    }

    // ==================== History ====================

    public List<CaseHistory> getCaseHistory(String caseId) {
        return caseHistoryRepository.findByCaseIdOrderByCreatedAtDesc(caseId);
    }

    private void recordHistory(String caseId, String action, String fromStatus, String toStatus,
                                String fromStage, String toStage, String performedBy, Map<String, Object> details) {
        CaseHistory history = CaseHistory.builder()
                .caseId(caseId)
                .action(action)
                .fromStatus(fromStatus)
                .toStatus(toStatus)
                .fromStage(fromStage)
                .toStage(toStage)
                .performedBy(performedBy)
                .detailsJson(toJson(details))
                .build();
        caseHistoryRepository.save(history);
    }

    // ==================== Utilities ====================

    private String toJson(Map<String, Object> data) {
        if (data == null || data.isEmpty()) return "{}";
        try {
            var mapper = new com.fasterxml.jackson.databind.ObjectMapper();
            return mapper.writeValueAsString(data);
        } catch (Exception e) {
            return "{}";
        }
    }
}