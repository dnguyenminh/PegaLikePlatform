package vn.com.fecredit.bpm.core.engine.event;

import java.time.Instant;
import java.util.Map;

public sealed interface SecurityEvent extends BpmEvent permits
        SecurityEvent.LoginSuccess, SecurityEvent.LoginFailed,
        SecurityEvent.AccessDenied, SecurityEvent.SessionExpired {

    record LoginSuccess(String eventId, String eventType, Instant timestamp, String correlationId,
                         String operatorId, Map<String, Object> metadata,
                         String accessGroup, String ipAddress) implements SecurityEvent {}

    record LoginFailed(String eventId, String eventType, Instant timestamp, String correlationId,
                        String operatorId, Map<String, Object> metadata,
                        String username, String ipAddress, String reason) implements SecurityEvent {}

    record AccessDenied(String eventId, String eventType, Instant timestamp, String correlationId,
                         String operatorId, Map<String, Object> metadata,
                         String resource, String action, String reason) implements SecurityEvent {}

    record SessionExpired(String eventId, String eventType, Instant timestamp, String correlationId,
                           String operatorId, Map<String, Object> metadata,
                           String sessionId) implements SecurityEvent {}
}