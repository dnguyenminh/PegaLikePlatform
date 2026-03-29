-- Task 47.1: Feature Toggles table

CREATE TABLE IF NOT EXISTS feature_toggles (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    feature_key     VARCHAR(100) NOT NULL,
    enabled         BOOLEAN NOT NULL DEFAULT FALSE,
    description     TEXT,
    tenant_id       VARCHAR(100),
    created_at      TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMP NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_feature_toggle_key_tenant UNIQUE (feature_key, tenant_id)
);

CREATE INDEX IF NOT EXISTS idx_feature_toggles_key ON feature_toggles(feature_key);
