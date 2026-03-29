-- ============================================================
-- V5: Add default_portal column to access_groups
-- ============================================================
-- Supports Dual Portal Architecture: each AccessGroup declares
-- which portal (STUDIO or OPERATOR) its members default to.
-- ============================================================

ALTER TABLE access_groups
    ADD COLUMN IF NOT EXISTS default_portal VARCHAR(20) NOT NULL DEFAULT 'OPERATOR';

-- Ensure admin/architect groups default to STUDIO portal
UPDATE access_groups SET default_portal = 'STUDIO'
WHERE name IN ('SysAdmin', 'Administrators', 'Architects', 'Developers');
