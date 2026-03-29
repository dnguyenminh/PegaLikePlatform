package vn.com.fecredit.bpm.core.service;

import com.fasterxml.jackson.databind.JsonNode;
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
import org.mockito.Spy;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import vn.com.fecredit.bpm.core.domain.Rule;
import vn.com.fecredit.bpm.core.domain.RuleStatus;
import vn.com.fecredit.bpm.core.exception.RuleNotFoundException;
import vn.com.fecredit.bpm.core.exception.RuleValidationException;
import vn.com.fecredit.bpm.core.repository.RuleRepository;

import java.time.Instant;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class RuleManagementServiceTest {

    @Mock
    private RuleRepository ruleRepository;

    @Spy
    private RuleContentValidator contentValidator = new RuleContentValidator();

    @InjectMocks
    private RuleManagementService service;

    private final ObjectMapper mapper = new ObjectMapper();
    private UUID tenantId;

    @BeforeEach
    void setUp() {
        tenantId = UUID.randomUUID();
    }

    // ─── createRule ──────────────────────────────────────────────────────────

    @Nested
    @DisplayName("createRule")
    class CreateRule {

        @Test
        @DisplayName("should create rule with DRAFT status and initial version")
        void createsRuleWithDraftAndInitialVersion() {
            JsonNode content = flowContent();
            when(ruleRepository.save(any(Rule.class))).thenAnswer(inv -> inv.getArgument(0));

            Rule result = service.createRule("Rule-Obj-Flow", "myFlow", "Work-Loan",
                    content, tenantId, "admin");

            assertThat(result.getId()).isNotNull();
            assertThat(result.getStatus()).isEqualTo(RuleStatus.DRAFT);
            assertThat(result.getVersion()).isEqualTo("01.01.01");
            assertThat(result.getRuleType()).isEqualTo("Rule-Obj-Flow");
            assertThat(result.getName()).isEqualTo("myFlow");
            assertThat(result.getAppliesTo()).isEqualTo("Work-Loan");
            assertThat(result.getCreatedBy()).isEqualTo("admin");
            assertThat(result.getCreatedAt()).isNotNull();
            assertThat(result.getUpdatedAt()).isNotNull();
        }

        @Test
        @DisplayName("should reject invalid content for known rule type")
        void rejectsInvalidContent() {
            JsonNode emptyContent = mapper.createObjectNode(); // missing required fields

            assertThatThrownBy(() ->
                    service.createRule("Rule-Obj-Flow", "myFlow", "Work-Loan",
                            emptyContent, tenantId, "admin"))
                    .isInstanceOf(RuleValidationException.class)
                    .hasMessageContaining("shapes")
                    .hasMessageContaining("connectors");

            verify(ruleRepository, never()).save(any());
        }

        @Test
        @DisplayName("should accept any content for unknown rule type")
        void acceptsUnknownRuleType() {
            JsonNode content = mapper.createObjectNode().put("foo", "bar");
            when(ruleRepository.save(any(Rule.class))).thenAnswer(inv -> inv.getArgument(0));

            Rule result = service.createRule("Rule-Custom-Unknown", "test", "Work-Loan",
                    content, tenantId, "admin");

            assertThat(result).isNotNull();
            assertThat(result.getContent().get("foo").asText()).isEqualTo("bar");
        }

        @Test
        @DisplayName("should reject null content")
        void rejectsNullContent() {
            assertThatThrownBy(() ->
                    service.createRule("Rule-Obj-Flow", "myFlow", "Work-Loan",
                            null, tenantId, "admin"))
                    .isInstanceOf(RuleValidationException.class)
                    .hasMessageContaining("null");
        }
    }

    // ─── updateRule (version immutability) ───────────────────────────────────

    @Nested
    @DisplayName("updateRule — version immutability")
    class UpdateRule {

        @Test
        @DisplayName("should create new version instead of overwriting")
        void createsNewVersion() {
            UUID existingId = UUID.randomUUID();
            Rule existing = Rule.builder()
                    .id(existingId)
                    .ruleType("Rule-Obj-Flow")
                    .name("myFlow")
                    .appliesTo("Work-Loan")
                    .version("01.01.01")
                    .status(RuleStatus.AVAILABLE)
                    .content(flowContent())
                    .tenantId(tenantId)
                    .rulesetName("MyApp")
                    .createdAt(Instant.now().minusSeconds(3600))
                    .build();

            when(ruleRepository.findById(existingId)).thenReturn(Optional.of(existing));
            when(ruleRepository.save(any(Rule.class))).thenAnswer(inv -> inv.getArgument(0));

            JsonNode newContent = flowContent();
            Rule newVersion = service.updateRule(existingId, newContent, "developer");

            // New version has different ID
            assertThat(newVersion.getId()).isNotEqualTo(existingId);
            // Version incremented
            assertThat(newVersion.getVersion()).isEqualTo("01.01.02");
            // New version is DRAFT
            assertThat(newVersion.getStatus()).isEqualTo(RuleStatus.DRAFT);
            // Preserves metadata
            assertThat(newVersion.getRuleType()).isEqualTo("Rule-Obj-Flow");
            assertThat(newVersion.getName()).isEqualTo("myFlow");
            assertThat(newVersion.getAppliesTo()).isEqualTo("Work-Loan");
            assertThat(newVersion.getRulesetName()).isEqualTo("MyApp");
            // Original rule NOT modified (save called only once for new rule)
            ArgumentCaptor<Rule> captor = ArgumentCaptor.forClass(Rule.class);
            verify(ruleRepository).save(captor.capture());
            assertThat(captor.getValue().getId()).isNotEqualTo(existingId);
        }

        @Test
        @DisplayName("should throw when rule not found")
        void throwsWhenNotFound() {
            UUID missingId = UUID.randomUUID();
            when(ruleRepository.findById(missingId)).thenReturn(Optional.empty());

            assertThatThrownBy(() -> service.updateRule(missingId, flowContent(), "admin"))
                    .isInstanceOf(RuleNotFoundException.class);
        }

        @Test
        @DisplayName("should validate new content before creating version")
        void validatesNewContent() {
            UUID existingId = UUID.randomUUID();
            Rule existing = Rule.builder()
                    .id(existingId)
                    .ruleType("Rule-Obj-Flow")
                    .name("myFlow")
                    .appliesTo("Work-Loan")
                    .version("01.01.01")
                    .content(flowContent())
                    .build();

            when(ruleRepository.findById(existingId)).thenReturn(Optional.of(existing));

            JsonNode invalidContent = mapper.createObjectNode(); // missing required fields

            assertThatThrownBy(() -> service.updateRule(existingId, invalidContent, "admin"))
                    .isInstanceOf(RuleValidationException.class);
            verify(ruleRepository, never()).save(any());
        }
    }

    // ─── getRule ─────────────────────────────────────────────────────────────

    @Nested
    @DisplayName("getRule")
    class GetRule {

        @Test
        @DisplayName("should return rule by ID")
        void returnsRuleById() {
            UUID id = UUID.randomUUID();
            Rule rule = Rule.builder().id(id).name("test").build();
            when(ruleRepository.findById(id)).thenReturn(Optional.of(rule));

            Rule result = service.getRule(id);
            assertThat(result.getId()).isEqualTo(id);
        }

        @Test
        @DisplayName("should throw when not found")
        void throwsWhenNotFound() {
            UUID id = UUID.randomUUID();
            when(ruleRepository.findById(id)).thenReturn(Optional.empty());

            assertThatThrownBy(() -> service.getRule(id))
                    .isInstanceOf(RuleNotFoundException.class);
        }
    }

    // ─── searchRules ─────────────────────────────────────────────────────────

    @Nested
    @DisplayName("searchRules")
    class SearchRules {

        private final Pageable pageable = PageRequest.of(0, 20);

        @Test
        @DisplayName("should search by ruleType and appliesTo")
        void searchByRuleTypeAndAppliesTo() {
            Page<Rule> page = new PageImpl<>(List.of());
            when(ruleRepository.findByRuleTypeAndAppliesTo("Rule-Obj-Flow", "Work-Loan", pageable))
                    .thenReturn(page);

            service.searchRules("Rule-Obj-Flow", "Work-Loan", null, pageable);
            verify(ruleRepository).findByRuleTypeAndAppliesTo("Rule-Obj-Flow", "Work-Loan", pageable);
        }

        @Test
        @DisplayName("should search by ruleType only")
        void searchByRuleType() {
            Page<Rule> page = new PageImpl<>(List.of());
            when(ruleRepository.findByRuleType("Rule-Obj-Flow", pageable)).thenReturn(page);

            service.searchRules("Rule-Obj-Flow", null, null, pageable);
            verify(ruleRepository).findByRuleType("Rule-Obj-Flow", pageable);
        }

        @Test
        @DisplayName("should search by appliesTo only")
        void searchByAppliesTo() {
            Page<Rule> page = new PageImpl<>(List.of());
            when(ruleRepository.findByAppliesTo("Work-Loan", pageable)).thenReturn(page);

            service.searchRules(null, "Work-Loan", null, pageable);
            verify(ruleRepository).findByAppliesTo("Work-Loan", pageable);
        }

        @Test
        @DisplayName("should search by status only")
        void searchByStatus() {
            Page<Rule> page = new PageImpl<>(List.of());
            when(ruleRepository.findByStatus(RuleStatus.AVAILABLE, pageable)).thenReturn(page);

            service.searchRules(null, null, RuleStatus.AVAILABLE, pageable);
            verify(ruleRepository).findByStatus(RuleStatus.AVAILABLE, pageable);
        }

        @Test
        @DisplayName("should return all when no filters")
        void searchAll() {
            Page<Rule> page = new PageImpl<>(List.of());
            when(ruleRepository.findAll(pageable)).thenReturn(page);

            service.searchRules(null, null, null, pageable);
            verify(ruleRepository).findAll(pageable);
        }
    }

    // ─── deleteRule (soft delete) ────────────────────────────────────────────

    @Nested
    @DisplayName("deleteRule — soft delete")
    class DeleteRule {

        @Test
        @DisplayName("should set status to WITHDRAWN")
        void setsStatusToWithdrawn() {
            UUID id = UUID.randomUUID();
            Rule rule = Rule.builder().id(id).status(RuleStatus.AVAILABLE).build();
            when(ruleRepository.findById(id)).thenReturn(Optional.of(rule));
            when(ruleRepository.save(any(Rule.class))).thenAnswer(inv -> inv.getArgument(0));

            Rule result = service.deleteRule(id);
            assertThat(result.getStatus()).isEqualTo(RuleStatus.WITHDRAWN);
            assertThat(result.getUpdatedAt()).isNotNull();
        }

        @Test
        @DisplayName("should throw when rule not found")
        void throwsWhenNotFound() {
            UUID id = UUID.randomUUID();
            when(ruleRepository.findById(id)).thenReturn(Optional.empty());

            assertThatThrownBy(() -> service.deleteRule(id))
                    .isInstanceOf(RuleNotFoundException.class);
        }
    }

    // ─── incrementVersion ────────────────────────────────────────────────────

    @Nested
    @DisplayName("incrementVersion")
    class IncrementVersion {

        @Test
        void incrementsPatch() {
            assertThat(RuleManagementService.incrementVersion("01.01.01")).isEqualTo("01.01.02");
            assertThat(RuleManagementService.incrementVersion("01.01.50")).isEqualTo("01.01.51");
        }

        @Test
        void rollsOverPatchToMinor() {
            assertThat(RuleManagementService.incrementVersion("01.01.99")).isEqualTo("01.02.01");
        }

        @Test
        void rollsOverMinorToMajor() {
            assertThat(RuleManagementService.incrementVersion("01.99.99")).isEqualTo("02.01.01");
        }

        @Test
        void handlesNullAndBlank() {
            assertThat(RuleManagementService.incrementVersion(null)).isEqualTo("01.01.01");
            assertThat(RuleManagementService.incrementVersion("")).isEqualTo("01.01.01");
        }
    }

    // ─── Helpers ─────────────────────────────────────────────────────────────

    private JsonNode flowContent() {
        ObjectNode node = mapper.createObjectNode();
        node.putArray("shapes").addObject().put("type", "Start");
        node.putArray("connectors").addObject().put("from", "start").put("to", "end");
        return node;
    }
}
