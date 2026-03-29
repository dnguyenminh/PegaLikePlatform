package vn.com.fecredit.bpm.security.engine;

import vn.com.fecredit.bpm.security.domain.security.AccessGroupDefinition;
import vn.com.fecredit.bpm.security.domain.security.OperatorProfile;
import vn.com.fecredit.bpm.core.engine.event.BpmEventBus;
import vn.com.fecredit.bpm.security.repository.AccessGroupDefinitionRepository;
import vn.com.fecredit.bpm.security.repository.OperatorProfileRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.util.Map;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

/**
 * Unit test cho SecurityEngine — kiểm tra RBAC/ABAC, deny-by-default, và audit log.
 */
class SecurityEngineTest {

    private SecurityEngine securityEngine;

    @Mock private OperatorProfileRepository operatorRepo;
    @Mock private AccessGroupDefinitionRepository accessGroupRepo;
    @Mock private BpmEventBus eventBus;

    @Mock private org.springframework.security.crypto.password.PasswordEncoder passwordEncoder;

    private final ObjectMapper objectMapper = new ObjectMapper();

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
        securityEngine = new SecurityEngine(operatorRepo, accessGroupRepo, eventBus, objectMapper, passwordEncoder);
    }

    // ──────────────────────────────────────────────────────────────────────
    //  Deny-by-default
    // ──────────────────────────────────────────────────────────────────────

    @Test
    @DisplayName("Deny-by-default: operator không có access group → bị từ chối")
    void shouldDenyWhenOperatorHasNoAccessGroup() {
        // Operator tồn tại nhưng không có access group
        OperatorProfile op = buildOperator("user-no-group", "NoGroup");
        when(operatorRepo.findByOperatorId("user-no-group")).thenReturn(Optional.of(op));
        when(accessGroupRepo.findByName("NoGroup")).thenReturn(Optional.empty());

        Map<String, Object> result = securityEngine.checkAccess("user-no-group", "Case", "read", Map.of());

        assertFalse((Boolean) result.get("granted"), "Phải từ chối khi không có access group");
        verify(eventBus, times(1)).publish(any()); // AccessDenied event phải được publish
    }

    @Test
    @DisplayName("Deny-by-default: operator không có role phù hợp → bị từ chối")
    void shouldDenyWhenOperatorHasNoMatchingRole() throws Exception {
        OperatorProfile op = buildOperator("user-no-role", "BasicGroup");
        AccessGroupDefinition ag = buildAccessGroup("BasicGroup", "[]"); // Không có role nào

        when(operatorRepo.findByOperatorId("user-no-role")).thenReturn(Optional.of(op));
        when(accessGroupRepo.findByName("BasicGroup")).thenReturn(Optional.of(ag));

        Map<String, Object> result = securityEngine.checkAccess("user-no-role", "Case", "delete", Map.of());

        assertFalse((Boolean) result.get("granted"), "Phải từ chối khi không có role phù hợp");
    }

    // ──────────────────────────────────────────────────────────────────────
    //  RBAC — Role-Based Access Control
    // ──────────────────────────────────────────────────────────────────────

    @Test
    @DisplayName("RBAC: operator có role SysAdm → được phép mọi action")
    void shouldGrantAccessForSysAdminRole() throws Exception {
        OperatorProfile op = buildOperator("admin-user", "AdminGroup");
        AccessGroupDefinition ag = buildAccessGroup("AdminGroup", "[\"PegaRULES:SysAdm4\"]");

        when(operatorRepo.findByOperatorId("admin-user")).thenReturn(Optional.of(op));
        when(accessGroupRepo.findByName("AdminGroup")).thenReturn(Optional.of(ag));

        Map<String, Object> result = securityEngine.checkAccess("admin-user", "Case", "delete", Map.of());

        assertTrue((Boolean) result.get("granted"), "SysAdm phải được phép mọi action");
        assertEquals("Role-based access granted", result.get("reason"));
    }

    @Test
    @DisplayName("RBAC: operator có role chứa action name → được phép")
    void shouldGrantAccessWhenRoleMatchesAction() throws Exception {
        OperatorProfile op = buildOperator("reader-user", "ReaderGroup");
        AccessGroupDefinition ag = buildAccessGroup("ReaderGroup", "[\"Case:read\"]");

        when(operatorRepo.findByOperatorId("reader-user")).thenReturn(Optional.of(op));
        when(accessGroupRepo.findByName("ReaderGroup")).thenReturn(Optional.of(ag));

        Map<String, Object> result = securityEngine.checkAccess("reader-user", "Case", "read", Map.of());

        assertTrue((Boolean) result.get("granted"), "Role chứa action name phải được phép");
    }

    @Test
    @DisplayName("RBAC: operator có role Admin → được phép")
    void shouldGrantAccessForAdminRole() throws Exception {
        OperatorProfile op = buildOperator("mgr-user", "ManagerGroup");
        AccessGroupDefinition ag = buildAccessGroup("ManagerGroup", "[\"FinConsolidation:Admin\"]");

        when(operatorRepo.findByOperatorId("mgr-user")).thenReturn(Optional.of(op));
        when(accessGroupRepo.findByName("ManagerGroup")).thenReturn(Optional.of(ag));

        Map<String, Object> result = securityEngine.checkAccess("mgr-user", "Report", "execute", Map.of());

        assertTrue((Boolean) result.get("granted"), "Admin role phải được phép");
    }

    // ──────────────────────────────────────────────────────────────────────
    //  ABAC — Attribute-Based Access Control
    // ──────────────────────────────────────────────────────────────────────

    @Test
    @DisplayName("ABAC: operator có department phù hợp → được phép qua ABAC policy")
    void shouldGrantAccessViaAbacDepartmentPolicy() throws Exception {
        OperatorProfile op = buildOperator("finance-user", "FinanceGroup");
        op.setDepartment("Finance");

        // Không có role nào, nhưng có ABAC policy cho Finance department
        String abacPolicies = "[{\"attribute\":\"Department\",\"operator\":\"equals\",\"value\":\"Finance\",\"effect\":\"Allow\"}]";
        AccessGroupDefinition ag = buildAccessGroup("FinanceGroup", "[]");
        ag.setAbacPoliciesJson(abacPolicies);

        when(operatorRepo.findByOperatorId("finance-user")).thenReturn(Optional.of(op));
        when(accessGroupRepo.findByName("FinanceGroup")).thenReturn(Optional.of(ag));

        Map<String, Object> result = securityEngine.checkAccess("finance-user", "FinancialReport", "read", Map.of());

        assertTrue((Boolean) result.get("granted"), "ABAC policy cho Finance department phải được phép");
        assertEquals("Attribute-based access granted", result.get("reason"));
    }

    @Test
    @DisplayName("ABAC: operator có department không phù hợp → bị từ chối")
    void shouldDenyAccessWhenAbacDepartmentMismatch() throws Exception {
        OperatorProfile op = buildOperator("hr-user", "HRGroup");
        op.setDepartment("HR");

        String abacPolicies = "[{\"attribute\":\"Department\",\"operator\":\"equals\",\"value\":\"Finance\",\"effect\":\"Allow\"}]";
        AccessGroupDefinition ag = buildAccessGroup("HRGroup", "[]");
        ag.setAbacPoliciesJson(abacPolicies);

        when(operatorRepo.findByOperatorId("hr-user")).thenReturn(Optional.of(op));
        when(accessGroupRepo.findByName("HRGroup")).thenReturn(Optional.of(ag));

        Map<String, Object> result = securityEngine.checkAccess("hr-user", "FinancialReport", "read", Map.of());

        assertFalse((Boolean) result.get("granted"), "ABAC policy không khớp phải từ chối");
    }

    @Test
    @DisplayName("ABAC: policy với operator 'contains' → khớp substring")
    void shouldGrantAccessViaAbacContainsOperator() throws Exception {
        OperatorProfile op = buildOperator("senior-dev", "DevGroup");
        op.setTitle("Senior Developer");

        String abacPolicies = "[{\"attribute\":\"Title\",\"operator\":\"contains\",\"value\":\"Developer\",\"effect\":\"Allow\"}]";
        AccessGroupDefinition ag = buildAccessGroup("DevGroup", "[]");
        ag.setAbacPoliciesJson(abacPolicies);

        when(operatorRepo.findByOperatorId("senior-dev")).thenReturn(Optional.of(op));
        when(accessGroupRepo.findByName("DevGroup")).thenReturn(Optional.of(ag));

        Map<String, Object> result = securityEngine.checkAccess("senior-dev", "CodeRepo", "write", Map.of());

        assertTrue((Boolean) result.get("granted"), "ABAC 'contains' operator phải khớp substring");
    }

    // ──────────────────────────────────────────────────────────────────────
    //  Audit Log Immutability
    // ──────────────────────────────────────────────────────────────────────

    @Test
    @DisplayName("Audit log: mỗi lần từ chối đều publish SecurityEvent.AccessDenied")
    void shouldPublishAuditEventOnEveryDenial() {
        OperatorProfile op = buildOperator("audit-user", "EmptyGroup");
        when(operatorRepo.findByOperatorId("audit-user")).thenReturn(Optional.of(op));
        when(accessGroupRepo.findByName("EmptyGroup")).thenReturn(Optional.empty());

        // Gọi checkAccess 3 lần
        securityEngine.checkAccess("audit-user", "Case", "read", Map.of());
        securityEngine.checkAccess("audit-user", "Report", "write", Map.of());
        securityEngine.checkAccess("audit-user", "Admin", "delete", Map.of());

        // Mỗi lần từ chối phải publish 1 event — tổng 3 events
        verify(eventBus, times(3)).publish(any());
    }

    @Test
    @DisplayName("Audit log: login thất bại publish SecurityEvent.LoginFailed")
    void shouldPublishLoginFailedEventOnBadCredentials() {
        when(operatorRepo.findByOperatorId("ghost-user")).thenReturn(Optional.empty());

        Map<String, Object> result = securityEngine.authenticate("ghost-user", "wrongpass");

        assertFalse((Boolean) result.get("authenticated"));
        verify(eventBus, times(1)).publish(any()); // LoginFailed event
    }

    @Test
    @DisplayName("Audit log: login thành công publish SecurityEvent.LoginSuccess")
    void shouldPublishLoginSuccessEvent() {
        OperatorProfile op = buildOperator("valid-user", "UserGroup");
        op.setPasswordHash("$2a$12$hashedpass");
        when(operatorRepo.findByOperatorId("valid-user")).thenReturn(Optional.of(op));
        when(operatorRepo.save(any())).thenReturn(op);
        when(passwordEncoder.matches("correctpass", "$2a$12$hashedpass")).thenReturn(true);

        Map<String, Object> result = securityEngine.authenticate("valid-user", "correctpass");

        assertTrue((Boolean) result.get("authenticated"));
        verify(eventBus, times(1)).publish(any()); // LoginSuccess event
    }

    @Test
    @DisplayName("Audit log: audit entries không thể bị xóa — EventBus publish là immutable side-effect")
    void auditEntriesAreImmutableSideEffects() {
        // Mỗi security event được publish qua EventBus là immutable:
        // không có method nào trong SecurityEngine cho phép xóa/sửa audit entries.
        // Kiểm tra rằng SecurityEngine không expose bất kỳ method delete/update nào cho audit.
        var methods = SecurityEngine.class.getDeclaredMethods();
        boolean hasDeleteAudit = false;
        boolean hasUpdateAudit = false;
        for (var method : methods) {
            String name = method.getName().toLowerCase();
            if (name.contains("deleteaudit") || name.contains("removeaudit") || name.contains("clearaudit")) {
                hasDeleteAudit = true;
            }
            if (name.contains("updateaudit") || name.contains("editaudit") || name.contains("modifyaudit")) {
                hasUpdateAudit = true;
            }
        }
        assertFalse(hasDeleteAudit, "SecurityEngine không được có method xóa audit entries");
        assertFalse(hasUpdateAudit, "SecurityEngine không được có method sửa audit entries");
    }

    // ──────────────────────────────────────────────────────────────────────
    //  Authentication
    // ──────────────────────────────────────────────────────────────────────

    @Test
    @DisplayName("Authentication: tài khoản bị khóa → từ chối đăng nhập")
    void shouldDenyLoginForLockedAccount() {
        OperatorProfile op = buildOperator("locked-user", "UserGroup");
        op.setLocked(true);
        op.setPasswordHash("pass");
        when(operatorRepo.findByOperatorId("locked-user")).thenReturn(Optional.of(op));

        Map<String, Object> result = securityEngine.authenticate("locked-user", "pass");

        assertFalse((Boolean) result.get("authenticated"));
        assertEquals("Account is locked", result.get("error"));
    }

    @Test
    @DisplayName("Authentication: tài khoản bị vô hiệu hóa → từ chối đăng nhập")
    void shouldDenyLoginForDisabledAccount() {
        OperatorProfile op = buildOperator("disabled-user", "UserGroup");
        op.setDisabled(true);
        op.setPasswordHash("pass");
        when(operatorRepo.findByOperatorId("disabled-user")).thenReturn(Optional.of(op));

        Map<String, Object> result = securityEngine.authenticate("disabled-user", "pass");

        assertFalse((Boolean) result.get("authenticated"));
        assertEquals("Account is disabled", result.get("error"));
    }

    @Test
    @DisplayName("Authentication: sai mật khẩu 5 lần → tài khoản bị khóa tự động")
    void shouldLockAccountAfterFiveFailedAttempts() {
        OperatorProfile op = buildOperator("brute-force-user", "UserGroup");
        op.setPasswordHash("correctpass");
        op.setFailedLoginAttempts(4); // Đã thất bại 4 lần
        when(operatorRepo.findByOperatorId("brute-force-user")).thenReturn(Optional.of(op));
        when(operatorRepo.save(any())).thenAnswer(inv -> inv.getArgument(0));

        Map<String, Object> result = securityEngine.authenticate("brute-force-user", "wrongpass");

        assertFalse((Boolean) result.get("authenticated"));
        assertTrue(op.isLocked(), "Tài khoản phải bị khóa sau 5 lần thất bại");
    }

    // ──────────────────────────────────────────────────────────────────────
    //  Helpers
    // ──────────────────────────────────────────────────────────────────────

    private OperatorProfile buildOperator(String operatorId, String defaultAccessGroup) {
        OperatorProfile op = new OperatorProfile();
        op.setOperatorId(operatorId);
        op.setFullName(operatorId);
        op.setEmail(operatorId + "@test.com");
        op.setDefaultAccessGroup(defaultAccessGroup);
        return op;
    }

    private AccessGroupDefinition buildAccessGroup(String name, String rolesJson) {
        AccessGroupDefinition ag = new AccessGroupDefinition();
        ag.setName(name);
        ag.setApplicationName("TestApp");
        ag.setRolesJson(rolesJson);
        ag.setRulesetStackJson("[]");
        return ag;
    }
}
