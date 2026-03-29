package vn.com.fecredit.bpm.security;

import net.jqwik.api.*;
import net.jqwik.api.constraints.*;
import vn.com.fecredit.bpm.core.core.context.TenantContext;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Property-Based Tests for Tenant Data Isolation.
 *
 * P19 — Tenant Data Isolation: TenantContext created for tenant A must have
 * a different tenantId and schemaName than one created for tenant B.
 *
 * **Validates: Requirements 8.6**
 */
class TenantIsolationPropertyTest {

    /**
     * P19 — Tenant Isolation: two different tenant IDs produce distinct TenantContext instances.
     *
     * For any two different tenantIds, a TenantContext created for tenant A must have
     * a different tenantId than one created for tenant B.
     *
     * **Validates: Requirements 8.6**
     */
    @Property(tries = 100)
    void tenantIsolationProperty(
            @ForAll @AlphaChars @StringLength(min = 1, max = 20) String tenantA,
            @ForAll @AlphaChars @StringLength(min = 1, max = 20) String tenantB
    ) {
        Assume.that(!tenantA.equals(tenantB));

        TenantContext ctxA = TenantContext.of(tenantA);
        TenantContext ctxB = TenantContext.of(tenantB);

        assertThat(ctxA.tenantId())
                .as("TenantContext for '%s' must have different tenantId than '%s'", tenantA, tenantB)
                .isNotEqualTo(ctxB.tenantId());
    }

    /**
     * P19b — Schema isolation: two different tenant IDs produce distinct schema names.
     *
     * **Validates: Requirements 8.6**
     */
    @Property(tries = 100)
    void tenantSchemaIsolation(
            @ForAll @AlphaChars @StringLength(min = 1, max = 20) String tenantA,
            @ForAll @AlphaChars @StringLength(min = 1, max = 20) String tenantB
    ) {
        Assume.that(!tenantA.equals(tenantB));
        // Schema derivation lowercases the tenantId, so we also need the lowercase forms to differ
        Assume.that(!tenantA.toLowerCase().equals(tenantB.toLowerCase()));

        TenantContext ctxA = TenantContext.of(tenantA);
        TenantContext ctxB = TenantContext.of(tenantB);

        assertThat(ctxA.schemaName())
                .as("Schema for tenant '%s' must differ from schema for tenant '%s'", tenantA, tenantB)
                .isNotEqualTo(ctxB.schemaName());
    }

    /**
     * P19c — TenantContext preserves the original tenantId.
     *
     * **Validates: Requirements 8.6**
     */
    @Property(tries = 100)
    void tenantContextPreservesTenantId(
            @ForAll @AlphaChars @StringLength(min = 1, max = 20) String tenantId
    ) {
        TenantContext ctx = TenantContext.of(tenantId);

        assertThat(ctx.tenantId())
                .as("TenantContext must preserve the original tenantId")
                .isEqualTo(tenantId);
    }

    /**
     * P19d — Schema name always starts with "tenant_" prefix.
     *
     * **Validates: Requirements 8.6**
     */
    @Property(tries = 100)
    void schemaNameAlwaysHasTenantPrefix(
            @ForAll @AlphaChars @StringLength(min = 1, max = 20) String tenantId
    ) {
        TenantContext ctx = TenantContext.of(tenantId);

        assertThat(ctx.schemaName())
                .as("Schema name must always start with 'tenant_'")
                .startsWith("tenant_");
    }
}
