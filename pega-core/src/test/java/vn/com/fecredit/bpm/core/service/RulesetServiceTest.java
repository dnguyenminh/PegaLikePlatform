package vn.com.fecredit.bpm.core.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import vn.com.fecredit.bpm.core.domain.Rule;
import vn.com.fecredit.bpm.core.domain.Ruleset;
import vn.com.fecredit.bpm.core.domain.RuleStatus;
import vn.com.fecredit.bpm.core.domain.RulesetStatus;
import vn.com.fecredit.bpm.core.exception.InvalidRulesetTransitionException;
import vn.com.fecredit.bpm.core.exception.RulesetLockedException;
import vn.com.fecredit.bpm.core.exception.RulesetNotFoundException;
import vn.com.fecredit.bpm.core.exception.RuleValidationException;
import vn.com.fecredit.bpm.core.repository.RuleRepository;
import vn.com.fecredit.bpm.core.repository.RulesetRepository;

import java.time.Instant;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class RulesetServiceTest {

    @Mock private RulesetRepository rulesetRepository;
    @Mock private RuleRepository ruleRepository;
    @Mock private RuleContentValidator contentValidator;
    @InjectMocks private RulesetService rulesetService;

    private static final ObjectMapper MAPPER = new ObjectMapper();

    // ─── createRuleset ───────────────────────────────────────────────────────

    @Nested
    @DisplayName("createRuleset")
    class CreateRuleset {

        @Test
        @DisplayName("creates ruleset with OPEN status and initial version 01.01")
        void createsWithOpenStatusAndInitialVersion() {
            when(rulesetRepository.save(any(Ruleset.class))).thenAnswer(inv -> inv.getArgument(0));

            var result = rulesetService.createRuleset("MyApp", "Test app", "admin");

            assertThat(result.getName()).isEqualTo("MyApp");
            assertThat(result.getVersion()).isEqualTo("01.01");
            assertThat(result.getStatus()).isEqualTo(RulesetStatus.OPEN);
            assertThat(result.getCreatedBy()).isEqualTo("admin");
            assertThat(result.getId()).isNotNull();
        }
    }

    // ─── lockRuleset ─────────────────────────────────────────────────────────

    @Nested
    @DisplayName("lockRuleset")
    class LockRuleset {

        @Test
        @DisplayName("transitions OPEN → LOCKED when all rules are valid")
        void transitionsOpenToLocked() {
            var ruleset = buildRuleset("MyApp", "01.01", RulesetStatus.OPEN);
            when(rulesetRepository.findByNameAndVersion("MyApp", "01.01"))
                    .thenReturn(Optional.of(ruleset));
            when(ruleRepository.findByRulesetNameAndRulesetVersion("MyApp", "01.01"))
                    .thenReturn(List.of());
            when(rulesetRepository.save(any(Ruleset.class))).thenAnswer(inv -> inv.getArgument(0));

            var result = rulesetService.lockRuleset("MyApp", "01.01", "admin");

            assertThat(result.getStatus()).isEqualTo(RulesetStatus.LOCKED);
            assertThat(result.getLockedBy()).isEqualTo("admin");
            assertThat(result.getLockedAt()).isNotNull();
        }

        @Test
        @DisplayName("rejects LOCKED → LOCKED transition")
        void rejectsLockedToLocked() {
            var ruleset = buildRuleset("MyApp", "01.01", RulesetStatus.LOCKED);
            when(rulesetRepository.findByNameAndVersion("MyApp", "01.01"))
                    .thenReturn(Optional.of(ruleset));

            assertThatThrownBy(() -> rulesetService.lockRuleset("MyApp", "01.01", "admin"))
                    .isInstanceOf(InvalidRulesetTransitionException.class);
        }

        @Test
        @DisplayName("rejects AVAILABLE → LOCKED transition")
        void rejectsAvailableToLocked() {
            var ruleset = buildRuleset("MyApp", "01.01", RulesetStatus.AVAILABLE);
            when(rulesetRepository.findByNameAndVersion("MyApp", "01.01"))
                    .thenReturn(Optional.of(ruleset));

            assertThatThrownBy(() -> rulesetService.lockRuleset("MyApp", "01.01", "admin"))
                    .isInstanceOf(InvalidRulesetTransitionException.class);
        }

        @Test
        @DisplayName("rejects lock when rules have validation errors (B5.4)")
        void rejectsLockWhenRulesInvalid() {
            var ruleset = buildRuleset("MyApp", "01.01", RulesetStatus.OPEN);
            var invalidRule = buildRule("MyApp", "01.01", "Rule-Obj-Flow", "TestFlow");

            when(rulesetRepository.findByNameAndVersion("MyApp", "01.01"))
                    .thenReturn(Optional.of(ruleset));
            when(ruleRepository.findByRulesetNameAndRulesetVersion("MyApp", "01.01"))
                    .thenReturn(List.of(invalidRule));
            when(contentValidator.validate(eq("Rule-Obj-Flow"), any()))
                    .thenReturn(List.of("Missing required field 'shapes'"));

            assertThatThrownBy(() -> rulesetService.lockRuleset("MyApp", "01.01", "admin"))
                    .isInstanceOf(RuleValidationException.class)
                    .hasMessageContaining("TestFlow");
        }
    }

    // ─── publishRuleset ──────────────────────────────────────────────────────

    @Nested
    @DisplayName("publishRuleset")
    class PublishRuleset {

        @Test
        @DisplayName("transitions LOCKED → AVAILABLE")
        void transitionsLockedToAvailable() {
            var ruleset = buildRuleset("MyApp", "01.01", RulesetStatus.LOCKED);
            when(rulesetRepository.findByNameAndVersion("MyApp", "01.01"))
                    .thenReturn(Optional.of(ruleset));
            when(rulesetRepository.save(any(Ruleset.class))).thenAnswer(inv -> inv.getArgument(0));

            var result = rulesetService.publishRuleset("MyApp", "01.01", "admin");

            assertThat(result.getStatus()).isEqualTo(RulesetStatus.AVAILABLE);
            assertThat(result.getPublishedBy()).isEqualTo("admin");
        }

        @Test
        @DisplayName("rejects OPEN → AVAILABLE transition (must lock first)")
        void rejectsOpenToAvailable() {
            var ruleset = buildRuleset("MyApp", "01.01", RulesetStatus.OPEN);
            when(rulesetRepository.findByNameAndVersion("MyApp", "01.01"))
                    .thenReturn(Optional.of(ruleset));

            assertThatThrownBy(() -> rulesetService.publishRuleset("MyApp", "01.01", "admin"))
                    .isInstanceOf(InvalidRulesetTransitionException.class);
        }

        @Test
        @DisplayName("rejects AVAILABLE → AVAILABLE transition")
        void rejectsAvailableToAvailable() {
            var ruleset = buildRuleset("MyApp", "01.01", RulesetStatus.AVAILABLE);
            when(rulesetRepository.findByNameAndVersion("MyApp", "01.01"))
                    .thenReturn(Optional.of(ruleset));

            assertThatThrownBy(() -> rulesetService.publishRuleset("MyApp", "01.01", "admin"))
                    .isInstanceOf(InvalidRulesetTransitionException.class);
        }
    }

    // ─── ensureWritable ──────────────────────────────────────────────────────

    @Nested
    @DisplayName("ensureWritable")
    class EnsureWritable {

        @Test
        @DisplayName("allows write when ruleset is OPEN")
        void allowsWriteWhenOpen() {
            var ruleset = buildRuleset("MyApp", "01.01", RulesetStatus.OPEN);
            when(rulesetRepository.findByNameAndVersion("MyApp", "01.01"))
                    .thenReturn(Optional.of(ruleset));

            // Should not throw
            rulesetService.ensureWritable("MyApp", "01.01");
        }

        @Test
        @DisplayName("rejects write when ruleset is LOCKED")
        void rejectsWriteWhenLocked() {
            var ruleset = buildRuleset("MyApp", "01.01", RulesetStatus.LOCKED);
            when(rulesetRepository.findByNameAndVersion("MyApp", "01.01"))
                    .thenReturn(Optional.of(ruleset));

            assertThatThrownBy(() -> rulesetService.ensureWritable("MyApp", "01.01"))
                    .isInstanceOf(RulesetLockedException.class)
                    .hasMessageContaining("LOCKED");
        }

        @Test
        @DisplayName("rejects write when ruleset is AVAILABLE")
        void rejectsWriteWhenAvailable() {
            var ruleset = buildRuleset("MyApp", "01.01", RulesetStatus.AVAILABLE);
            when(rulesetRepository.findByNameAndVersion("MyApp", "01.01"))
                    .thenReturn(Optional.of(ruleset));

            assertThatThrownBy(() -> rulesetService.ensureWritable("MyApp", "01.01"))
                    .isInstanceOf(RulesetLockedException.class)
                    .hasMessageContaining("AVAILABLE");
        }

        @Test
        @DisplayName("allows write when rulesetName is null")
        void allowsWriteWhenNullRuleset() {
            // Should not throw
            rulesetService.ensureWritable(null, null);
        }
    }

    // ─── createVersion (copy-on-write) ───────────────────────────────────────

    @Nested
    @DisplayName("createVersion")
    class CreateVersion {

        @Test
        @DisplayName("creates new version with incremented minor and copies rules (B5.6)")
        void createsNewVersionWithCopiedRules() {
            var latest = buildRuleset("MyApp", "01.01", RulesetStatus.AVAILABLE);
            var existingRule = buildRule("MyApp", "01.01", "Rule-Obj-Flow", "TestFlow");

            when(rulesetRepository.findFirstByNameOrderByVersionDesc("MyApp"))
                    .thenReturn(Optional.of(latest));
            when(rulesetRepository.save(any(Ruleset.class))).thenAnswer(inv -> inv.getArgument(0));
            when(ruleRepository.findByRulesetNameAndRulesetVersion("MyApp", "01.01"))
                    .thenReturn(List.of(existingRule));
            when(ruleRepository.save(any(Rule.class))).thenAnswer(inv -> inv.getArgument(0));

            var result = rulesetService.createVersion("MyApp", "admin");

            assertThat(result.getVersion()).isEqualTo("01.02");
            assertThat(result.getStatus()).isEqualTo(RulesetStatus.OPEN);

            // Verify rule was copied
            var ruleCaptor = ArgumentCaptor.forClass(Rule.class);
            verify(ruleRepository).save(ruleCaptor.capture());
            var copiedRule = ruleCaptor.getValue();
            assertThat(copiedRule.getRulesetVersion()).isEqualTo("01.02");
            assertThat(copiedRule.getName()).isEqualTo("TestFlow");
            assertThat(copiedRule.getId()).isNotEqualTo(existingRule.getId());
        }

        @Test
        @DisplayName("throws when ruleset not found")
        void throwsWhenNotFound() {
            when(rulesetRepository.findFirstByNameOrderByVersionDesc("Unknown"))
                    .thenReturn(Optional.empty());

            assertThatThrownBy(() -> rulesetService.createVersion("Unknown", "admin"))
                    .isInstanceOf(RulesetNotFoundException.class);
        }
    }

    // ─── incrementRulesetVersion ─────────────────────────────────────────────

    @Nested
    @DisplayName("incrementRulesetVersion")
    class IncrementVersion {

        @Test void incrementsMinor() {
            assertThat(RulesetService.incrementRulesetVersion("01.01")).isEqualTo("01.02");
        }

        @Test void rollsOverMinor() {
            assertThat(RulesetService.incrementRulesetVersion("01.99")).isEqualTo("02.01");
        }

        @Test void handlesNull() {
            assertThat(RulesetService.incrementRulesetVersion(null)).isEqualTo("01.01");
        }

        @Test void handlesInvalidFormat() {
            assertThat(RulesetService.incrementRulesetVersion("abc")).isEqualTo("01.01");
        }
    }

    // ─── Helpers ─────────────────────────────────────────────────────────────

    private Ruleset buildRuleset(String name, String version, RulesetStatus status) {
        return Ruleset.builder()
                .id(UUID.randomUUID())
                .name(name)
                .version(version)
                .status(status)
                .createdBy("system")
                .createdAt(Instant.now())
                .updatedAt(Instant.now())
                .build();
    }

    private Rule buildRule(String rulesetName, String rulesetVersion, String ruleType, String name) {
        ObjectNode content = MAPPER.createObjectNode();
        content.put("test", "value");
        return Rule.builder()
                .id(UUID.randomUUID())
                .ruleType(ruleType)
                .name(name)
                .appliesTo("Work")
                .version("01.01.01")
                .status(RuleStatus.DRAFT)
                .content(content)
                .tenantId(UUID.randomUUID())
                .rulesetName(rulesetName)
                .rulesetVersion(rulesetVersion)
                .createdAt(Instant.now())
                .updatedAt(Instant.now())
                .build();
    }
}
