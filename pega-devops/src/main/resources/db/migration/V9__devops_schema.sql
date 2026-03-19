-- Task 16.1 DevOps Manager Schema
CREATE TABLE rulesets (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    label VARCHAR(255),
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE ruleset_versions (
    id BIGSERIAL PRIMARY KEY,
    ruleset_id BIGINT REFERENCES rulesets(id),
    version VARCHAR(20) NOT NULL, -- Format: 01-01-01
    status VARCHAR(50) DEFAULT 'OPEN', -- OPEN, LOCKED, AVAILABLE
    password_hash VARCHAR(255),
    description TEXT,
    created_by VARCHAR(255),
    locked_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(ruleset_id, version)
);

CREATE TABLE application_definitions (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    label VARCHAR(255),
    version VARCHAR(20),
    description TEXT,
    built_on_app_name VARCHAR(255),
    built_on_app_version VARCHAR(20),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE app_ruleset_stack (
    application_id BIGINT REFERENCES application_definitions(id),
    ruleset_id BIGINT REFERENCES rulesets(id),
    version_range VARCHAR(50), -- e.g. "01-01-01" or "01-01-*"
    position INTEGER,
    PRIMARY KEY (application_id, ruleset_id)
);

CREATE TABLE deployment_artifacts (
    id BIGSERIAL PRIMARY KEY,
    application_id BIGINT REFERENCES application_definitions(id),
    name VARCHAR(255),
    version VARCHAR(20),
    artifact_path VARCHAR(512),
    checksum VARCHAR(255),
    status VARCHAR(50), -- CREATED, UPLOADED, DEPLOYED, FAILED
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE guardrail_results (
    id BIGSERIAL PRIMARY KEY,
    ruleset_id BIGINT REFERENCES rulesets(id),
    version VARCHAR(20),
    score INTEGER, -- 0-100
    warnings_count INTEGER,
    errors_count INTEGER,
    details TEXT, -- JSON report
    run_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE rule_delegations (
    id BIGSERIAL PRIMARY KEY,
    rule_id VARCHAR(255) NOT NULL,
    operator_id VARCHAR(255) NOT NULL,
    comments TEXT,
    delegated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
