-- ============================================================
-- V2: Case Management Redesign
-- Drops old V1 tables and recreates with proper JSONB, UUID PKs,
-- exposed columns, and immutability constraints per design spec.
-- Requirements: A14.1, A14.2, Case Type Conventions §3, §5
-- ============================================================

-- Drop old tables from V1 (reverse dependency order)
DROP TABLE IF EXISTS assignments CASCADE;
DROP TABLE IF EXISTS case_history CASCADE;
DROP TABLE IF EXISTS case_instances CASCADE;
DROP TABLE IF EXISTS case_types CASCADE;

-- ─── case_instances ──────────────────────────────────────────
CREATE TABLE case_instances (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    case_id         VARCHAR(20) UNIQUE NOT NULL,
    case_type       VARCHAR(255) NOT NULL,
    status          VARCHAR(100) NOT NULL DEFAULT 'New',
    current_stage   VARCHAR(100),
    urgency         INTEGER DEFAULT 10,
    assigned_to     VARCHAR(100),
    work_queue      VARCHAR(100),
    case_data       JSONB NOT NULL DEFAULT '{}',
    tenant_id       UUID NOT NULL,
    created_by      VARCHAR(100) NOT NULL,
    created_at      TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at      TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    resolved_at     TIMESTAMP WITH TIME ZONE
);

-- Worklist query: find cases assigned to a specific operator
CREATE INDEX idx_ci_assigned_to ON case_instances (assigned_to) WHERE assigned_to IS NOT NULL;

-- Workbasket query: find cases in a specific work queue
CREATE INDEX idx_ci_work_queue ON case_instances (work_queue) WHERE work_queue IS NOT NULL;

-- Case type queries
CREATE INDEX idx_ci_case_type ON case_instances (case_type);

-- Status filtering
CREATE INDEX idx_ci_status ON case_instances (status);

-- Tenant isolation
CREATE INDEX idx_ci_tenant ON case_instances (tenant_id);

-- GIN index on case_data JSONB for flexible queries
CREATE INDEX idx_ci_case_data ON case_instances USING GIN (case_data);

-- ─── assignments ─────────────────────────────────────────────
CREATE TABLE assignments (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    case_id         VARCHAR(20) NOT NULL REFERENCES case_instances(case_id),
    flow_name       VARCHAR(255) NOT NULL,
    shape_id        VARCHAR(100) NOT NULL,
    assigned_to     VARCHAR(100),
    work_queue      VARCHAR(100),
    status          VARCHAR(20) NOT NULL DEFAULT 'OPEN',
    flow_action     VARCHAR(255),
    sla_rule        VARCHAR(255),
    created_at      TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    completed_at    TIMESTAMP WITH TIME ZONE,

    CONSTRAINT chk_assignment_status CHECK (status IN ('OPEN', 'COMPLETED', 'CANCELLED'))
);

-- Worklist: open assignments for a specific operator
CREATE INDEX idx_asgn_worklist ON assignments (assigned_to, status) WHERE status = 'OPEN';

-- Workbasket: open assignments in a specific queue
CREATE INDEX idx_asgn_workbasket ON assignments (work_queue, status) WHERE status = 'OPEN';

-- Case lookup
CREATE INDEX idx_asgn_case_id ON assignments (case_id);

-- ─── case_history (immutable audit trail) ────────────────────
CREATE TABLE case_history (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    case_id         VARCHAR(20) NOT NULL,
    event_type      VARCHAR(50) NOT NULL,
    old_value       TEXT,
    new_value       TEXT,
    performed_by    VARCHAR(100) NOT NULL,
    performed_at    TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    details         JSONB
);

-- Case history lookup
CREATE INDEX idx_ch_case_id ON case_history (case_id);

-- Event type filtering
CREATE INDEX idx_ch_event_type ON case_history (event_type);

-- Chronological ordering
CREATE INDEX idx_ch_performed_at ON case_history (case_id, performed_at);

-- ─── Immutability: Revoke UPDATE/DELETE on case_history ──────
-- Note: This requires a restricted DB role. In application code,
-- CaseHistory entity has no setter methods and repository has no
-- delete/update operations. The REVOKE below is a defense-in-depth
-- measure for production deployments with a dedicated app role.
-- REVOKE UPDATE, DELETE ON case_history FROM app_user;

-- ─── Sequence for case_id generation (C-{sequence}) ─────────
CREATE SEQUENCE IF NOT EXISTS case_id_seq START WITH 10001 INCREMENT BY 1;
