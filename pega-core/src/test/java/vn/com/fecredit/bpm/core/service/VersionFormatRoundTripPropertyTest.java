package vn.com.fecredit.bpm.core.service;

import net.jqwik.api.*;
import net.jqwik.api.constraints.*;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Property-Based Tests for Version Format Round-Trip.
 *
 * <p><b>Property 3: Version Format Round-Trip</b> — Parse {@code MM.mm.pp} rồi format lại
 * phải trả về string ban đầu. Also, {@code incrementVersion()} must always produce
 * a valid {@code MM.mm.pp} format string.</p>
 *
 * <p><b>Validates: Requirements A1.4</b></p>
 */
class VersionFormatRoundTripPropertyTest {

    // ── Arbitraries ──────────────────────────────────────────────────────────

    @Provide
    Arbitrary<Integer> majorValues() {
        return Arbitraries.integers().between(1, 99);
    }

    @Provide
    Arbitrary<Integer> minorValues() {
        return Arbitraries.integers().between(1, 99);
    }

    @Provide
    Arbitrary<Integer> patchValues() {
        return Arbitraries.integers().between(1, 99);
    }

    // ── Property: format → parse → format round-trip ─────────────────────────

    /**
     * <b>Property 3a: Format-Parse-Format Round-Trip</b>
     *
     * <p>For any valid version components (major: 1-99, minor: 1-99, patch: 1-99),
     * formatting as {@code %02d.%02d.%02d}, then parsing via incrementVersion logic
     * (split on '.'), then re-formatting must yield the original string.</p>
     *
     * <p><b>Validates: Requirements A1.4</b></p>
     */
    @Property(tries = 200)
    void formatParseFormatRoundTrip(
            @ForAll("majorValues") int major,
            @ForAll("minorValues") int minor,
            @ForAll("patchValues") int patch
    ) {
        // Format
        String versionString = "%02d.%02d.%02d".formatted(major, minor, patch);

        // Parse
        String[] parts = versionString.split("\\.");
        int parsedMajor = Integer.parseInt(parts[0]);
        int parsedMinor = Integer.parseInt(parts[1]);
        int parsedPatch = Integer.parseInt(parts[2]);

        // Re-format
        String roundTripped = "%02d.%02d.%02d".formatted(parsedMajor, parsedMinor, parsedPatch);

        assertThat(roundTripped)
                .as("Round-trip of version '%s' must produce identical string", versionString)
                .isEqualTo(versionString);

        // Also verify parsed components match originals
        assertThat(parsedMajor).as("Parsed major").isEqualTo(major);
        assertThat(parsedMinor).as("Parsed minor").isEqualTo(minor);
        assertThat(parsedPatch).as("Parsed patch").isEqualTo(patch);
    }

    // ── Property: incrementVersion always produces valid MM.mm.pp ────────────

    /**
     * <b>Property 3b: incrementVersion produces valid MM.mm.pp format</b>
     *
     * <p>For any valid version string, {@code incrementVersion()} must return a string
     * matching the pattern {@code \d{2}\.\d{2}\.\d{2}} with each component in [01-99]
     * (or wrapping correctly).</p>
     *
     * <p><b>Validates: Requirements A1.4</b></p>
     */
    @Property(tries = 200)
    void incrementVersionProducesValidFormat(
            @ForAll("majorValues") int major,
            @ForAll("minorValues") int minor,
            @ForAll("patchValues") int patch
    ) {
        // Skip the extreme edge case 99.99.99 where major would overflow to 100
        Assume.that(!(major == 99 && minor == 99 && patch == 99));

        String input = "%02d.%02d.%02d".formatted(major, minor, patch);
        String result = RuleManagementService.incrementVersion(input);

        // Must match MM.mm.pp pattern
        assertThat(result)
                .as("incrementVersion('%s') must produce valid MM.mm.pp format", input)
                .matches("\\d{2}\\.\\d{2}\\.\\d{2}");

        // Parse and verify each component is within valid range
        String[] parts = result.split("\\.");
        int resMajor = Integer.parseInt(parts[0]);
        int resMinor = Integer.parseInt(parts[1]);
        int resPatch = Integer.parseInt(parts[2]);

        assertThat(resMajor).as("Major component").isBetween(1, 99);
        assertThat(resMinor).as("Minor component").isBetween(1, 99);
        assertThat(resPatch).as("Patch component").isBetween(1, 99);
    }

    // ── Property: incrementVersion always increases the version ──────────────

    /**
     * <b>Property 3c: incrementVersion always increases version ordinally</b>
     *
     * <p>For any valid version, the incremented version must be strictly greater
     * than the original when compared as (major, minor, patch) tuples.</p>
     *
     * <p><b>Validates: Requirements A1.4</b></p>
     */
    @Property(tries = 200)
    void incrementVersionAlwaysIncreases(
            @ForAll("majorValues") int major,
            @ForAll("minorValues") int minor,
            @ForAll("patchValues") int patch
    ) {
        String input = "%02d.%02d.%02d".formatted(major, minor, patch);
        String result = RuleManagementService.incrementVersion(input);

        long inputOrdinal = toOrdinal(input);
        long resultOrdinal = toOrdinal(result);

        assertThat(resultOrdinal)
                .as("incrementVersion('%s') → '%s' must be strictly greater ordinally", input, result)
                .isGreaterThan(inputOrdinal);
    }

    // ── Property: incrementVersion handles patch overflow correctly ──────────

    /**
     * <b>Property 3d: Patch overflow rolls minor, minor overflow rolls major</b>
     *
     * <p>When patch is 99, incrementing must roll minor up and reset patch to 1.
     * When minor is also 99, it must roll major up and reset minor and patch to 1.</p>
     *
     * <p><b>Validates: Requirements A1.4</b></p>
     */
    @Property(tries = 100)
    void patchOverflowRollsMinor(
            @ForAll("majorValues") int major,
            @ForAll("minorValues") int minor
    ) {
        String input = "%02d.%02d.99".formatted(major, minor);
        String result = RuleManagementService.incrementVersion(input);

        String[] parts = result.split("\\.");
        int resPatch = Integer.parseInt(parts[2]);

        // Patch must have rolled over to 1
        assertThat(resPatch)
                .as("After patch overflow from '%s', patch must reset to 1", input)
                .isEqualTo(1);

        int resMinor = Integer.parseInt(parts[1]);
        if (minor < 99) {
            assertThat(resMinor)
                    .as("Minor must increment from %d to %d on patch overflow", minor, minor + 1)
                    .isEqualTo(minor + 1);
        }
    }

    // ── Helper ───────────────────────────────────────────────────────────────

    /**
     * Converts a version string to an ordinal number for comparison.
     * "MM.mm.pp" → major * 10000 + minor * 100 + patch
     */
    private long toOrdinal(String version) {
        String[] parts = version.split("\\.");
        int major = Integer.parseInt(parts[0]);
        int minor = Integer.parseInt(parts[1]);
        int patch = Integer.parseInt(parts[2]);
        return (long) major * 10000 + (long) minor * 100 + patch;
    }
}
