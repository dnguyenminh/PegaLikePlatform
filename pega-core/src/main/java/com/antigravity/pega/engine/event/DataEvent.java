package com.antigravity.pega.engine.event;

import java.time.Instant;
import java.util.Map;

public sealed interface DataEvent extends BpmEvent permits
        DataEvent.DataPageLoaded, DataEvent.ConnectorInvoked, DataEvent.ConnectorFailed,
        DataEvent.PropertyChanged {

    record DataPageLoaded(String eventId, String eventType, Instant timestamp, String correlationId,
                           String operatorId, Map<String, Object> metadata,
                           String pageName, String scope, int recordCount) implements DataEvent {}

    record ConnectorInvoked(String eventId, String eventType, Instant timestamp, String correlationId,
                             String operatorId, Map<String, Object> metadata,
                             String connectorId, String method, int statusCode, long latencyMs) implements DataEvent {}

    record ConnectorFailed(String eventId, String eventType, Instant timestamp, String correlationId,
                            String operatorId, Map<String, Object> metadata,
                            String connectorId, String method, String error) implements DataEvent {}

    record PropertyChanged(String eventId, String eventType, Instant timestamp, String correlationId,
                            String operatorId, Map<String, Object> metadata,
                            String className, String propertyName, Object oldValue, Object newValue) implements DataEvent {}
}