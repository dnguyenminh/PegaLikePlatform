-- ============================================================
-- V2: Workflow Engine Schema
-- Tables: flow_definitions, flow_instances, flow_history, wait_step_definitions
-- ============================================================

CREATE TABLE IF NOT EXISTS flow_definitions (
    id               BIGSERIAL    PRIMARY KEY,
    name             VARCHAR(255) NOT NULL,
    app_name         VARCHAR(255),
    ruleset_name     VARCHAR(255) NOT NULL,
    ruleset_version  VARCHAR(50)  NOT NULL,
    applies_to       VARCHAR(255),
    purpose          VARCHAR(50)  NOT NULL DEFAULT 'Primary',
    shapes_json      TEXT         NOT NULL DEFAULT '[]',
    connectors_json  TEXT         NOT NULL DEFAULT '[]',
    tickets_json     TEXT,
    description      TEXT,
    created_by       VARCHAR(255),
    created_at       TIMESTAMP    NOT NULL DEFAULT NOW(),
    updated_at       TIMESTAMP    NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS flow_instances (
    id                  BIGSERIAL    PRIMARY KEY,
    flow_definition_id  BIGINT       REFERENCES flow_definitions(id),
    case_id             VARCHAR(50),
    current_shape_id    VARCHAR(255),
    status              VARCHAR(50)  NOT NULL DEFAULT 'Active',
    flow_data_json      TEXT         NOT NULL DEFAULT '{}',
    parallel_paths_json TEXT,
    started_at          TIMESTAMP    NOT NULL DEFAULT NOW(),
    completed_at        TIMESTAMP,
    error_info          TEXT,
    is_waiting          BOOLEAN      NOT NULL DEFAULT FALSE,
    wait_type           VARCHAR(50),
    wait_until          TIMESTAMP,
    wait_condition      VARCHAR(500)
);

CREATE INDEX IF NOT EXISTS idx_flow_instances_case_id    ON flow_instances(case_id);
CREATE INDEX IF NOT EXISTS idx_flow_instances_status     ON flow_instances(status);
CREATE INDEX IF NOT EXISTS idx_flow_instances_is_waiting ON flow_instances(is_waiting);

CREATE TABLE IF NOT EXISTS flow_history (
    id               BIGSERIAL    PRIMARY KEY,
    flow_instance_id BIGINT       NOT NULL REFERENCES flow_instances(id) ON DELETE CASCADE,
    shape_id         VARCHAR(255) NOT NULL,
    shape_type       VARCHAR(50),
    action           VARCHAR(255) NOT NULL,
    outcome          VARCHAR(255),
    performed_by     VARCHAR(255),
    details_json     TEXT,
    executed_at      TIMESTAMP    NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_flow_history_instance_id ON flow_history(flow_instance_id);

CREATE TABLE IF NOT EXISTS wait_step_definitions (
    id                   BIGSERIAL    PRIMARY KEY,
    flow_name            VARCHAR(255) NOT NULL,
    shape_id             VARCHAR(255) NOT NULL,
    wait_type            VARCHAR(50)  NOT NULL,
    duration_seconds     BIGINT,
    dependent_case_type  VARCHAR(255),
    dependent_status     VARCHAR(100),
    ruleset              VARCHAR(255) NOT NULL,
    version              VARCHAR(50)  NOT NULL,
    UNIQUE (flow_name, shape_id)
);
