-- ============================================================
-- V5: SLA Engine Schema
-- SLA Definitions, SLA Instances, Service Calendars
-- ============================================================

CREATE TABLE IF NOT EXISTS sla_definitions (
    id                      BIGSERIAL    PRIMARY KEY,
    name                    VARCHAR(255) NOT NULL,
    case_type_name          VARCHAR(255) NOT NULL,
    goal_hours              DECIMAL(10,2),
    deadline_hours          DECIMAL(10,2),
    passed_deadline_hours   DECIMAL(10,2),
    timezone                VARCHAR(100) NOT NULL DEFAULT 'UTC',
    use_service_calendar    BOOLEAN      NOT NULL DEFAULT FALSE,
    service_calendar_name   VARCHAR(255),
    goal_action_json        TEXT,
    deadline_action_json    TEXT,
    passed_deadline_action_json TEXT,
    created_at              TIMESTAMPTZ  DEFAULT NOW(),
    CONSTRAINT uq_sla_name_case_type UNIQUE (name, case_type_name)
);

CREATE TABLE IF NOT EXISTS sla_instances (
    id                  BIGSERIAL    PRIMARY KEY,
    sla_definition_id   BIGINT       REFERENCES sla_definitions(id),
    case_id             VARCHAR(100) NOT NULL,
    assignment_id       VARCHAR(100),
    status              VARCHAR(50)  NOT NULL DEFAULT 'Active',
    started_at          TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    paused_at           TIMESTAMPTZ,
    resumed_at          TIMESTAMPTZ,
    goal_deadline       TIMESTAMPTZ,
    deadline            TIMESTAMPTZ,
    passed_deadline     TIMESTAMPTZ,
    goal_met_at         TIMESTAMPTZ,
    breached_at         TIMESTAMPTZ,
    elapsed_seconds     BIGINT       NOT NULL DEFAULT 0,
    created_at          TIMESTAMPTZ  DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_sla_instances_case_id ON sla_instances(case_id);
CREATE INDEX IF NOT EXISTS idx_sla_instances_status  ON sla_instances(status);

CREATE TABLE IF NOT EXISTS service_calendars (
    id              BIGSERIAL    PRIMARY KEY,
    name            VARCHAR(255) NOT NULL UNIQUE,
    timezone        VARCHAR(100) NOT NULL DEFAULT 'UTC',
    work_start_hour INTEGER      NOT NULL DEFAULT 9,
    work_end_hour   INTEGER      NOT NULL DEFAULT 17,
    work_days_json  TEXT         NOT NULL DEFAULT '[1,2,3,4,5]',
    holidays_json   TEXT         DEFAULT '[]',
    created_at      TIMESTAMPTZ  DEFAULT NOW()
);
