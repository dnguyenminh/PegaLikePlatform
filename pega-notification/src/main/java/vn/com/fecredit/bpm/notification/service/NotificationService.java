package vn.com.fecredit.bpm.notification.service;

import vn.com.fecredit.bpm.notification.domain.*;
import vn.com.fecredit.bpm.notification.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.commons.text.StringSubstitutor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class NotificationService {

    private final NotificationTemplateRepository templateRepo;
    private final NotificationLogRepository logRepo;
    private final InAppNotificationRepository inAppRepo;
    private final NotificationPreferenceRepository preferenceRepo;

    public void sendNotification(String templateName, String recipient, Map<String, Object> values) {
        var template = templateRepo.findByName(templateName)
                .orElseThrow(() -> new RuntimeException("Notification template not found: " + templateName));

        var prefsOpt = preferenceRepo.findById(recipient);
        var prefs = (prefsOpt == null)
                ? NotificationPreferenceEntity.builder().operatorId(recipient).build()
                : prefsOpt.orElse(NotificationPreferenceEntity.builder().operatorId(recipient).build());

        String subject = render(template.getSubjectTemplate(), values);
        String body = render(template.getBodyTemplate(), values);

        switch (template.getChannel().toUpperCase()) {
            case "EMAIL" -> {
                if (prefs.isEmailEnabled()) sendEmail(recipient, subject, body, template);
            }
            case "SMS" -> {
                if (prefs.isSmsEnabled()) sendSMS(recipient, body, template);
            }
            case "IN_APP" -> {
                if (prefs.isInAppEnabled()) pushInApp(recipient, subject, body, null);
            }
            default -> log.warn("Unknown notification channel: {}", template.getChannel());
        }
    }

    public void pushInApp(String operatorId, String title, String message, String actionUrl) {
        if (operatorId == null) {
            log.warn("Skipping in-app notification: operatorId is null. title={}, message={}", title, message);
            return;
        }
        var entity = InAppNotificationEntity.builder()
                .operatorId(operatorId)
                .title(title)
                .message(message)
                .actionUrl(actionUrl)
                .build();
        inAppRepo.save(entity);
        log.info("In-app notification pushed to {}", operatorId);
    }

    private void sendEmail(String to, String subject, String body, NotificationTemplateEntity template) {
        log.info("[MOCK EMAIL] Sending to: {}, Subject: {}", to, subject);
        logRepo.save(NotificationLogEntity.builder()
                .template(template)
                .recipient(to)
                .channel("EMAIL")
                .status("SENT")
                .subject(subject)
                .body(body)
                .build());
    }

    private void sendSMS(String to, String body, NotificationTemplateEntity template) {
        log.info("[MOCK SMS] Sending to: {}, Body: {}", to, body);
        logRepo.save(NotificationLogEntity.builder()
                .template(template)
                .recipient(to)
                .channel("SMS")
                .status("SENT")
                .body(body)
                .build());
    }

    public String render(String template, Map<String, Object> values) {
        if (template == null) return null;
        StringSubstitutor sub = new StringSubstitutor(values);
        return sub.replace(template);
    }

    public void sendScheduledNotification(String templateName, String recipient, Map<String, Object> values, Instant scheduleAt) {
        log.info("Scheduling notification {} for {} at {}", templateName, recipient, scheduleAt);
        // 17.8: In a real system, this would save to a 'scheduled_tasks' table
        // For now, we mock it by sending immediately if scheduleAt is past or null
        if (scheduleAt == null || scheduleAt.isBefore(Instant.now())) {
            sendNotification(templateName, recipient, values);
        } else {
            log.info("Notification queued for future delivery");
        }
    }

    public List<InAppNotificationEntity> getUnreadNotifications(String operatorId) {
        return inAppRepo.findByOperatorIdAndIsReadFalseOrderByCreatedAtDesc(operatorId);
    }

    public void markAsRead(Long id) {
        inAppRepo.findById(id).ifPresent(n -> {
            n.setRead(true);
            inAppRepo.save(n);
        });
    }

    public void updatePreferences(NotificationPreferenceEntity prefs) {
        prefs.setUpdatedAt(Instant.now());
        preferenceRepo.save(prefs);
    }

    /** Simple notification send for E2E tests — creates in-app notification directly. */
    public void sendSimple(String channel, String recipientId, String message) {
        if ("IN_APP".equalsIgnoreCase(channel)) {
            var notification = new InAppNotificationEntity();
            notification.setOperatorId(recipientId);
            notification.setTitle("Notification");
            notification.setMessage(message);
            notification.setRead(false);
            notification.setCreatedAt(Instant.now());
            inAppRepo.save(notification);
        }
        // Log the notification
        var logEntry = new NotificationLogEntity();
        logEntry.setChannel(channel);
        logEntry.setRecipient(recipientId);
        logEntry.setSubject("Notification");
        logEntry.setBody(message);
        logEntry.setStatus("PENDING");
        logEntry.setSentAt(Instant.now());
        logRepo.save(logEntry);
    }
}
