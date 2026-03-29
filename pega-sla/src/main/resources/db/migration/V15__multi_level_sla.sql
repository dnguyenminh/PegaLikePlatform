-- Task 44.2: Multi-Level SLA support
-- Add sla_level and reference columns to sla_instances

ALTER TABLE sla_instances ADD COLUMN IF NOT EXISTS sla_level VARCHAR(20) DEFAULT 'STEP';
ALTER TABLE sla_instances ADD COLUMN IF NOT EXISTS case_id VARCHAR(20);
ALTER TABLE sla_instances ADD COLUMN IF NOT EXISTS stage_id VARCHAR(100);
ALTER TABLE sla_instances ADD COLUMN IF NOT EXISTS process_id VARCHAR(100);

CREATE INDEX IF NOT EXISTS idx_sla_instances_level ON sla_instances(sla_level);
CREATE INDEX IF NOT EXISTS idx_sla_instances_case ON sla_instances(case_id);
