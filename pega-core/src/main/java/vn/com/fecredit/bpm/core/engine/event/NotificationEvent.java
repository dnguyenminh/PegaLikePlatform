package vn.com.fecredit.bpm.core.engine.event;

import java.time.Instant;
import java.util.Map;

public sealed interface NotificationEvent extends BpmEvent permits
        NotificationEvent.NotificationQueued, NotificationEvent.NotificationSent,
        NotificationEvent.NotificationFailed {

    record NotificationQueued(String eventId, String eventType, Instant timestamp, String correlationId,
                               String operatorId, Map<String, Object> metadata,
                               String templateId, String recipient, String channel) implements NotificationEvent {}

    record NotificationSent(String eventId, String eventType, Instant timestamp, String correlationId,
                             String operatorId, Map<String, Object> metadata,
                             String notificationId, String channel) implements NotificationEvent {}

    record NotificationFailed(String eventId, String eventType, Instant timestamp, String correlationId,
                               String operatorId, Map<String, Object> metadata,
                               String notificationId, String error) implements NotificationEvent {}
}