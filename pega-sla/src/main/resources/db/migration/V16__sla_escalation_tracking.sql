-- V16__sla_escalation_tracking.sql
-- Add escalation tracking columns to sla_instances

ALTER TABLE sla_instances ADD COLUMN IF NOT EXISTS escalation_count INTEGER DEFAULT 0;
ALTER TABLE sla_instances ADD COLUMN IF NOT EXISTS current_urgency INTEGER DEFAULT 0;
ALTER TABLE sla_instances ADD COLUMN IF NOT EXISTS goal_reached BOOLEAN DEFAULT FALSE;
ALTER TABLE sla_instances ADD COLUMN IF NOT EXISTS deadline_reached BOOLEAN DEFAULT FALSE;
ALTER TABLE sla_instances ADD COLUMN IF NOT EXISTS next_passed_deadline_at TIMESTAMP WITH TIME ZONE;

-- Index for efficient passed-deadline polling
CREATE INDEX IF NOT EXISTS idx_sla_next_passed_deadline
    ON sla_instances (next_passed_deadline_at)
    WHERE status = 'ACTIVE' AND deadline_reached = TRUE;
