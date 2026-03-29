package vn.com.fecredit.bpm.devops.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import vn.com.fecredit.bpm.core.domain.Rule;
import vn.com.fecredit.bpm.core.domain.RuleStatus;
import vn.com.fecredit.bpm.core.repository.RuleRepository;
import vn.com.fecredit.bpm.devops.domain.*;
import vn.com.fecredit.bpm.devops.repository.ApplicationDefinitionRepository;

import java.io.ByteArrayInputStream;
import java.util.*;
import java.util.zip.ZipEntry;
import java.util.zip.ZipInputStream;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class RAPServiceImplTest {

    @Mock private RuleRepository ruleRepository;
    @Mock private ApplicationDefinitionRepository appRepository;

    private final ObjectMapper objectMapper = new ObjectMapper().registerModule(new JavaTimeModule());
    private RAPServiceImpl rapService;

    @BeforeEach
    void setUp() {
        rapService = new RAPServiceImpl(ruleRepository, appRepository, objectMapper);
    }

    // --- RAPDefinition validation tests ---

    @Test
    void rapDefinition_rejectsBlankProductName() {
        assertThrows(IllegalArgumentException.class, () ->
            new RAPDefinition("", "1.0", List.of("App1"), true, true, true, List.of()));
    }

    @Test
    void rapDefinition_rejectsEmptyApplications() {
        assertThrows(IllegalArgumentException.class, () ->
            new RAPDefinition("MyProduct", "1.0", List.of(), true, true, true, List.of()));
    }

    @Test
    void rapDefinition_rejectsNullApplications() {
        assertThrows(IllegalArgumentException.class, () ->
            new RAPDefinition("MyProduct", "1.0", null, true, true, true, List.of()));
    }

    // --- collectRules tests ---

    @Test
    void collectRules_returnsRulesFromApplicationRulesets() {
        var definition = new RAPDefinition("TestProd", "1.0",
            List.of("LoanApp"), true, true, true, List.of());

        var rulesetEntity = buildRulesetEntity("LoanRules", "01-01-01");
        var appEntity = buildAppEntity("LoanApp", List.of(rulesetEntity));
        when(appRepository.findByName("LoanApp")).thenReturn(Optional.of(appEntity));

        var rule1 = buildRule("Rule-Obj-Flow", "pyDefault", "Work-Loan", RuleStatus.AVAILABLE);
        when(ruleRepository.findByRulesetNameAndRulesetVersion("LoanRules", "01-01-01"))
            .thenReturn(List.of(rule1));

        List<Rule> result = rapService.collectRules(definition);
        assertEquals(1, result.size());
        assertEquals("pyDefault", result.get(0).getName());
    }

    @Test
    void collectRules_filtersOutOperatorsWhenExcluded() {
        var definition = new RAPDefinition("TestProd", "1.0",
            List.of("LoanApp"), true, false, true, List.of());

        var rulesetEntity = buildRulesetEntity("LoanRules", "01-01-01");
        var appEntity = buildAppEntity("LoanApp", List.of(rulesetEntity));
        when(appRepository.findByName("LoanApp")).thenReturn(Optional.of(appEntity));

        var operatorRule = buildRule("Rule-Obj-Operator", "admin", "System", RuleStatus.AVAILABLE);
        var flowRule = buildRule("Rule-Obj-Flow", "pyDefault", "Work-Loan", RuleStatus.AVAILABLE);
        when(ruleRepository.findByRulesetNameAndRulesetVersion("LoanRules", "01-01-01"))
            .thenReturn(List.of(operatorRule, flowRule));

        List<Rule> result = rapService.collectRules(definition);
        assertEquals(1, result.size());
        assertEquals("Rule-Obj-Flow", result.get(0).getRuleType());
    }

    @Test
    void collectRules_filtersOutAccessGroupsWhenExcluded() {
        var definition = new RAPDefinition("TestProd", "1.0",
            List.of("LoanApp"), true, true, false, List.of());

        var rulesetEntity = buildRulesetEntity("LoanRules", "01-01-01");
        var appEntity = buildAppEntity("LoanApp", List.of(rulesetEntity));
        when(appRepository.findByName("LoanApp")).thenReturn(Optional.of(appEntity));

        var agRule = buildRule("Rule-Access-Group", "LoanWorkers", "System", RuleStatus.AVAILABLE);
        var flowRule = buildRule("Rule-Obj-Flow", "pyDefault", "Work-Loan", RuleStatus.AVAILABLE);
        when(ruleRepository.findByRulesetNameAndRulesetVersion("LoanRules", "01-01-01"))
            .thenReturn(List.of(agRule, flowRule));

        List<Rule> result = rapService.collectRules(definition);
        assertEquals(1, result.size());
        assertEquals("Rule-Obj-Flow", result.get(0).getRuleType());
    }

    @Test
    void collectRules_returnsEmptyForUnknownApp() {
        var definition = new RAPDefinition("TestProd", "1.0",
            List.of("NonExistent"), true, true, true, List.of());
        when(appRepository.findByName("NonExistent")).thenReturn(Optional.empty());

        List<Rule> result = rapService.collectRules(definition);
        assertTrue(result.isEmpty());
    }

    // --- validateDependencies tests ---

    @Test
    void validateDependencies_validWhenNoDependencies() {
        var rule = buildRule("Rule-HTML-Section", "MySection", "Work-Loan", RuleStatus.AVAILABLE);
        var result = rapService.validateDependencies(List.of(rule));
        assertTrue(result.valid());
        assertTrue(result.missingDependencies().isEmpty());
    }

    @Test
    void validateDependencies_validWhenAllDepsInPackage() {
        var flowRule = buildRule("Rule-Obj-Flow", "MainFlow", "Work-Loan", RuleStatus.AVAILABLE);
        var whenRule = buildRule("Rule-Obj-When", "IsEligible", "Work-Loan", RuleStatus.AVAILABLE);
        // Flow references when rule but both are in the package
        var result = rapService.validateDependencies(List.of(flowRule, whenRule));
        assertTrue(result.valid());
    }

    // --- checkGuardrails tests ---

    @Test
    void checkGuardrails_passesForCleanRules() {
        var rule = buildRule("Rule-Obj-Flow", "MainFlow", "Work-Loan", RuleStatus.AVAILABLE);
        GuardrailResult result = rapService.checkGuardrails(List.of(rule));
        assertTrue(result.passed());
        assertTrue(result.overallScore() >= 50);
    }

    @Test
    void checkGuardrails_detectsNamingViolation() {
        var rule = buildRule("Rule-Obj-Flow", "bad name with spaces", "Work-Loan", RuleStatus.AVAILABLE);
        GuardrailResult result = rapService.checkGuardrails(List.of(rule));
        assertTrue(result.violations().stream()
            .anyMatch(v -> "NAMING".equals(v.category())));
    }

    @Test
    void checkGuardrails_detectsSecurityViolation() {
        ObjectNode content = objectMapper.createObjectNode();
        content.put("apikey", "sk-12345");
        var rule = buildRule("Rule-Connect-REST", "ExternalAPI", "Work-Loan", RuleStatus.AVAILABLE);
        rule.setContent(content);

        GuardrailResult result = rapService.checkGuardrails(List.of(rule));
        assertTrue(result.violations().stream()
            .anyMatch(v -> "SECURITY".equals(v.category()) && "ERROR".equals(v.severity())));
    }

    @Test
    void checkGuardrails_detectsDraftStatus() {
        var rule = buildRule("Rule-Obj-Flow", "DraftFlow", "Work-Loan", RuleStatus.DRAFT);
        GuardrailResult result = rapService.checkGuardrails(List.of(rule));
        assertTrue(result.violations().stream()
            .anyMatch(v -> "BEST_PRACTICE".equals(v.category())
                && v.message().contains("DRAFT")));
    }

    @Test
    void checkGuardrails_scoreDecreasesWithViolations() {
        // Multiple security violations should lower the score
        List<Rule> rules = new ArrayList<>();
        for (int i = 0; i < 5; i++) {
            ObjectNode content = objectMapper.createObjectNode();
            content.put("password", "secret" + i);
            var rule = buildRule("Rule-Connect-REST", "API" + i, "Work-Loan", RuleStatus.AVAILABLE);
            rule.setContent(content);
            rules.add(rule);
        }
        GuardrailResult result = rapService.checkGuardrails(rules);
        assertTrue(result.overallScore() < 100);
        assertFalse(result.passed()); // errors present
    }

    // --- buildManifest tests ---

    @Test
    void buildManifest_containsCorrectMetadata() {
        var definition = new RAPDefinition("LoanProduct", "2.0",
            List.of("LoanApp"), true, true, true, List.of());
        var rules = List.of(
            buildRule("Rule-Obj-Flow", "MainFlow", "Work-Loan", RuleStatus.AVAILABLE),
            buildRule("Rule-HTML-Section", "DetailSection", "Work-Loan", RuleStatus.AVAILABLE)
        );
        var guardrail = new GuardrailResult(95, true, List.of());
        var deps = new DependencyValidationResult(true, List.of());

        RAPManifest manifest = rapService.buildManifest(definition, rules, guardrail, deps, "admin");

        assertEquals("LoanProduct", manifest.productName());
        assertEquals("2.0", manifest.productVersion());
        assertEquals(2, manifest.totalRules());
        assertEquals(List.of("LoanApp"), manifest.applications());
        assertTrue(manifest.ruleTypes().contains("Rule-Obj-Flow"));
        assertTrue(manifest.ruleTypes().contains("Rule-HTML-Section"));
        assertEquals("admin", manifest.createdBy());
        assertNotNull(manifest.createdAt());
    }

    // --- exportRAP integration test ---

    @Test
    void exportRAP_producesValidZipWithManifest() throws Exception {
        var definition = new RAPDefinition("TestProd", "1.0",
            List.of("LoanApp"), true, true, true, List.of());

        var rulesetEntity = buildRulesetEntity("LoanRules", "01-01-01");
        var appEntity = buildAppEntity("LoanApp", List.of(rulesetEntity));
        when(appRepository.findByName("LoanApp")).thenReturn(Optional.of(appEntity));

        var rule = buildRule("Rule-Obj-Flow", "MainFlow", "Work-Loan", RuleStatus.AVAILABLE);
        when(ruleRepository.findByRulesetNameAndRulesetVersion("LoanRules", "01-01-01"))
            .thenReturn(List.of(rule));

        byte[] zip = rapService.exportRAP(definition, "admin");
        assertNotNull(zip);
        assertTrue(zip.length > 0);

        // Verify ZIP structure
        Set<String> entries = new HashSet<>();
        try (var zis = new ZipInputStream(new ByteArrayInputStream(zip))) {
            ZipEntry entry;
            while ((entry = zis.getNextEntry()) != null) {
                entries.add(entry.getName());
            }
        }
        assertTrue(entries.contains("manifest.json"));
        assertTrue(entries.stream().anyMatch(e -> e.startsWith("Rule-Obj-Flow/")));
    }

    @Test
    void exportRAP_throwsWhenNoRulesFound() {
        var definition = new RAPDefinition("EmptyProd", "1.0",
            List.of("NoApp"), true, true, true, List.of());
        when(appRepository.findByName("NoApp")).thenReturn(Optional.empty());

        assertThrows(IllegalStateException.class, () ->
            rapService.exportRAP(definition, "admin"));
    }

    // --- GuardrailResult record tests ---

    @Test
    void guardrailResult_errorAndWarningCounts() {
        var violations = List.of(
            new GuardrailViolation("SECURITY", "ERROR", "Rule-Connect-REST", "API1", "hardcoded cred"),
            new GuardrailViolation("NAMING", "WARNING", "Rule-Obj-Flow", "badName", "naming issue"),
            new GuardrailViolation("SECURITY", "ERROR", "Rule-Connect-REST", "API2", "hardcoded cred")
        );
        var result = new GuardrailResult(70, false, violations);
        assertEquals(2, result.errorCount());
        assertEquals(1, result.warningCount());
    }

    // --- Helpers ---

    private Rule buildRule(String ruleType, String name, String appliesTo, RuleStatus status) {
        return Rule.builder()
            .id(UUID.randomUUID())
            .ruleType(ruleType)
            .name(name)
            .appliesTo(appliesTo)
            .version("01.01.01")
            .status(status)
            .content(objectMapper.createObjectNode())
            .tenantId(UUID.randomUUID())
            .rulesetName("TestRuleset")
            .rulesetVersion("01-01-01")
            .createdBy("test")
            .build();
    }

    private ApplicationDefinitionEntity buildAppEntity(String name, List<RulesetEntity> rulesets) {
        return ApplicationDefinitionEntity.builder()
            .id(1L)
            .name(name)
            .version("1.0")
            .rulesets(rulesets)
            .build();
    }

    private RulesetEntity buildRulesetEntity(String name, String version) {
        var versionEntity = RulesetVersionEntity.builder()
            .id(1L)
            .version(version)
            .status("AVAILABLE")
            .build();
        return RulesetEntity.builder()
            .id(1L)
            .name(name)
            .versions(List.of(versionEntity))
            .build();
    }
}
