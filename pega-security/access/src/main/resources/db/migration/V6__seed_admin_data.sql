-- ============================================================
-- V6: Seed admin access groups and operator accounts
-- ============================================================
-- Creates default access groups (SysAdmin → STUDIO, CaseWorkers → OPERATOR)
-- and admin/operator user accounts for initial system access.
-- ============================================================

-- 1. SysAdmin access group → STUDIO portal (for architects, developers, admins)
INSERT INTO access_groups (name, tenant_id, description, is_active, default_portal)
VALUES ('SysAdmin', 'default', 'System Administrator group with full STUDIO access', TRUE, 'STUDIO')
ON CONFLICT ON CONSTRAINT uq_access_group_name_tenant DO UPDATE
    SET default_portal = 'STUDIO',
        description = 'System Administrator group with full STUDIO access';

-- 2. CaseWorkers access group → OPERATOR portal (for case workers, managers)
INSERT INTO access_groups (name, tenant_id, description, is_active, default_portal)
VALUES ('CaseWorkers', 'default', 'Case Worker group with OPERATOR portal access', TRUE, 'OPERATOR')
ON CONFLICT ON CONSTRAINT uq_access_group_name_tenant DO UPDATE
    SET default_portal = 'OPERATOR',
        description = 'Case Worker group with OPERATOR portal access';

-- 3. ADMIN role with full privileges
INSERT INTO access_roles (name, access_group_id, privilege_level, can_read, can_write, can_delete, can_execute)
SELECT 'ADMIN', ag.id, 5, TRUE, TRUE, TRUE, TRUE
FROM access_groups ag WHERE ag.name = 'SysAdmin' AND ag.tenant_id = 'default'
ON CONFLICT DO NOTHING;

-- 4. CASE_WORKER role with standard privileges
INSERT INTO access_roles (name, access_group_id, privilege_level, can_read, can_write, can_delete, can_execute)
SELECT 'CASE_WORKER', ag.id, 3, TRUE, TRUE, FALSE, TRUE
FROM access_groups ag WHERE ag.name = 'CaseWorkers' AND ag.tenant_id = 'default'
ON CONFLICT DO NOTHING;

-- 5. Admin operator account (password: password123 — BCrypt hash)
-- BCrypt hash of "password123" with default strength 10
INSERT INTO operators (operator_id, full_name, email, password_hash, tenant_id, is_active)
VALUES ('admin', 'Platform Administrator', 'admin@fecredit.com.vn',
        '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy',
        'default', TRUE)
ON CONFLICT (operator_id) DO UPDATE
    SET is_active = TRUE;

-- 6. Operator user account (password: password123)
INSERT INTO operators (operator_id, full_name, email, password_hash, tenant_id, is_active)
VALUES ('operator', 'Case Worker', 'operator@fecredit.com.vn',
        '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy',
        'default', TRUE)
ON CONFLICT (operator_id) DO UPDATE
    SET is_active = TRUE;

-- 7. Link admin to SysAdmin access group
INSERT INTO operator_access_groups (operator_id, access_group_id)
SELECT o.id, ag.id
FROM operators o, access_groups ag
WHERE o.operator_id = 'admin' AND ag.name = 'SysAdmin' AND ag.tenant_id = 'default'
ON CONFLICT DO NOTHING;

-- 8. Link operator to CaseWorkers access group
INSERT INTO operator_access_groups (operator_id, access_group_id)
SELECT o.id, ag.id
FROM operators o, access_groups ag
WHERE o.operator_id = 'operator' AND ag.name = 'CaseWorkers' AND ag.tenant_id = 'default'
ON CONFLICT DO NOTHING;
