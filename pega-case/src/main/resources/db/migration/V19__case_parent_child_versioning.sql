-- V19: Add parent-child case support and optimistic locking
ALTER TABLE case_instances ADD COLUMN IF NOT EXISTS parent_case_id VARCHAR(20);
ALTER TABLE case_instances ADD COLUMN IF NOT EXISTS version_number BIGINT DEFAULT 0;

CREATE INDEX IF NOT EXISTS idx_ci_parent ON case_instances (parent_case_id) WHERE parent_case_id IS NOT NULL;
