-- ============================================================
-- V1: Case Management Schema
-- Tables: case_types, case_instances, case_history, assignments
-- ============================================================

CREATE TABLE IF NOT EXISTS case_types (
    id                  BIGSERIAL PRIMARY KEY,
    name                VARCHAR(255) NOT NULL UNIQUE,
    label               VARCHAR(255) NOT NULL,
    app_name            VARCHAR(255) NOT NULL,
    ruleset_name        VARCHAR(255) NOT NULL,
    ruleset_version     VARCHAR(50)  NOT NULL,
    data_class          VARCHAR(255) NOT NULL,
    starting_process    VARCHAR(255),
    stages_json         TEXT,
    sla_json            TEXT,
    default_values_json TEXT,
    description         TEXT,
    category            VARCHAR(100),
    icon_url            VARCHAR(500),
    status              VARCHAR(50)  NOT NULL DEFAULT 'Available',
    created_by          VARCHAR(255),
    created_at          TIMESTAMP    NOT NULL DEFAULT NOW(),
    updated_by          VARCHAR(255),
    updated_at          TIMESTAMP    NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS case_instances (
    id              VARCHAR(50)  PRIMARY KEY,
    case_type_id    BIGINT       REFERENCES case_types(id),
    status          VARCHAR(100) NOT NULL DEFAULT 'New',
    current_stage   VARCHAR(255),
    current_step    VARCHAR(255),
    urgency         INT          NOT NULL DEFAULT 10,
    priority        VARCHAR(50)  NOT NULL DEFAULT 'Medium',
    assigned_to     VARCHAR(255),
    work_queue      VARCHAR(255),
    parent_case_id  VARCHAR(50),
    case_data_json  TEXT         NOT NULL DEFAULT '{}',
    sla_goal_at     TIMESTAMP,
    sla_deadline_at TIMESTAMP,
    created_by      VARCHAR(255),
    created_at      TIMESTAMP    NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMP    NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_case_instances_status       ON case_instances(status);
CREATE INDEX IF NOT EXISTS idx_case_instances_assigned_to  ON case_instances(assigned_to);
CREATE INDEX IF NOT EXISTS idx_case_instances_work_queue   ON case_instances(work_queue);
CREATE INDEX IF NOT EXISTS idx_case_instances_case_type_id ON case_instances(case_type_id);

CREATE TABLE IF NOT EXISTS case_history (
    id           BIGSERIAL    PRIMARY KEY,
    case_id      VARCHAR(50)  NOT NULL REFERENCES case_instances(id) ON DELETE CASCADE,
    action       VARCHAR(255) NOT NULL,
    from_status  VARCHAR(100),
    to_status    VARCHAR(100),
    from_stage   VARCHAR(255),
    to_stage     VARCHAR(255),
    performed_by VARCHAR(255),
    details_json TEXT,
    created_at   TIMESTAMP    NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_case_history_case_id ON case_history(case_id);

CREATE TABLE IF NOT EXISTS assignments (
    id              BIGSERIAL    PRIMARY KEY,
    assignment_id   VARCHAR(100) NOT NULL UNIQUE,
    case_id         VARCHAR(50)  NOT NULL REFERENCES case_instances(id) ON DELETE CASCADE,
    flow_instance_id VARCHAR(100),
    step_name       VARCHAR(255) NOT NULL,
    assigned_to     VARCHAR(255),
    work_queue      VARCHAR(255),
    routing_type    VARCHAR(50)  NOT NULL DEFAULT 'Worklist',
    status          VARCHAR(50)  NOT NULL DEFAULT 'Open',
    priority        INT          NOT NULL DEFAULT 10,
    instructions    TEXT,
    deadline_at     TIMESTAMP,
    completed_by    VARCHAR(255),
    completed_at    TIMESTAMP,
    created_at      TIMESTAMP    NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMP    NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_assignments_case_id     ON assignments(case_id);
CREATE INDEX IF NOT EXISTS idx_assignments_assigned_to ON assignments(assigned_to);
CREATE INDEX IF NOT EXISTS idx_assignments_work_queue  ON assignments(work_queue);
CREATE INDEX IF NOT EXISTS idx_assignments_status      ON assignments(status);
