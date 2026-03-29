-- ============================================================
-- V5.1: Align sla_instances with design spec (Task 11.1)
-- - UUID primary key
-- - assignment_id UUID FK → assignments(id)
-- - sla_rule_name instead of sla_definition_id
-- - goal_at / deadline_at naming
-- - status enum: ACTIVE/PAUSED/COMPLETED/BREACHED
-- - elapsed_ms (milliseconds) instead of elapsed_seconds
-- - Partial index on deadline_at WHERE status = 'ACTIVE'
-- Requirements: A14.2
-- ============================================================

-- Drop old table (safe: no production data yet)
DROP TABLE IF EXISTS sla_instances CASCADE;

CREATE TABLE sla_instances (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    assignment_id   UUID NOT NULL REFERENCES assignments(id),
    sla_rule_name   VARCHAR(255) NOT NULL,
    goal_at         TIMESTAMP WITH TIME ZONE,
    deadline_at     TIMESTAMP WITH TIME ZONE,
    status          VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
    paused_at       TIMESTAMP WITH TIME ZONE,
    elapsed_ms      BIGINT NOT NULL DEFAULT 0,
    created_at      TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

    CONSTRAINT chk_sla_status CHECK (status IN ('ACTIVE', 'PAUSED', 'COMPLETED', 'BREACHED'))
);

-- Partial index for efficient escalation queries: only scan ACTIVE SLAs
CREATE INDEX idx_sla_deadline_active ON sla_instances (deadline_at) WHERE status = 'ACTIVE';

-- FK lookup
CREATE INDEX idx_sla_assignment ON sla_instances (assignment_id);
