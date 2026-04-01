-- Private Edit feature: add edit_mode to track checkout type
ALTER TABLE rules ADD COLUMN IF NOT EXISTS edit_mode VARCHAR(20);
CREATE INDEX IF NOT EXISTS idx_rules_checkout_by ON rules (checkout_by) WHERE checkout_by IS NOT NULL;
