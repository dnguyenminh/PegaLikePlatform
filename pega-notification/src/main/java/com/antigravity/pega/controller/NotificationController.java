package com.antigravity.pega.controller;

import com.antigravity.pega.domain.InAppNotificationEntity;
import com.antigravity.pega.domain.NotificationPreferenceEntity;
import com.antigravity.pega.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/notifications")
@RequiredArgsConstructor
public class NotificationController {

    private final NotificationService notificationService;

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
        // Mock returning prefs or default
        return ResponseEntity.ok(Map.of("operatorId", operatorId, "email", true, "sms", false, "inApp", true));
    }

    @PostMapping("/preferences")
    public ResponseEntity<Void> updatePreferences(@RequestBody NotificationPreferenceEntity prefs) {
        notificationService.updatePreferences(prefs);
        return ResponseEntity.ok().build();
    }
}
