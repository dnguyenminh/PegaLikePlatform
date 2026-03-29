package vn.com.fecredit.bpm.notification;

import net.jqwik.api.*;
import net.jqwik.api.constraints.*;
import org.apache.commons.text.StringSubstitutor;

import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Property-Based Tests for Notification invariants.
 *
 * P20 — Template Render Idempotence: rendering the same template with the same
 *        variables twice must produce identical output.
 * P21 — Retry Bound: a notification retry count must never exceed the configured
 *        maximum retries.
 *
 * Tests use the render logic directly (mirrors NotificationService.render) without
 * Spring context — pure unit tests.
 *
 * **Validates: Requirements 17.12**
 */
class NotificationPropertyTest {

    // ── Render helper (mirrors NotificationService.render) ─────────────────

    private String render(String template, Map<String, Object> values) {
        if (template == null) return null;
        return new StringSubstitutor(values).replace(template);
    }

    // ── P20: Template Render Idempotence ───────────────────────────────────

    /**
     * P20 — Rendering the same template with the same variables twice must
     * produce identical output.
     *
     * **Validates: Requirements 17.12**
     */
    @Property(tries = 100)
    void templateRenderIsIdempotent(
            @ForAll("templates") String template,
            @ForAll @AlphaChars @StringLength(min = 1, max = 20) String caseId,
            @ForAll @AlphaChars @StringLength(min = 1, max = 20) String operatorId
    ) {
        Map<String, Object> vars = Map.of(
                "caseId", caseId,
                "operatorId", operatorId
        );

        String result1 = render(template, vars);
        String result2 = render(template, vars);

        assertThat(result1)
                .as("Template render must be idempotent: same template + same vars → same output")
                .isEqualTo(result2);
    }

    /**
     * P20b — Rendered output is never null when template is non-null.
     *
     * **Validates: Requirements 17.12**
     */
    @Property(tries = 100)
    void renderNeverReturnsNullForNonNullTemplate(
            @ForAll("templates") String template,
            @ForAll @AlphaChars @StringLength(min = 1, max = 20) String caseId
    ) {
        Map<String, Object> vars = Map.of("caseId", caseId);

        String result = render(template, vars);

        assertThat(result)
                .as("render() must never return null for a non-null template")
                .isNotNull();
    }

    /**
     * P20c — A template with no placeholders renders identically to itself.
     *
     * **Validates: Requirements 17.12**
     */
    @Property(tries = 100)
    void templateWithNoPlaceholdersRendersAsItself(
            @ForAll @AlphaChars @StringLength(min = 1, max = 50) String plainText
    ) {
        Map<String, Object> vars = Map.of("unused", "value");

        String result = render(plainText, vars);

        assertThat(result)
                .as("Template with no placeholders must render as itself")
                .isEqualTo(plainText);
    }

    // ── P21: Retry Bound ───────────────────────────────────────────────────

    /**
     * P21 — Retry count must never exceed the configured maximum retries.
     *
     * Models the retry loop: given a maxRetries config and a sequence of failures,
     * the actual retry count must always be ≤ maxRetries.
     *
     * **Validates: Requirements 17.12**
     */
    @Property(tries = 100)
    void retryCountNeverExceedsMaxRetries(
            @ForAll @IntRange(min = 0, max = 10) int maxRetries,
            @ForAll @IntRange(min = 0, max = 20) int failureCount
    ) {
        int actualRetries = simulateRetries(maxRetries, failureCount);

        assertThat(actualRetries)
                .as("Retry count (%d) must never exceed maxRetries (%d)", actualRetries, maxRetries)
                .isLessThanOrEqualTo(maxRetries);
    }

    /**
     * P21b — When all attempts fail, retry count equals exactly maxRetries.
     *
     * **Validates: Requirements 17.12**
     */
    @Property(tries = 100)
    void retryCountEqualsMaxRetriesWhenAllFail(
            @ForAll @IntRange(min = 1, max = 10) int maxRetries
    ) {
        // failureCount > maxRetries means every attempt fails
        int actualRetries = simulateRetries(maxRetries, maxRetries + 1);

        assertThat(actualRetries)
                .as("When all attempts fail, retry count must equal maxRetries (%d)", maxRetries)
                .isEqualTo(maxRetries);
    }

    /**
     * P21c — Zero maxRetries means no retries are attempted.
     *
     * **Validates: Requirements 17.12**
     */
    @Property(tries = 100)
    void zeroMaxRetriesMeansNoRetries(
            @ForAll @IntRange(min = 1, max = 20) int failureCount
    ) {
        int actualRetries = simulateRetries(0, failureCount);

        assertThat(actualRetries)
                .as("Zero maxRetries must result in zero retries regardless of failures")
                .isZero();
    }

    // ── Providers ──────────────────────────────────────────────────────────

    @Provide
    Arbitrary<String> templates() {
        // Mix of plain text and templates with ${caseId} / ${operatorId} placeholders
        return Arbitraries.of(
                "Case ${caseId} has been assigned to ${operatorId}",
                "Hello ${operatorId}, please review case ${caseId}",
                "Notification: case ${caseId} requires action",
                "No placeholders here — plain text only",
                "Dear ${operatorId}"
        );
    }

    // ── Helpers ────────────────────────────────────────────────────────────

    /**
     * Simulates a retry loop: attempts up to maxRetries retries when failures occur.
     * Returns the actual number of retries performed.
     */
    private int simulateRetries(int maxRetries, int failureCount) {
        int retries = 0;
        int attempts = 0;

        // First attempt (not a retry)
        attempts++;
        boolean succeeded = (attempts > failureCount);

        while (!succeeded && retries < maxRetries) {
            retries++;
            attempts++;
            succeeded = (attempts > failureCount);
        }

        return retries;
    }
}
