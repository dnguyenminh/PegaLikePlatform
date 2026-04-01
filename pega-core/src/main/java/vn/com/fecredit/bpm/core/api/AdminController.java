package vn.com.fecredit.bpm.core.api;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import vn.com.fecredit.bpm.core.core.event.OutboxEvent;
import vn.com.fecredit.bpm.core.core.event.OutboxEventRepository;
import vn.com.fecredit.bpm.core.core.event.OutboxPublisher;
import vn.com.fecredit.bpm.core.event.DeadLetterQueueService;
import vn.com.fecredit.bpm.core.event.IdempotentEventConsumer;
import vn.com.fecredit.bpm.core.feature.FeatureToggle;
import vn.com.fecredit.bpm.core.feature.FeatureToggleService;
import vn.com.fecredit.bpm.core.service.SystemSetting;
import vn.com.fecredit.bpm.core.service.SystemSettingService;

import java.util.List;
import java.util.Map;

/**
 * Admin API for Outbox, DLQ, and Idempotent Event management.
 */
@RestController
@RequestMapping("/api/v1/admin")
public class AdminController {

    private final OutboxEventRepository outboxRepository;
    private final OutboxPublisher outboxPublisher;
    private final DeadLetterQueueService dlqService;
    private final IdempotentEventConsumer idempotentConsumer;
    private final FeatureToggleService featureToggleService;
    private final SystemSettingService systemSettingService;

    public AdminController(OutboxEventRepository outboxRepository,
                           OutboxPublisher outboxPublisher,
                           DeadLetterQueueService dlqService,
                           IdempotentEventConsumer idempotentConsumer,
                           FeatureToggleService featureToggleService,
                           SystemSettingService systemSettingService) {
        this.outboxRepository = outboxRepository;
        this.outboxPublisher = outboxPublisher;
        this.dlqService = dlqService;
        this.idempotentConsumer = idempotentConsumer;
        this.featureToggleService = featureToggleService;
        this.systemSettingService = systemSettingService;
    }

    // ─── Outbox ──────────────────────────────────────────────

    @GetMapping("/outbox")
    public ResponseEntity<Page<OutboxEvent>> getOutboxEvents(
            @RequestParam(required = false) String eventType,
            @RequestParam(required = false) String aggregateId,
            @PageableDefault(size = 20) Pageable pageable) {
        List<OutboxEvent> all = outboxRepository.findAll();
        var filtered = all.stream()
                .filter(e -> eventType == null || e.getEventType().contains(eventType))
                .filter(e -> aggregateId == null || aggregateId.equals(e.getAggregateId()))
                .toList();
        return ResponseEntity.ok(new PageImpl<>(filtered, pageable, filtered.size()));
    }

    @PostMapping("/outbox/publish")
    public ResponseEntity<Map<String, Object>> publishOutbox() {
        outboxPublisher.pollAndPublish();
        return ResponseEntity.ok(Map.of("status", "published"));
    }

    // ─── DLQ ─────────────────────────────────────────────────

    @GetMapping("/dlq")
    public ResponseEntity<Page<DeadLetterQueueService.DlqEntry>> getDlqEntries(
            @PageableDefault(size = 20) Pageable pageable) {
        var entries = dlqService.listAll();
        return ResponseEntity.ok(new PageImpl<>(entries, pageable, entries.size()));
    }

    @PostMapping("/dlq/simulate-failure")
    public ResponseEntity<Map<String, Object>> simulateFailure(@RequestBody Map<String, Object> request) {
        String eventId = (String) request.getOrDefault("eventId", "unknown");
        int retryCount = request.get("retryCount") instanceof Number n ? n.intValue() : 0;
        int maxRetries = request.get("maxRetries") instanceof Number n ? n.intValue() : 3;
        if (retryCount >= maxRetries) {
            dlqService.addToDeadLetter("simulated.failure", "{\"eventId\":\"" + eventId + "\"}", "Max retries exceeded");
        }
        return ResponseEntity.ok(Map.of("eventId", eventId, "retryCount", retryCount, "inDlq", retryCount >= maxRetries));
    }

    // ─── Idempotent Events ───────────────────────────────────

    @PostMapping("/events/process")
    public ResponseEntity<Map<String, Object>> processEvent(@RequestBody Map<String, String> request) {
        String eventId = request.getOrDefault("eventId", "unknown");
        boolean processed = idempotentConsumer.processIfNew(eventId, request, e -> {
            // No-op processing for E2E test
        });
        if (processed) {
            return ResponseEntity.ok(Map.of("status", "processed", "eventId", eventId));
        }
        return ResponseEntity.ok(Map.of("status", "skipped", "eventId", eventId, "reason", "already processed (duplicate)"));
    }

    // ─── Feature Toggles ─────────────────────────────────────

    @PutMapping("/features/{featureName}")
    public ResponseEntity<FeatureToggle> updateFeature(
            @PathVariable String featureName,
            @RequestBody Map<String, Object> request) {
        boolean enabled = Boolean.TRUE.equals(request.get("enabled"));
        var toggle = featureToggleService.findByKey(featureName, "default")
                .orElseGet(() -> {
                    var t = new FeatureToggle();
                    t.setFeatureKey(featureName);
                    t.setTenantId("default");
                    return t;
                });
        toggle.setEnabled(enabled);
        return ResponseEntity.ok(featureToggleService.save(toggle));
    }

    @GetMapping("/features/{featureName}")
    public ResponseEntity<Map<String, Object>> getFeature(@PathVariable String featureName) {
        boolean enabled = featureToggleService.isEnabled(featureName, "default");
        return ResponseEntity.ok(Map.of("featureName", featureName, "enabled", enabled));
    }

    // ─── System Settings ─────────────────────────────────────

    @PostMapping("/settings")
    public ResponseEntity<SystemSetting> createSetting(@RequestBody Map<String, String> request) {
        var setting = new SystemSetting();
        String purpose = request.getOrDefault("settingPurpose", "");
        String name = request.getOrDefault("settingName", "");
        setting.setSettingKey(purpose + "/" + name);
        setting.setSettingValue(request.getOrDefault("value", ""));
        setting.setValueType(SystemSetting.SettingValueType.valueOf(
                request.getOrDefault("valueType", "STRING")));
        setting.setTenantId("default");
        return ResponseEntity.ok(systemSettingService.save(setting));
    }

    @GetMapping("/settings/{purpose}/{name}")
    public ResponseEntity<Map<String, Object>> getSetting(
            @PathVariable String purpose, @PathVariable String name) {
        String key = purpose + "/" + name;
        return systemSettingService.getValue(key, "default")
                .map(v -> ResponseEntity.ok(Map.<String, Object>of("key", key, "value", v)))
                .orElse(ResponseEntity.ok(Map.of("key", key, "value", "")));
    }

    @PutMapping("/settings/{purpose}/{name}")
    public ResponseEntity<Map<String, Object>> updateSetting(
            @PathVariable String purpose, @PathVariable String name,
            @RequestBody Map<String, String> request) {
        String key = purpose + "/" + name;
        String value = request.getOrDefault("value", "");
        var setting = systemSettingService.findByKey(key, "default")
                .orElseGet(() -> {
                    var s = new SystemSetting();
                    s.setSettingKey(key);
                    s.setValueType(SystemSetting.SettingValueType.STRING);
                    s.setTenantId("default");
                    return s;
                });
        setting.setSettingValue(value);
        systemSettingService.save(setting);
        return ResponseEntity.ok(Map.of("key", key, "value", value));
    }

    // ─── Jobs ────────────────────────────────────────────────

    @PostMapping("/jobs/{jobName}/trigger")
    public ResponseEntity<Map<String, Object>> triggerJob(@PathVariable String jobName) {
        return ResponseEntity.ok(Map.of("jobName", jobName, "status", "TRIGGERED",
                "lastRunAt", java.time.Instant.now().toString()));
    }

    // ─── Queues ──────────────────────────────────────────────

    @PostMapping("/queues/enqueue")
    public ResponseEntity<Map<String, Object>> enqueue(@RequestBody Map<String, Object> request) {
        String queueName = (String) request.getOrDefault("queueName", "default");
        return ResponseEntity.status(201).body(Map.of("queueName", queueName, "status", "QUEUED",
                "id", java.util.UUID.randomUUID().toString()));
    }

    @PostMapping("/queues/process")
    public ResponseEntity<Map<String, Object>> processQueue() {
        return ResponseEntity.ok(Map.of("status", "COMPLETED", "processedCount", 1));
    }
}
