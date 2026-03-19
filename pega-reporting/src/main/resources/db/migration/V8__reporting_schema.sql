-- V8__reporting_schema.sql
-- Reporting & BI Schema for Antigravity BPM Platform

CREATE TABLE report_definitions (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) UNIQUE NOT NULL,
    label VARCHAR(255),
    apply_to VARCHAR(255) NOT NULL,
    ruleset VARCHAR(255),
    version VARCHAR(50),
    scheduled BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE report_columns (
    id BIGSERIAL PRIMARY KEY,
    report_definition_id BIGINT REFERENCES report_definitions(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    label VARCHAR(255),
    data_type VARCHAR(50),
    display_order INT
);

CREATE TABLE report_filters (
    id BIGSERIAL PRIMARY KEY,
    report_definition_id BIGINT REFERENCES report_definitions(id) ON DELETE CASCADE,
    property_name VARCHAR(255) NOT NULL,
    condition VARCHAR(50), -- EQUALS, CONTAINS, GREATER_THAN, etc.
    value VARCHAR(255)
);

CREATE TABLE dashboard_definitions (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) UNIQUE NOT NULL,
    label VARCHAR(255),
    role VARCHAR(255), -- Access group or role they belong to
    layout_json TEXT, -- JSON representation of widget grid
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE scheduled_reports (
    id BIGSERIAL PRIMARY KEY,
    report_definition_id BIGINT REFERENCES report_definitions(id) ON DELETE CASCADE,
    operator_id VARCHAR(255) NOT NULL,
    cron_expression VARCHAR(100) NOT NULL,
    last_run_at TIMESTAMP,
    next_run_at TIMESTAMP,
    active BOOLEAN DEFAULT TRUE,
    delivery_channel VARCHAR(50) DEFAULT 'EMAIL'
);
