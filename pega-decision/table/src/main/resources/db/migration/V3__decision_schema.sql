-- ============================================================
-- V3: Business Rules Engine Schema
-- Decision Tables, Decision Trees, When Rules, Data Transforms
-- ============================================================

CREATE TABLE IF NOT EXISTS decision_table_definition (
    id                    BIGSERIAL    PRIMARY KEY,
    name                  VARCHAR(255) NOT NULL,
    class_name            VARCHAR(255) NOT NULL,
    description           VARCHAR(500),
    evaluation_mode       VARCHAR(20)  NOT NULL DEFAULT 'FIRST_HIT',
    columns_json          TEXT,
    rows_json             TEXT,
    result_columns_json   TEXT,
    otherwise_result_json TEXT,
    ruleset_name          VARCHAR(255) NOT NULL DEFAULT 'default',
    ruleset_version       VARCHAR(50)  NOT NULL DEFAULT '01-01-01',
    circumstance_value    VARCHAR(255),
    circumstance_property VARCHAR(255),
    created_at            TIMESTAMPTZ  DEFAULT NOW(),
    updated_at            TIMESTAMPTZ  DEFAULT NOW(),
    created_by            VARCHAR(255),
    CONSTRAINT uq_dt_name_class UNIQUE (name, class_name, ruleset_name, ruleset_version)
);

CREATE INDEX IF NOT EXISTS idx_dt_class_name ON decision_table_definition(class_name);
CREATE INDEX IF NOT EXISTS idx_dt_ruleset ON decision_table_definition(ruleset_name, ruleset_version);

-- ─────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS decision_tree_definition (
    id              BIGSERIAL    PRIMARY KEY,
    name            VARCHAR(255) NOT NULL,
    class_name      VARCHAR(255) NOT NULL,
    description     VARCHAR(500),
    tree_json       TEXT,
    ruleset_name    VARCHAR(255) NOT NULL DEFAULT 'default',
    ruleset_version VARCHAR(50)  NOT NULL DEFAULT '01-01-01',
    created_at      TIMESTAMPTZ  DEFAULT NOW(),
    updated_at      TIMESTAMPTZ  DEFAULT NOW(),
    created_by      VARCHAR(255),
    CONSTRAINT uq_dtree_name_class UNIQUE (name, class_name, ruleset_name, ruleset_version)
);

CREATE INDEX IF NOT EXISTS idx_dtree_class_name ON decision_tree_definition(class_name);

-- ─────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS when_rule_definition (
    id              BIGSERIAL    PRIMARY KEY,
    name            VARCHAR(255) NOT NULL,
    class_name      VARCHAR(255) NOT NULL,
    description     VARCHAR(500),
    condition_json  TEXT         NOT NULL,
    usage_context   VARCHAR(50)  NOT NULL DEFAULT 'Flow',
    ruleset_name    VARCHAR(255) NOT NULL DEFAULT 'default',
    ruleset_version VARCHAR(50)  NOT NULL DEFAULT '01-01-01',
    created_at      TIMESTAMPTZ  DEFAULT NOW(),
    updated_at      TIMESTAMPTZ  DEFAULT NOW(),
    created_by      VARCHAR(255),
    CONSTRAINT uq_when_name_class UNIQUE (name, class_name, ruleset_name, ruleset_version)
);

CREATE INDEX IF NOT EXISTS idx_when_class_name ON when_rule_definition(class_name);
CREATE INDEX IF NOT EXISTS idx_when_usage_context ON when_rule_definition(usage_context);

-- ─────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS data_transform_definition (
    id                BIGSERIAL    PRIMARY KEY,
    name              VARCHAR(255) NOT NULL,
    class_name        VARCHAR(255) NOT NULL,
    description       VARCHAR(500),
    actions_json      TEXT         NOT NULL,
    source_class_name VARCHAR(255),
    target_class_name VARCHAR(255),
    is_default        BOOLEAN      NOT NULL DEFAULT FALSE,
    ruleset_name      VARCHAR(255) NOT NULL DEFAULT 'default',
    ruleset_version   VARCHAR(50)  NOT NULL DEFAULT '01-01-01',
    created_at        TIMESTAMPTZ  DEFAULT NOW(),
    updated_at        TIMESTAMPTZ  DEFAULT NOW(),
    created_by        VARCHAR(255),
    CONSTRAINT uq_dt_transform_name_class UNIQUE (name, class_name, ruleset_name, ruleset_version)
);

CREATE INDEX IF NOT EXISTS idx_dtransform_class_name ON data_transform_definition(class_name);
CREATE INDEX IF NOT EXISTS idx_dtransform_is_default ON data_transform_definition(is_default);
