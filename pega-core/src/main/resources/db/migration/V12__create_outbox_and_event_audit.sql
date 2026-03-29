-- V12__create_outbox_and_event_audit.sql
-- Transactional outbox pattern + event audit log

CREATE TABLE IF NOT EXISTS outbox_events (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    event_type      VARCHAR(255) NOT NULL,
    aggregate_type  VARCHAR(255),
    aggregate_id    VARCHAR(255),
    payload         JSONB,
    tenant_id       VARCHAR(100),
    status          VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    created_at      TIMESTAMP NOT NULL DEFAULT NOW(),
    published_at    TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_outbox_pending ON outbox_events(status) WHERE status = 'PENDING';
CREATE INDEX IF NOT EXISTS idx_outbox_created ON outbox_events(created_at);

CREATE TABLE IF NOT EXISTS event_audit_log (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    event_type      VARCHAR(255) NOT NULL,
    event_id        VARCHAR(255),
    aggregate_type  VARCHAR(255),
    aggregate_id    VARCHAR(255),
    tenant_id       VARCHAR(100),
    handler_name    VARCHAR(255),
    status          VARCHAR(20) NOT NULL,
    created_at      TIMESTAMP NOT NULL DEFAULT NOW(),
    error_message   TEXT
);

CREATE INDEX IF NOT EXISTS idx_event_audit_type ON event_audit_log(event_type, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_event_audit_aggregate ON event_audit_log(aggregate_type, aggregate_id);
