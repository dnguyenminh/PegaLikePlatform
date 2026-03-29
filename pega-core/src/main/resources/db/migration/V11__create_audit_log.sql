-- V11__create_audit_log.sql
-- Immutable audit log table. No UPDATE/DELETE permissions.

CREATE TABLE IF NOT EXISTS audit_log (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    timestamp       TIMESTAMP NOT NULL DEFAULT NOW(),
    tenant_id       VARCHAR(100),
    operator_id     VARCHAR(255),
    action          VARCHAR(100) NOT NULL,
    resource_type   VARCHAR(100),
    resource_id     VARCHAR(255),
    old_value       JSONB,
    new_value       JSONB,
    ip_address      VARCHAR(45),
    trace_id        VARCHAR(64)
);

CREATE INDEX IF NOT EXISTS idx_audit_log_tenant ON audit_log(tenant_id, timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_audit_log_resource ON audit_log(resource_type, resource_id, timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_audit_log_timestamp ON audit_log(timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_audit_log_trace ON audit_log(trace_id);

-- Immutable: revoke UPDATE/DELETE (applied at DB admin level in production)
-- REVOKE UPDATE, DELETE ON audit_log FROM app_user;
