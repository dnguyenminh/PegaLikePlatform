package vn.com.fecredit.bpm.security.service;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import vn.com.fecredit.bpm.security.domain.*;
import vn.com.fecredit.bpm.security.domain.AccessRolePermissions.ClassPermissions;
import vn.com.fecredit.bpm.security.repository.AccessGroupRepository;
import vn.com.fecredit.bpm.security.repository.OperatorRepository;

import java.util.*;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AccessControlServiceImplTest {

    @Mock
    private OperatorRepository operatorRepository;
    @Mock
    private AccessGroupRepository accessGroupRepository;

    private AccessControlServiceImpl service;

    // Test fixtures
    private Operator testOperator;
    private AccessGroup testAccessGroup;
    private AccessRole caseWorkerRole;

    @BeforeEach
    void setUp() {
        service = new AccessControlServiceImpl(operatorRepository, accessGroupRepository);

        // Build role
        caseWorkerRole = AccessRole.builder()
                .id("role-1")
                .roleName("CaseWorker")
                .description("Standard case worker role")
                .build();

        // Build access group with role
        testAccessGroup = AccessGroup.builder()
                .id("ag-1")
                .groupName("WorkerGroup")
                .applicationName("LoanApp")
                .roles(Set.of(caseWorkerRole))
                .build();

        // Build operator
        testOperator = Operator.builder()
                .operatorId("user1")
                .firstName("Test")
                .lastName("User")
                .email("user1@example.com")
                .accessGroup(testAccessGroup)
                .build();
    }

    @Nested
    @DisplayName("hasPermission — RBAC")
    class HasPermissionTests {

        @Test
        @DisplayName("returns true when role grants permission level > 0")
        void grantsPermissionWhenLevelAboveZero() {
            when(operatorRepository.findByOperatorId("user1")).thenReturn(Optional.of(testOperator));

            service.registerRole(new AccessRolePermissions(
                    "CaseWorker", "Standard worker", null,
                    Map.of("Work-Loan", new ClassPermissions(3, 2, 0, 1, 0)),
                    Set.of()
            ));

            assertTrue(service.hasPermission("user1", "Work-Loan", Permission.READ));
            assertTrue(service.hasPermission("user1", "Work-Loan", Permission.WRITE));
            assertTrue(service.hasPermission("user1", "Work-Loan", Permission.EXECUTE_ACTIVITIES));
        }

        @Test
        @DisplayName("returns false when permission level is 0")
        void deniesPermissionWhenLevelZero() {
            when(operatorRepository.findByOperatorId("user1")).thenReturn(Optional.of(testOperator));

            service.registerRole(new AccessRolePermissions(
                    "CaseWorker", "Standard worker", null,
                    Map.of("Work-Loan", new ClassPermissions(3, 2, 0, 1, 0)),
                    Set.of()
            ));

            assertFalse(service.hasPermission("user1", "Work-Loan", Permission.DELETE));
            assertFalse(service.hasPermission("user1", "Work-Loan", Permission.EXECUTE_REPORTS));
        }

        @Test
        @DisplayName("returns false when class not in permissions map")
        void deniesPermissionWhenClassNotInMap() {
            when(operatorRepository.findByOperatorId("user1")).thenReturn(Optional.of(testOperator));

            service.registerRole(new AccessRolePermissions(
                    "CaseWorker", "Standard worker", null,
                    Map.of("Work-Loan", new ClassPermissions(3, 2, 0, 1, 0)),
                    Set.of()
            ));

            assertFalse(service.hasPermission("user1", "Work-Insurance", Permission.READ));
        }

        @Test
        @DisplayName("returns false when operator has no roles")
        void deniesPermissionWhenNoRoles() {
            var operatorNoRoles = Operator.builder()
                    .operatorId("noroles")
                    .accessGroup(AccessGroup.builder().groupName("EmptyGroup").roles(Set.of()).build())
                    .build();
            when(operatorRepository.findByOperatorId("noroles")).thenReturn(Optional.of(operatorNoRoles));

            assertFalse(service.hasPermission("noroles", "Work-Loan", Permission.READ));
        }

        @Test
        @DisplayName("returns false when operator not found")
        void deniesPermissionWhenOperatorNotFound() {
            when(operatorRepository.findByOperatorId("unknown")).thenReturn(Optional.empty());

            assertFalse(service.hasPermission("unknown", "Work-Loan", Permission.READ));
        }
    }

    @Nested
    @DisplayName("Deny Rules — absolute deny overrides allow")
    class DenyRuleTests {

        @Test
        @DisplayName("deny rule blocks permission even when role allows it")
        void denyRuleOverridesAllow() {
            when(operatorRepository.findByOperatorId("user1")).thenReturn(Optional.of(testOperator));

            service.registerRole(new AccessRolePermissions(
                    "CaseWorker", "Standard worker", null,
                    Map.of("Work-Loan", new ClassPermissions(5, 5, 5, 5, 5)),
                    Set.of()
            ));

            service.registerDenyRule(new AccessDenyRule(
                    "DenyDelete", "Work-Loan", Set.of(Permission.DELETE)
            ));

            assertTrue(service.hasPermission("user1", "Work-Loan", Permission.READ));
            assertTrue(service.hasPermission("user1", "Work-Loan", Permission.WRITE));
            assertFalse(service.hasPermission("user1", "Work-Loan", Permission.DELETE));
        }

        @Test
        @DisplayName("deny rule with multiple permissions blocks all of them")
        void denyRuleBlocksMultiplePermissions() {
            when(operatorRepository.findByOperatorId("user1")).thenReturn(Optional.of(testOperator));

            service.registerRole(new AccessRolePermissions(
                    "CaseWorker", "Standard worker", null,
                    Map.of("Work-Loan", new ClassPermissions(5, 5, 5, 5, 5)),
                    Set.of()
            ));

            service.registerDenyRule(new AccessDenyRule(
                    "DenyWriteDelete", "Work-Loan",
                    Set.of(Permission.WRITE, Permission.DELETE)
            ));

            assertTrue(service.hasPermission("user1", "Work-Loan", Permission.READ));
            assertFalse(service.hasPermission("user1", "Work-Loan", Permission.WRITE));
            assertFalse(service.hasPermission("user1", "Work-Loan", Permission.DELETE));
        }
    }

    @Nested
    @DisplayName("checkPropertyAccess — ABAC")
    class PropertyAccessTests {

        @Test
        @DisplayName("returns allowed with masking when policy specifies masking")
        void returnsAllowedWithMasking() {
            service.registerPolicy(new AccessPolicy(
                    "SensitiveDataPolicy", "Work-Loan",
                    List.of(new AccessPolicy.PropertyRule(
                            "ssn", true, false, MaskingStrategy.PARTIAL_MASK, List.of()
                    ))
            ));

            var result = service.checkPropertyAccess("user1", "Work-Loan", "ssn", "read");
            assertTrue(result.allowed());
            assertEquals(MaskingStrategy.PARTIAL_MASK, result.masking());
        }

        @Test
        @DisplayName("returns denied when write not allowed on property")
        void deniesWriteWhenNotAllowed() {
            service.registerPolicy(new AccessPolicy(
                    "ReadOnlyPolicy", "Work-Loan",
                    List.of(new AccessPolicy.PropertyRule(
                            "salary", true, false, MaskingStrategy.ALL_ASTERISKS, List.of()
                    ))
            ));

            var result = service.checkPropertyAccess("user1", "Work-Loan", "salary", "write");
            assertFalse(result.allowed());
            assertEquals(MaskingStrategy.HIDE, result.masking());
        }

        @Test
        @DisplayName("returns allowed with no masking when no policy exists")
        void defaultAllowedWhenNoPolicyExists() {
            var result = service.checkPropertyAccess("user1", "Work-Loan", "name", "read");
            assertTrue(result.allowed());
            assertEquals(MaskingStrategy.NONE, result.masking());
        }

        @Test
        @DisplayName("deny rule blocks property access")
        void denyRuleBlocksPropertyAccess() {
            service.registerDenyRule(new AccessDenyRule(
                    "DenyRead", "Work-Loan", Set.of(Permission.READ)
            ));

            var result = service.checkPropertyAccess("user1", "Work-Loan", "ssn", "read");
            assertFalse(result.allowed());
            assertEquals(MaskingStrategy.HIDE, result.masking());
        }

        @Test
        @DisplayName("HIDE masking strategy hides property completely")
        void hideMaskingHidesProperty() {
            service.registerPolicy(new AccessPolicy(
                    "HidePolicy", "Work-Loan",
                    List.of(new AccessPolicy.PropertyRule(
                            "internalNotes", false, false, MaskingStrategy.HIDE, List.of()
                    ))
            ));

            var result = service.checkPropertyAccess("user1", "Work-Loan", "internalNotes", "read");
            assertFalse(result.allowed());
            assertEquals(MaskingStrategy.HIDE, result.masking());
        }
    }

    @Nested
    @DisplayName("hasPrivilege — Privilege tokens")
    class PrivilegeTests {

        @Test
        @DisplayName("returns true when role has the privilege")
        void grantsPrivilegeWhenRoleHasIt() {
            when(operatorRepository.findByOperatorId("user1")).thenReturn(Optional.of(testOperator));

            service.registerRole(new AccessRolePermissions(
                    "CaseWorker", "Standard worker", null,
                    Map.of(),
                    Set.of("CanOverrideSLA", "CanReassign")
            ));

            assertTrue(service.hasPrivilege("user1", "CanOverrideSLA"));
            assertTrue(service.hasPrivilege("user1", "CanReassign"));
        }

        @Test
        @DisplayName("returns false when role does not have the privilege")
        void deniesPrivilegeWhenRoleDoesNotHaveIt() {
            when(operatorRepository.findByOperatorId("user1")).thenReturn(Optional.of(testOperator));

            service.registerRole(new AccessRolePermissions(
                    "CaseWorker", "Standard worker", null,
                    Map.of(),
                    Set.of("CanReassign")
            ));

            assertFalse(service.hasPrivilege("user1", "CanDeleteCase"));
        }

        @Test
        @DisplayName("returns false when operator not found")
        void deniesPrivilegeWhenOperatorNotFound() {
            when(operatorRepository.findByOperatorId("unknown")).thenReturn(Optional.empty());

            assertFalse(service.hasPrivilege("unknown", "CanOverrideSLA"));
        }
    }

    @Nested
    @DisplayName("getAccessGroup")
    class GetAccessGroupTests {

        @Test
        @DisplayName("returns access group for valid operator")
        void returnsAccessGroupForValidOperator() {
            when(operatorRepository.findByOperatorId("user1")).thenReturn(Optional.of(testOperator));

            var result = service.getAccessGroup("user1");
            assertNotNull(result);
            assertEquals("WorkerGroup", result.getGroupName());
        }

        @Test
        @DisplayName("throws when operator not found")
        void throwsWhenOperatorNotFound() {
            when(operatorRepository.findByOperatorId("unknown")).thenReturn(Optional.empty());

            assertThrows(IllegalArgumentException.class,
                    () -> service.getAccessGroup("unknown"));
        }

        @Test
        @DisplayName("throws when operator has no access group")
        void throwsWhenNoAccessGroup() {
            var operatorNoGroup = Operator.builder()
                    .operatorId("nogroup")
                    .build();
            when(operatorRepository.findByOperatorId("nogroup")).thenReturn(Optional.of(operatorNoGroup));

            assertThrows(IllegalArgumentException.class,
                    () -> service.getAccessGroup("nogroup"));
        }
    }

    @Nested
    @DisplayName("clearRegistries")
    class RegistryTests {

        @Test
        @DisplayName("clearRegistries removes all registered rules")
        void clearRegistriesRemovesAll() {
            when(operatorRepository.findByOperatorId("user1")).thenReturn(Optional.of(testOperator));

            service.registerRole(new AccessRolePermissions(
                    "CaseWorker", "Standard worker", null,
                    Map.of("Work-Loan", new ClassPermissions(5, 5, 5, 5, 5)),
                    Set.of("CanOverrideSLA")
            ));

            assertTrue(service.hasPermission("user1", "Work-Loan", Permission.READ));
            assertTrue(service.hasPrivilege("user1", "CanOverrideSLA"));

            service.clearRegistries();

            assertFalse(service.hasPermission("user1", "Work-Loan", Permission.READ));
            assertFalse(service.hasPrivilege("user1", "CanOverrideSLA"));
        }
    }
}
