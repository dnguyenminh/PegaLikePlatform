-- Task 39.2: Dynamic System Settings table
CREATE TABLE IF NOT EXISTS system_settings (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    setting_key     VARCHAR(255) NOT NULL,
    setting_value   TEXT,
    value_type      VARCHAR(20) NOT NULL DEFAULT 'STRING',
    description     TEXT,
    tenant_id       VARCHAR(100),
    created_at      TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMP NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_system_setting_key_tenant UNIQUE (setting_key, tenant_id)
);

CREATE INDEX IF NOT EXISTS idx_system_settings_key ON system_settings(setting_key);
CREATE INDEX IF NOT EXISTS idx_system_settings_tenant ON system_settings(tenant_id);
