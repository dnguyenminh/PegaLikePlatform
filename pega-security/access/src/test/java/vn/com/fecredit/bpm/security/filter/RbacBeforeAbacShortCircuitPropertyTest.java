package vn.com.fecredit.bpm.security.filter;

import net.jqwik.api.*;
import net.jqwik.api.constraints.*;

/**
 * Property 26: RBAC Before ABAC — Short-Circuit Evaluation.
 * If RBAC denies, ABAC must NOT be evaluated.
 *
 * <p><b>Validates: Requirements G55.1, G55.2</b>
 */
class RbacBeforeAbacShortCircuitPropertyTest {

    /**
     * When RBAC denies, the pipeline stops at step 4 and ABAC (step 5) is never reached.
     */
    @Property(tries = 100)
    @Label("P26a: RBAC deny short-circuits — ABAC not evaluated")
    void rbacDeny_shortCircuitsAbac(
            @ForAll boolean jwtValid,
            @ForAll boolean tenantActive,
            @ForAll boolean accessGroupMatch,
            @ForAll boolean abacAllowed) {

        // When RBAC denies
        var result = SecurityPipelineFilter.evaluatePipeline(
                jwtValid, tenantActive, accessGroupMatch, false, abacAllowed);

        if (jwtValid && tenantActive && accessGroupMatch) {
            // RBAC denied at step 4 — regardless of ABAC value
            assert !result.allowed() : "Should be denied when RBAC denies";
            assert result.step() == 4 : "Should stop at step 4 (RBAC), not reach ABAC";
            assert result.deniedReason().contains("RBAC") : "Reason should mention RBAC";
        }
    }

    /**
     * When RBAC allows but ABAC denies, pipeline stops at step 5.
     */
    @Property(tries = 100)
    @Label("P26b: RBAC allow + ABAC deny stops at step 5")
    void rbacAllow_abacDeny_stopsAtStep5() {
        var result = SecurityPipelineFilter.evaluatePipeline(true, true, true, true, false);
        assert !result.allowed() : "Should be denied when ABAC denies";
        assert result.step() == 5 : "Should stop at step 5 (ABAC)";
    }

    /**
     * When all steps pass, pipeline allows at step 7.
     */
    @Property(tries = 100)
    @Label("P26c: All steps pass — pipeline allows")
    void allStepsPass_pipelineAllows() {
        var result = SecurityPipelineFilter.evaluatePipeline(true, true, true, true, true);
        assert result.allowed() : "Should be allowed when all steps pass";
        assert result.step() == 7 : "Should reach step 7";
    }

    /**
     * Pipeline evaluation is deterministic — same inputs always produce same output.
     */
    @Property(tries = 100)
    @Label("P26d: Pipeline evaluation is deterministic")
    void pipelineIsDeterministic(
            @ForAll boolean jwt, @ForAll boolean tenant,
            @ForAll boolean ag, @ForAll boolean rbac, @ForAll boolean abac) {
        var r1 = SecurityPipelineFilter.evaluatePipeline(jwt, tenant, ag, rbac, abac);
        var r2 = SecurityPipelineFilter.evaluatePipeline(jwt, tenant, ag, rbac, abac);
        assert r1.allowed() == r2.allowed();
        assert r1.step() == r2.step();
    }
}
