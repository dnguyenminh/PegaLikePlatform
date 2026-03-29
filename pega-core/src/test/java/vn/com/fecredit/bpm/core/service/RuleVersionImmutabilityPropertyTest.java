package vn.com.fecredit.bpm.core.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import net.jqwik.api.*;
import net.jqwik.api.constraints.*;
import org.mockito.Mockito;
import vn.com.fecredit.bpm.core.domain.Rule;
import vn.com.fecredit.bpm.core.domain.RuleStatus;
import vn.com.fecredit.bpm.core.repository.RuleRepository;

import java.time.Instant;
import java.util.*;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

/**
 * Property-Based Tests for Rule Version Immutability.
 *
 * <p><b>Property 2: Rule Version Immutability</b> — Update Rule phải tạo version mới,
 * giữ nguyên version cũ. The returned Rule must have a NEW UUID, incremented version,
 * status DRAFT, and the original Rule must remain unmodified.</p>
 *
 * <p><b>Validates: Requirements A1.5</b></p>
 */
class RuleVersionImmutabilityPropertyTest {

    private final ObjectMapper mapper = new ObjectMapper();

    // ── Arbitraries ──────────────────────────────────────────────────────────

    @Provide
    Arbitrary<String> validVersions() {
        return Arbitraries.integers().between(1, 99).tuple3()
                .map(t -> "%02d.%02d.%02d".formatted(t.get1(), t.get2(), t.get3()));
    }

    @Provide
    Arbitrary<String> ruleTypes() {
        return Arbitraries.of(
                "Rule-Obj-Flow", "Rule-Obj-Activity", "Rule-HTML-Section",
                "Rule-Obj-CaseType", "Rule-Declare-DecisionTable", "Rule-Obj-When"
        );
    }

    @Provide
    Arbitrary<RuleStatus> nonDraftStatuses() {
        return Arbitraries.of(
                RuleStatus.CHECKED_IN, RuleStatus.AVAILABLE,
                RuleStatus.CHECKED_OUT, RuleStatus.FINAL
        );
    }

    // ── Property: Update creates new version with new UUID ───────────────────

    /**
     * <b>Property 2a: Update creates a new Rule with different UUID</b>
     *
     * <p>For any existing Rule, calling updateRule() must return a Rule whose ID
     * is different from the original.</p>
     *
     * <p><b>Validates: Requirements A1.5</b></p>
     */
    @Property(tries = 100)
    void updateCreatesNewRuleWithDifferentUuid(
            @ForAll("ruleTypes") String ruleType,
            @ForAll("validVersions") String version,
            @ForAll @AlphaChars @StringLength(min = 1, max = 20) String name
    ) {
        // Arrange
        UUID originalId = UUID.randomUUID();
        Rule original = buildRule(originalId, ruleType, name, version, RuleStatus.AVAILABLE);

        RuleRepository repo = Mockito.mock(RuleRepository.class);
        RuleContentValidator validator = Mockito.mock(RuleContentValidator.class);
        when(repo.findById(originalId)).thenReturn(Optional.of(original));
        when(repo.save(any(Rule.class))).thenAnswer(inv -> inv.getArgument(0));
        when(validator.validate(any(), any())).thenReturn(List.of());

        var service = new RuleManagementService(repo, validator);

        ObjectNode newContent = mapper.createObjectNode();
        newContent.put("updated", true);

        // Act
        Rule updated = service.updateRule(originalId, newContent, "operator-1");

        // Assert
        assertThat(updated.getId())
                .as("Updated Rule must have a NEW UUID different from original %s", originalId)
                .isNotEqualTo(originalId);
    }

    /**
     * <b>Property 2b: Update increments the version</b>
     *
     * <p>For any existing Rule with a valid version, the updated Rule's version
     * must be the result of incrementVersion() applied to the original version.</p>
     *
     * <p><b>Validates: Requirements A1.5</b></p>
     */
    @Property(tries = 100)
    void updateIncrementsVersion(
            @ForAll("ruleTypes") String ruleType,
            @ForAll("validVersions") String version,
            @ForAll @AlphaChars @StringLength(min = 1, max = 20) String name
    ) {
        UUID originalId = UUID.randomUUID();
        Rule original = buildRule(originalId, ruleType, name, version, RuleStatus.AVAILABLE);

        RuleRepository repo = Mockito.mock(RuleRepository.class);
        RuleContentValidator validator = Mockito.mock(RuleContentValidator.class);
        when(repo.findById(originalId)).thenReturn(Optional.of(original));
        when(repo.save(any(Rule.class))).thenAnswer(inv -> inv.getArgument(0));
        when(validator.validate(any(), any())).thenReturn(List.of());

        var service = new RuleManagementService(repo, validator);
        String expectedVersion = RuleManagementService.incrementVersion(version);

        ObjectNode newContent = mapper.createObjectNode();
        newContent.put("updated", true);

        Rule updated = service.updateRule(originalId, newContent, "operator-1");

        assertThat(updated.getVersion())
                .as("Updated Rule version must be incremented from '%s' to '%s'", version, expectedVersion)
                .isEqualTo(expectedVersion);
    }

    /**
     * <b>Property 2c: Original Rule is NOT modified after update</b>
     *
     * <p>For any existing Rule, after calling updateRule(), the original Rule object's
     * version and status must remain unchanged.</p>
     *
     * <p><b>Validates: Requirements A1.5</b></p>
     */
    @Property(tries = 100)
    void originalRuleRemainsUnmodifiedAfterUpdate(
            @ForAll("ruleTypes") String ruleType,
            @ForAll("validVersions") String version,
            @ForAll("nonDraftStatuses") RuleStatus originalStatus,
            @ForAll @AlphaChars @StringLength(min = 1, max = 20) String name
    ) {
        UUID originalId = UUID.randomUUID();
        Rule original = buildRule(originalId, ruleType, name, version, originalStatus);

        // Snapshot original state before update
        String snapshotVersion = original.getVersion();
        RuleStatus snapshotStatus = original.getStatus();
        UUID snapshotId = original.getId();

        RuleRepository repo = Mockito.mock(RuleRepository.class);
        RuleContentValidator validator = Mockito.mock(RuleContentValidator.class);
        when(repo.findById(originalId)).thenReturn(Optional.of(original));
        when(repo.save(any(Rule.class))).thenAnswer(inv -> inv.getArgument(0));
        when(validator.validate(any(), any())).thenReturn(List.of());

        var service = new RuleManagementService(repo, validator);

        ObjectNode newContent = mapper.createObjectNode();
        newContent.put("updated", true);

        service.updateRule(originalId, newContent, "operator-1");

        // Assert original is untouched
        assertThat(original.getId())
                .as("Original Rule ID must not change")
                .isEqualTo(snapshotId);
        assertThat(original.getVersion())
                .as("Original Rule version must remain '%s'", snapshotVersion)
                .isEqualTo(snapshotVersion);
        assertThat(original.getStatus())
                .as("Original Rule status must remain '%s'", snapshotStatus)
                .isEqualTo(snapshotStatus);
    }

    /**
     * <b>Property 2d: New version always has status DRAFT</b>
     *
     * <p>For any existing Rule regardless of its current status, the newly created
     * version must always have status DRAFT.</p>
     *
     * <p><b>Validates: Requirements A1.5</b></p>
     */
    @Property(tries = 100)
    void newVersionAlwaysHasStatusDraft(
            @ForAll("ruleTypes") String ruleType,
            @ForAll("validVersions") String version,
            @ForAll("nonDraftStatuses") RuleStatus originalStatus,
            @ForAll @AlphaChars @StringLength(min = 1, max = 20) String name
    ) {
        UUID originalId = UUID.randomUUID();
        Rule original = buildRule(originalId, ruleType, name, version, originalStatus);

        RuleRepository repo = Mockito.mock(RuleRepository.class);
        RuleContentValidator validator = Mockito.mock(RuleContentValidator.class);
        when(repo.findById(originalId)).thenReturn(Optional.of(original));
        when(repo.save(any(Rule.class))).thenAnswer(inv -> inv.getArgument(0));
        when(validator.validate(any(), any())).thenReturn(List.of());

        var service = new RuleManagementService(repo, validator);

        ObjectNode newContent = mapper.createObjectNode();
        newContent.put("updated", true);

        Rule updated = service.updateRule(originalId, newContent, "operator-1");

        assertThat(updated.getStatus())
                .as("New version must always have status DRAFT, regardless of original status '%s'",
                        originalStatus)
                .isEqualTo(RuleStatus.DRAFT);
    }

    // ── Helper ───────────────────────────────────────────────────────────────

    private Rule buildRule(UUID id, String ruleType, String name, String version, RuleStatus status) {
        ObjectNode content = mapper.createObjectNode();
        content.put("placeholder", "data");

        return Rule.builder()
                .id(id)
                .ruleType(ruleType)
                .name(name)
                .appliesTo("Work-Test")
                .version(version)
                .status(status)
                .content(content)
                .tenantId(UUID.randomUUID())
                .rulesetName("TestRuleset")
                .rulesetVersion("01.01.01")
                .createdBy("system")
                .createdAt(Instant.now())
                .updatedAt(Instant.now())
                .build();
    }
}
