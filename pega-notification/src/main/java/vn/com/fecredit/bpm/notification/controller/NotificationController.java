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
    public ResponseEntity<Void> sendNotification(
            @RequestParam String template,
            @RequestParam String recipient,
            @RequestBody Map<String, Object> values) {
        notificationService.sendNotification(template, recipient, values);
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
