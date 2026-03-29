-- V10__create_shared_schema.sql
-- Shared schema for multi-tenancy: tenant registry, system rules, global config

CREATE TABLE IF NOT EXISTS tenant_registry (
    tenant_id       VARCHAR(100) PRIMARY KEY,
    schema_name     VARCHAR(100) NOT NULL UNIQUE,
    display_name    VARCHAR(255),
    active          BOOLEAN NOT NULL DEFAULT TRUE,
    default_locale  VARCHAR(10) DEFAULT 'en',
    created_at      TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS global_config (
    config_key      VARCHAR(255) PRIMARY KEY,
    config_value    TEXT,
    value_type      VARCHAR(50) DEFAULT 'STRING',
    description     TEXT,
    updated_at      TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_tenant_active ON tenant_registry(active);
