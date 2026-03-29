package vn.com.fecredit.bpm.security.service;

import net.jqwik.api.*;
import net.jqwik.api.constraints.*;
import org.mockito.Mockito;
import vn.com.fecredit.bpm.security.domain.*;
import vn.com.fecredit.bpm.security.domain.AccessRolePermissions.ClassPermissions;
import vn.com.fecredit.bpm.security.repository.AccessGroupRepository;
import vn.com.fecredit.bpm.security.repository.OperatorRepository;

import java.util.*;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.when;

/**
 * Property-Based Test for RBAC Permission Consistency.
 *
 * <p><b>Property 7: RBAC Permission Consistency</b> — For any operator with a registered
 * Access Role and for any class, {@code hasPermission(operator, class, permission)} returns
 * {@code true} if and only if the permission level in the role's ClassPermissions is &gt; 0.
 * Level 0 means denied, level &gt; 0 means allowed.
 *
 * <p><b>Validates: Requirements A8.1, D10.1</b>
 */
class RbacPermissionConsistencyPropertyTest {

    private static final String OPERATOR_ID = "testOperator";
    private static final String ROLE_NAME = "TestRole";
    private static final String CLASS_NAME = "Work-TestClass";

    /**
     * Property 7a: hasPermission returns (level &gt; 0) for any generated permission level and Permission type.
     *
     * <p>For any permission level in [0..5] and any Permission enum value, hasPermission must return
     * true when level &gt; 0 and false when level == 0.
     *
     * <p><b>Validates: Requirements A8.1, D10.1</b>
     */
    @Property(tries = 100)
    @Label("P7a: hasPermission consistent with permissions map (0=denied, >0=allowed)")
    void hasPermission_consistentWithPermissionLevel(
            @ForAll Permission permission,
            @ForAll @IntRange(min = 0, max = 5) int level
    ) {
        // Arrange: build service with mocked repositories
        OperatorRepository operatorRepo = Mockito.mock(OperatorRepository.class);
        AccessGroupRepository accessGroupRepo = Mockito.mock(AccessGroupRepository.class);
        AccessControlServiceImpl service = new AccessControlServiceImpl(operatorRepo, accessGroupRepo);

        // Build ClassPermissions where the target permission has the generated level,
        // all others default to 0
        ClassPermissions classPerms = buildClassPermissions(permission, level);

        // Register the role
        AccessRolePermissions role = new AccessRolePermissions(
                ROLE_NAME, "Test role", null,
                Map.of(CLASS_NAME, classPerms),
                Set.of()
        );
        service.registerRole(role);

        // Build operator with access group containing the role
        AccessRole accessRole = AccessRole.builder()
                .id("role-id")
                .roleName(ROLE_NAME)
                .build();
        AccessGroup accessGroup = AccessGroup.builder()
                .id("ag-id")
                .groupName("TestGroup")
                .roles(Set.of(accessRole))
                .build();
        Operator operator = Operator.builder()
                .operatorId(OPERATOR_ID)
                .accessGroup(accessGroup)
                .build();
        when(operatorRepo.findByOperatorId(OPERATOR_ID)).thenReturn(Optional.of(operator));

        // Act
        boolean result = service.hasPermission(OPERATOR_ID, CLASS_NAME, permission);

        // Assert: result must be consistent with level > 0
        boolean expectedAllowed = level > 0;
        assertThat(result)
                .as("hasPermission for %s with level %d should be %s", permission, level, expectedAllowed)
                .isEqualTo(expectedAllowed);
    }

    /**
     * Property 7b: hasPermission returns false for all Permission types when all levels are 0.
     *
     * <p><b>Validates: Requirements A8.1, D10.1</b>
     */
    @Property(tries = 100)
    @Label("P7b: all-zero ClassPermissions denies every Permission type")
    void allZeroPermissions_denyEverything(
            @ForAll Permission permission
    ) {
        OperatorRepository operatorRepo = Mockito.mock(OperatorRepository.class);
        AccessGroupRepository accessGroupRepo = Mockito.mock(AccessGroupRepository.class);
        AccessControlServiceImpl service = new AccessControlServiceImpl(operatorRepo, accessGroupRepo);

        // All levels = 0
        ClassPermissions allZero = new ClassPermissions(0, 0, 0, 0, 0);
        service.registerRole(new AccessRolePermissions(
                ROLE_NAME, "Test role", null,
                Map.of(CLASS_NAME, allZero),
                Set.of()
        ));

        AccessRole accessRole = AccessRole.builder().id("r1").roleName(ROLE_NAME).build();
        AccessGroup ag = AccessGroup.builder().id("ag1").groupName("G").roles(Set.of(accessRole)).build();
        Operator op = Operator.builder().operatorId(OPERATOR_ID).accessGroup(ag).build();
        when(operatorRepo.findByOperatorId(OPERATOR_ID)).thenReturn(Optional.of(op));

        assertThat(service.hasPermission(OPERATOR_ID, CLASS_NAME, permission))
                .as("All-zero permissions must deny %s", permission)
                .isFalse();
    }

    /**
     * Property 7c: hasPermission returns true for all Permission types when all levels are max (5).
     *
     * <p><b>Validates: Requirements A8.1, D10.1</b>
     */
    @Property(tries = 100)
    @Label("P7c: all-max ClassPermissions grants every Permission type")
    void allMaxPermissions_grantEverything(
            @ForAll Permission permission
    ) {
        OperatorRepository operatorRepo = Mockito.mock(OperatorRepository.class);
        AccessGroupRepository accessGroupRepo = Mockito.mock(AccessGroupRepository.class);
        AccessControlServiceImpl service = new AccessControlServiceImpl(operatorRepo, accessGroupRepo);

        // All levels = 5
        ClassPermissions allMax = new ClassPermissions(5, 5, 5, 5, 5);
        service.registerRole(new AccessRolePermissions(
                ROLE_NAME, "Test role", null,
                Map.of(CLASS_NAME, allMax),
                Set.of()
        ));

        AccessRole accessRole = AccessRole.builder().id("r1").roleName(ROLE_NAME).build();
        AccessGroup ag = AccessGroup.builder().id("ag1").groupName("G").roles(Set.of(accessRole)).build();
        Operator op = Operator.builder().operatorId(OPERATOR_ID).accessGroup(ag).build();
        when(operatorRepo.findByOperatorId(OPERATOR_ID)).thenReturn(Optional.of(op));

        assertThat(service.hasPermission(OPERATOR_ID, CLASS_NAME, permission))
                .as("All-max permissions must grant %s", permission)
                .isTrue();
    }

    /**
     * Property 7d: levelFor on ClassPermissions is consistent with the constructor values.
     *
     * <p>For any generated levels (0-5) for each permission type, ClassPermissions.levelFor()
     * must return the exact value that was passed to the constructor.
     *
     * <p><b>Validates: Requirements A8.1, D10.1</b>
     */
    @Property(tries = 100)
    @Label("P7d: ClassPermissions.levelFor returns exact constructor value")
    void levelFor_returnsExactConstructorValue(
            @ForAll @IntRange(min = 0, max = 5) int read,
            @ForAll @IntRange(min = 0, max = 5) int write,
            @ForAll @IntRange(min = 0, max = 5) int delete,
            @ForAll @IntRange(min = 0, max = 5) int execAct,
            @ForAll @IntRange(min = 0, max = 5) int execRep
    ) {
        ClassPermissions cp = new ClassPermissions(read, write, delete, execAct, execRep);

        assertThat(cp.levelFor(Permission.READ)).isEqualTo(read);
        assertThat(cp.levelFor(Permission.WRITE)).isEqualTo(write);
        assertThat(cp.levelFor(Permission.DELETE)).isEqualTo(delete);
        assertThat(cp.levelFor(Permission.EXECUTE_ACTIVITIES)).isEqualTo(execAct);
        assertThat(cp.levelFor(Permission.EXECUTE_REPORTS)).isEqualTo(execRep);
    }

    // ── Helper ──────────────────────────────────────────────────────────

    /**
     * Build a ClassPermissions where only the specified permission has the given level;
     * all other permissions are set to 0.
     */
    private ClassPermissions buildClassPermissions(Permission target, int level) {
        int r = 0, w = 0, d = 0, ea = 0, er = 0;
        switch (target) {
            case READ -> r = level;
            case WRITE -> w = level;
            case DELETE -> d = level;
            case EXECUTE_ACTIVITIES -> ea = level;
            case EXECUTE_REPORTS -> er = level;
        }
        return new ClassPermissions(r, w, d, ea, er);
    }
}
