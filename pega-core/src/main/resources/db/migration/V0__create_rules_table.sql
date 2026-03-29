-- V0__create_rules_table.sql
-- Foundation: Core Rules table — trung tâm của toàn bộ BPM Platform.
-- Lưu trữ 158 loại Rule trong 28 nhóm dưới dạng JSONB metadata.
-- Requirements: A1.1
-- ============================================================

CREATE TABLE IF NOT EXISTS rules (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    rule_type       VARCHAR(100) NOT NULL,
    name            VARCHAR(255) NOT NULL,
    applies_to      VARCHAR(255) NOT NULL,
    version         VARCHAR(20)  NOT NULL,
    status          VARCHAR(20)  NOT NULL DEFAULT 'DRAFT',
    content         JSONB        NOT NULL,
    ruleset_name    VARCHAR(100),
    ruleset_version VARCHAR(20),
    tenant_id       UUID         NOT NULL,
    created_by      VARCHAR(100) NOT NULL,
    created_at      TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at      TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    checkout_by     VARCHAR(100),
    checkout_at     TIMESTAMP WITH TIME ZONE,

    -- Composite unique constraint for Rule Resolution uniqueness
    CONSTRAINT uq_rule_resolution UNIQUE (tenant_id, rule_type, name, applies_to, version, ruleset_name)
);

-- Index for Rule Resolution performance: tenant + type + name + appliesTo + status
CREATE INDEX idx_rules_resolution ON rules (tenant_id, rule_type, name, applies_to, status);

-- Index for filtering by rule_type
CREATE INDEX idx_rules_type ON rules (rule_type);

-- Index for filtering by applies_to (class name)
CREATE INDEX idx_rules_applies_to ON rules (applies_to);

-- Index for Ruleset queries (name + version)
CREATE INDEX idx_rules_ruleset ON rules (ruleset_name, ruleset_version);

-- GIN index on content JSONB for flexible JSON queries
CREATE INDEX idx_rules_content ON rules USING GIN (content);
