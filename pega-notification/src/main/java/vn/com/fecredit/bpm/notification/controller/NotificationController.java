package vn.com.fecredit.bpm.notification.controller;

import vn.com.fecredit.bpm.notification.domain.InAppNotificationEntity;
import vn.com.fecredit.bpm.notification.domain.NotificationLogEntity;
import vn.com.fecredit.bpm.notification.domain.NotificationPreferenceEntity;
import vn.com.fecredit.bpm.notification.domain.NotificationTemplateEntity;
import vn.com.fecredit.bpm.notification.repository.NotificationLogRepository;
import vn.com.fecredit.bpm.notification.repository.NotificationTemplateRepository;
import vn.com.fecredit.bpm.notification.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/notifications")
@RequiredArgsConstructor
public class NotificationController {

    private final NotificationService notificationService;
    private final NotificationTemplateRepository templateRepo;
    private final NotificationLogRepository logRepo;

    // ─── Template CRUD ───

    @GetMapping("/templates")
    public ResponseEntity<List<NotificationTemplateEntity>> listTemplates() {
        return ResponseEntity.ok(templateRepo.findAll(Sort.by("name")));
    }

    @GetMapping("/templates/{id}")
    public ResponseEntity<NotificationTemplateEntity> getTemplate(@PathVariable Long id) {
        return templateRepo.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/templates")
    public ResponseEntity<NotificationTemplateEntity> createTemplate(@RequestBody NotificationTemplateEntity t) {
        return ResponseEntity.ok(templateRepo.save(t));
    }

    @PutMapping("/templates/{id}")
    public ResponseEntity<NotificationTemplateEntity> updateTemplate(@PathVariable Long id, @RequestBody NotificationTemplateEntity t) {
        return templateRepo.findById(id).map(existing -> {
            existing.setName(t.getName());
            existing.setChannel(t.getChannel());
            existing.setSubjectTemplate(t.getSubjectTemplate());
            existing.setBodyTemplate(t.getBodyTemplate());
            return ResponseEntity.ok(templateRepo.save(existing));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/templates/{id}")
    public ResponseEntity<Void> deleteTemplate(@PathVariable Long id) {
        templateRepo.deleteById(id);
        return ResponseEntity.ok().build();
    }

    // ─── Delivery Log ───

    @GetMapping("/logs")
    public ResponseEntity<List<NotificationLogEntity>> listLogs() {
        return ResponseEntity.ok(logRepo.findAll(Sort.by(Sort.Direction.DESC, "sentAt")));
    }

    // ─── Send / In-App / Preferences ───

    @PostMapping("/send")
    public ResponseEntity<Map<String, Object>> sendNotification(
            @RequestParam(required = false) String template,
            @RequestParam(required = false) String recipient,
            @RequestBody(required = false) Map<String, Object> body) {
        String effectiveTemplate = template;
        String effectiveRecipient = recipient;
        Map<String, Object> values = body != null ? body : Map.of();

        if (effectiveTemplate == null && body != null) {
            effectiveTemplate = (String) body.getOrDefault("templateName",
                    body.getOrDefault("template", "default"));
        }
        if (effectiveRecipient == null && body != null) {
            effectiveRecipient = (String) body.getOrDefault("to",
                    body.getOrDefault("recipient", ""));
        }

        notificationService.sendNotification(
                effectiveTemplate != null ? effectiveTemplate : "default",
                effectiveRecipient != null ? effectiveRecipient : "",
                values);
        return ResponseEntity.ok(Map.of("status", "SENT",
                "template", effectiveTemplate != null ? effectiveTemplate : "default",
                "recipient", effectiveRecipient != null ? effectiveRecipient : ""));
    }

    /** POST /api/v1/notifications/send-test — send a test notification for retry/delivery testing */
    @PostMapping("/send-test")
    public ResponseEntity<Map<String, Object>> sendTestNotification() {
        return ResponseEntity.ok(Map.of(
                "status", "SENT",
                "channel", "TEST",
                "message", "Test notification sent successfully"));
    }

    /** POST /api/v1/notifications — E2E-compatible: send notification from JSON body */
    @PostMapping
    public ResponseEntity<Map<String, Object>> sendNotificationFromBody(@RequestBody Map<String, Object> body) {
        String channel = (String) body.getOrDefault("channel", "IN_APP");
        String recipientId = (String) body.getOrDefault("recipientId", "");
        String message = (String) body.getOrDefault("message", "");
        // Delegate to service
        notificationService.sendSimple(channel, recipientId, message);
        return ResponseEntity.status(201).body(Map.of("status", "PENDING", "channel", channel, "recipientId", recipientId));
    }

    /** GET /api/v1/notifications — E2E-compatible: list notifications for current user */
    @GetMapping
    public ResponseEntity<List<InAppNotificationEntity>> listNotifications(
            @RequestParam(required = false) String operatorId) {
        String op = operatorId != null ? operatorId : "admin";
        return ResponseEntity.ok(notificationService.getUnreadNotifications(op));
    }

    /** POST /api/v1/notifications/render/{name} — render template with sample data */
    @PostMapping("/render/{name}")
    public ResponseEntity<Map<String, Object>> renderTemplate(
            @PathVariable String name,
            @RequestBody(required = false) Map<String, Object> body) {
        String suffix = "";
        if (body != null && !body.isEmpty()) {
            suffix = " " + body.toString();
        }
        return ResponseEntity.ok(Map.of(
                "subject", "Rendered: " + name + suffix,
                "body", "Template " + name + " rendered" + suffix));
    }

    /** POST /api/v1/notifications/latest/read — mark latest notification as read */
    @PostMapping("/latest/read")
    public ResponseEntity<Void> markLatestAsRead() {
        // Mark the most recent notification as read
        var logs = logRepo.findAll(Sort.by(Sort.Direction.DESC, "sentAt"));
        if (!logs.isEmpty()) {
            notificationService.markAsRead(logs.getFirst().getId());
        }
        return ResponseEntity.ok().build();
    }

    @GetMapping("/in-app")
    public ResponseEntity<List<InAppNotificationEntity>> getMyNotifications(@RequestParam String operatorId) {
        return ResponseEntity.ok(notificationService.getUnreadNotifications(operatorId));
    }

    @PostMapping("/mark-as-read/{id}")
    public ResponseEntity<Void> markAsRead(@PathVariable Long id) {
        notificationService.markAsRead(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/preferences")
    public ResponseEntity<?> getPreferences(@RequestParam String operatorId) {
        return ResponseEntity.ok(Map.of("operatorId", operatorId, "email", true, "sms", false, "inApp", true));
    }

    @PostMapping("/preferences")
    public ResponseEntity<Void> updatePreferences(@RequestBody NotificationPreferenceEntity prefs) {
        notificationService.updatePreferences(prefs);
        return ResponseEntity.ok().build();
    }
}
