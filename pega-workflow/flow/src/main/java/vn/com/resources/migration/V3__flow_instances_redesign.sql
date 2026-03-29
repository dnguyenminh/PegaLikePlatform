-- ============================================================
-- V3: Flow Instances Redesign
-- Drops old V2 workflow tables and recreates flow_instances with
-- UUID PK, VARCHAR FK to case_instances, JSONB execution_log,
-- and TIMESTAMP WITH TIME ZONE columns per design spec.
-- Requirements: A2.1
-- ============================================================

-- Drop old V2 tables (reverse dependency order)
DROP TABLE IF EXISTS wait_step_definitions CASCADE;
DROP TABLE IF EXISTS flow_history CASCADE;
DROP TABLE IF EXISTS flow_instances CASCADE;
DROP TABLE IF EXISTS flow_definitions CASCADE;

-- ─── flow_instances ──────────────────────────────────────────
CREATE TABLE flow_instances (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    case_id         VARCHAR(20) NOT NULL,
    flow_name       VARCHAR(255) NOT NULL,
    current_shape   VARCHAR(100),
    status          VARCHAR(20) NOT NULL DEFAULT 'RUNNING',
    started_at      TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    completed_at    TIMESTAMP WITH TIME ZONE,
    execution_log   JSONB NOT NULL DEFAULT '[]',

    CONSTRAINT chk_flow_status CHECK (status IN ('RUNNING', 'COMPLETED', 'ERROR', 'SUSPENDED'))
);

-- Case lookup: find all flow instances for a given case
CREATE INDEX idx_fi_case_id ON flow_instances (case_id);

-- Status filtering: find active/completed flows
CREATE INDEX idx_fi_status ON flow_instances (status);

-- Composite: case + status for common query pattern
CREATE INDEX idx_fi_case_status ON flow_instances (case_id, status);

-- GIN index on execution_log JSONB for flexible queries
CREATE INDEX idx_fi_execution_log ON flow_instances USING GIN (execution_log);
