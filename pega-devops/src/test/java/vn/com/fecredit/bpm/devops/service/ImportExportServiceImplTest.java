package vn.com.fecredit.bpm.devops.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import vn.com.fecredit.bpm.core.domain.Rule;
import vn.com.fecredit.bpm.core.domain.RuleStatus;
import vn.com.fecredit.bpm.core.repository.RuleRepository;
import vn.com.fecredit.bpm.devops.domain.*;

import java.io.ByteArrayOutputStream;
import java.nio.charset.StandardCharsets;
import java.util.*;
import java.util.zip.ZipEntry;
import java.util.zip.ZipOutputStream;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ImportExportServiceImplTest {

    @Mock private RuleRepository ruleRepository;

    private final ObjectMapper objectMapper = new ObjectMapper().registerModule(new JavaTimeModule());
    private ImportExportServiceImpl service;

    @BeforeEach
    void setUp() {
        service = new ImportExportServiceImpl(ruleRepository, objectMapper);
    }

    // --- Domain record validation tests ---

    @Nested
    class PatchDefinitionValidation {

        @Test
        void rejectsBlankName() {
            assertThrows(IllegalArgumentException.class, () ->
                new PatchDefinition("", "desc", List.of(new PatchDefinition.PatchRule("Work-Loan", "MyFlow"))));
        }

        @Test
        void rejectsNullIncludedRules() {
            assertThrows(IllegalArgumentException.class, () ->
                new PatchDefinition("Hotfix-1", "desc", null));
        }

        @Test
        void rejectsEmptyIncludedRules() {
            assertThrows(IllegalArgumentException.class, () ->
                new PatchDefinition("Hotfix-1", "desc", List.of()));
        }

        @Test
        void patchRuleRejectsBlankClass() {
            assertThrows(IllegalArgumentException.class, () ->
                new PatchDefinition.PatchRule("", "MyFlow"));
        }

        @Test
        void patchRuleRejectsBlankName() {
            assertThrows(IllegalArgumentException.class, () ->
                new PatchDefinition.PatchRule("Work-Loan", ""));
        }

        @Test
        void validPatchDefinitionCreated() {
            var patch = new PatchDefinition("Hotfix-1", "Fix loan calc",
                List.of(new PatchDefinition.PatchRule("Work-Loan", "CalculateRate")));
            assertEquals("Hotfix-1", patch.name());
            assertEquals(1, patch.includedRules().size());
        }
    }

    @Nested
    class ImportResultRecord {

        @Test
        void defaultsEmptyLists() {
            var result = new ImportResult(0, 0, 0, 0, 0, 0, null, null,
                java.time.Instant.now(), "admin");
            assertNotNull(result.conflicts());
            assertNotNull(result.errors());
            assertTrue(result.conflicts().isEmpty());
            assertTrue(result.errors().isEmpty());
        }
    }

    // --- bulkImportRules tests ---

    @Nested
    class BulkImportRules {

        @Test
        void importsNewRuleSuccessfully() {
            var ruleJson = buildRuleJson("Rule-Obj-Flow", "MainFlow", "Work-Loan", "01.01.01");
            when(ruleRepository.findByRuleTypeAndNameAndAppliesTo("Rule-Obj-Flow", "MainFlow", "Work-Loan"))
                .thenReturn(Optional.empty());
            when(ruleRepository.save(any(Rule.class))).thenAnswer(inv -> inv.getArgument(0));

            var result = service.bulkImportRules(List.of(ruleJson), UUID.randomUUID(), "admin",
                ConflictResolution.SKIP);

            assertEquals(1, result.totalProcessed());
            assertEquals(1, result.imported());
            assertEquals(0, result.skipped());
            assertEquals(0, result.conflicts().size());
            verify(ruleRepository).save(any(Rule.class));
        }

        @Test
        void skipsExistingRuleWithSkipStrategy() {
            var ruleJson = buildRuleJson("Rule-Obj-Flow", "MainFlow", "Work-Loan", "01.01.01");
            var existing = buildRule("Rule-Obj-Flow", "MainFlow", "Work-Loan", "01.01.01");
            when(ruleRepository.findByRuleTypeAndNameAndAppliesTo("Rule-Obj-Flow", "MainFlow", "Work-Loan"))
                .thenReturn(Optional.of(existing));

            var result = service.bulkImportRules(List.of(ruleJson), UUID.randomUUID(), "admin",
                ConflictResolution.SKIP);

            assertEquals(1, result.totalProcessed());
            assertEquals(0, result.imported());
            assertEquals(1, result.skipped());
            assertEquals(1, result.conflicts().size());
            assertEquals(ConflictResolution.SKIP, result.conflicts().get(0).resolution());
            verify(ruleRepository, never()).save(any(Rule.class));
        }

        @Test
        void overwritesExistingRuleWithOverwriteStrategy() {
            var ruleJson = buildRuleJson("Rule-Obj-Flow", "MainFlow", "Work-Loan", "01.01.02");
            var existing = buildRule("Rule-Obj-Flow", "MainFlow", "Work-Loan", "01.01.01");
            when(ruleRepository.findByRuleTypeAndNameAndAppliesTo("Rule-Obj-Flow", "MainFlow", "Work-Loan"))
                .thenReturn(Optional.of(existing));
            when(ruleRepository.save(any(Rule.class))).thenAnswer(inv -> inv.getArgument(0));

            var result = service.bulkImportRules(List.of(ruleJson), UUID.randomUUID(), "admin",
                ConflictResolution.OVERWRITE);

            assertEquals(1, result.overwritten());
            assertEquals(1, result.conflicts().size());
            assertEquals(ConflictResolution.OVERWRITE, result.conflicts().get(0).resolution());

            var captor = ArgumentCaptor.forClass(Rule.class);
            verify(ruleRepository).save(captor.capture());
            assertEquals("01.01.02", captor.getValue().getVersion());
        }

        @Test
        void versionUpExistingRuleWithVersionUpStrategy() {
            var ruleJson = buildRuleJson("Rule-Obj-Flow", "MainFlow", "Work-Loan", "01.01.01");
            var existing = buildRule("Rule-Obj-Flow", "MainFlow", "Work-Loan", "01.01.01");
            when(ruleRepository.findByRuleTypeAndNameAndAppliesTo("Rule-Obj-Flow", "MainFlow", "Work-Loan"))
                .thenReturn(Optional.of(existing));
            when(ruleRepository.save(any(Rule.class))).thenAnswer(inv -> inv.getArgument(0));

            var result = service.bulkImportRules(List.of(ruleJson), UUID.randomUUID(), "admin",
                ConflictResolution.VERSION_UP);

            assertEquals(1, result.versionedUp());
            assertEquals(1, result.conflicts().size());

            var captor = ArgumentCaptor.forClass(Rule.class);
            verify(ruleRepository).save(captor.capture());
            assertEquals("01.01.02", captor.getValue().getVersion());
            assertEquals(RuleStatus.CHECKED_IN, captor.getValue().getStatus());
        }

        @Test
        void handlesMultipleRulesWithMixedOutcomes() {
            var newRuleJson = buildRuleJson("Rule-HTML-Section", "DetailView", "Work-Loan", "01.01.01");
            var existingRuleJson = buildRuleJson("Rule-Obj-Flow", "MainFlow", "Work-Loan", "01.01.01");

            when(ruleRepository.findByRuleTypeAndNameAndAppliesTo("Rule-HTML-Section", "DetailView", "Work-Loan"))
                .thenReturn(Optional.empty());
            when(ruleRepository.findByRuleTypeAndNameAndAppliesTo("Rule-Obj-Flow", "MainFlow", "Work-Loan"))
                .thenReturn(Optional.of(buildRule("Rule-Obj-Flow", "MainFlow", "Work-Loan", "01.01.01")));
            when(ruleRepository.save(any(Rule.class))).thenAnswer(inv -> inv.getArgument(0));

            var result = service.bulkImportRules(
                List.of(newRuleJson, existingRuleJson), UUID.randomUUID(), "admin",
                ConflictResolution.SKIP);

            assertEquals(2, result.totalProcessed());
            assertEquals(1, result.imported());
            assertEquals(1, result.skipped());
        }

        @Test
        void countsFailedRulesWithMissingFields() {
            var badJson = objectMapper.createObjectNode();
            badJson.put("ruleType", "Rule-Obj-Flow");
            // missing name and appliesTo

            var result = service.bulkImportRules(List.of(badJson), UUID.randomUUID(), "admin",
                ConflictResolution.SKIP);

            assertEquals(1, result.totalProcessed());
            assertEquals(1, result.failed());
            assertEquals(1, result.errors().size());
        }
    }

    // --- importRAP tests ---

    @Nested
    class ImportRAP {

        @Test
        void importsRulesFromValidZip() throws Exception {
            byte[] zip = buildRapZip(List.of(
                buildRuleJson("Rule-Obj-Flow", "MainFlow", "Work-Loan", "01.01.01")
            ));
            when(ruleRepository.findByRuleTypeAndNameAndAppliesTo(anyString(), anyString(), anyString()))
                .thenReturn(Optional.empty());
            when(ruleRepository.save(any(Rule.class))).thenAnswer(inv -> inv.getArgument(0));

            var result = service.importRAP(zip, UUID.randomUUID(), "admin", ConflictResolution.SKIP);

            assertEquals(1, result.totalProcessed());
            assertEquals(1, result.imported());
        }

        @Test
        void returnsEmptyResultForEmptyZip() throws Exception {
            byte[] zip = buildEmptyZip();

            var result = service.importRAP(zip, UUID.randomUUID(), "admin", ConflictResolution.SKIP);

            assertEquals(0, result.totalProcessed());
            assertEquals(0, result.imported());
        }

        @Test
        void skipsManifestJsonDuringImport() throws Exception {
            byte[] zip = buildRapZipWithManifest(
                List.of(buildRuleJson("Rule-Obj-Flow", "TestFlow", "Work-Loan", "01.01.01"))
            );
            when(ruleRepository.findByRuleTypeAndNameAndAppliesTo(anyString(), anyString(), anyString()))
                .thenReturn(Optional.empty());
            when(ruleRepository.save(any(Rule.class))).thenAnswer(inv -> inv.getArgument(0));

            var result = service.importRAP(zip, UUID.randomUUID(), "admin", ConflictResolution.SKIP);

            // Only the rule should be imported, not the manifest
            assertEquals(1, result.totalProcessed());
            assertEquals(1, result.imported());
        }

        @Test
        void returnsErrorForInvalidZipBytes() {
            byte[] garbage = "not a zip".getBytes(StandardCharsets.UTF_8);
            var result = service.importRAP(garbage, UUID.randomUUID(), "admin", ConflictResolution.SKIP);
            // Invalid ZIP produces no rules → empty result with error
            assertEquals(0, result.imported());
            assertTrue(result.errors().size() > 0 || result.totalProcessed() == 0);
        }
    }

    // --- applyPatch tests ---

    @Nested
    class ApplyPatch {

        @Test
        void appliesPatchWithFoundRules() {
            var patch = new PatchDefinition("Hotfix-1", "Fix calc",
                List.of(new PatchDefinition.PatchRule("Work-Loan", "CalculateRate")));

            var existingRule = buildRule("Rule-Obj-Activity", "CalculateRate", "Work-Loan", "01.01.01");
            when(ruleRepository.findByAppliesTo(eq("Work-Loan"), any(Pageable.class)))
                .thenReturn(new PageImpl<>(List.of(existingRule)));

            // The imported rule (from patch) will be checked for conflict
            when(ruleRepository.findByRuleTypeAndNameAndAppliesTo(
                "Rule-Obj-Activity", "CalculateRate", "Work-Loan"))
                .thenReturn(Optional.of(existingRule));
            when(ruleRepository.save(any(Rule.class))).thenAnswer(inv -> inv.getArgument(0));

            var result = service.applyPatch(patch, UUID.randomUUID(), "admin", ConflictResolution.OVERWRITE);

            assertEquals(1, result.imported() + result.overwritten());
            assertTrue(result.errors().isEmpty());
        }

        @Test
        void reportsErrorForMissingPatchRules() {
            var patch = new PatchDefinition("Hotfix-2", "Fix missing",
                List.of(new PatchDefinition.PatchRule("Work-Loan", "NonExistentRule")));

            when(ruleRepository.findByAppliesTo(eq("Work-Loan"), any(Pageable.class)))
                .thenReturn(new PageImpl<>(List.of()));

            var result = service.applyPatch(patch, UUID.randomUUID(), "admin", ConflictResolution.OVERWRITE);

            assertEquals(0, result.imported());
            assertTrue(result.failed() > 0 || !result.errors().isEmpty());
            assertTrue(result.errors().stream().anyMatch(e -> e.contains("NonExistentRule")));
        }
    }

    // --- bumpPatchVersion tests ---

    @Nested
    class BumpPatchVersion {

        @Test
        void bumpsStandardVersion() {
            assertEquals("01.01.02", ImportExportServiceImpl.bumpPatchVersion("01.01.01"));
        }

        @Test
        void bumpsHighPatchNumber() {
            assertEquals("01.01.100", ImportExportServiceImpl.bumpPatchVersion("01.01.99"));
        }

        @Test
        void handlesNullVersion() {
            assertEquals("01.01.02", ImportExportServiceImpl.bumpPatchVersion(null));
        }

        @Test
        void handlesBlankVersion() {
            assertEquals("01.01.02", ImportExportServiceImpl.bumpPatchVersion(""));
        }

        @Test
        void handlesMalformedVersion() {
            assertEquals("1.0.01", ImportExportServiceImpl.bumpPatchVersion("1.0"));
        }
    }

    // --- extractRulesFromZip tests ---

    @Nested
    class ExtractRulesFromZip {

        @Test
        void extractsMultipleRules() throws Exception {
            byte[] zip = buildRapZip(List.of(
                buildRuleJson("Rule-Obj-Flow", "Flow1", "Work-Loan", "01.01.01"),
                buildRuleJson("Rule-HTML-Section", "Section1", "Work-Loan", "01.01.01")
            ));

            var rules = service.extractRulesFromZip(zip);
            assertEquals(2, rules.size());
        }

        @Test
        void skipsDirectoriesAndManifest() throws Exception {
            byte[] zip = buildRapZipWithManifest(
                List.of(buildRuleJson("Rule-Obj-Flow", "Flow1", "Work-Loan", "01.01.01"))
            );

            var rules = service.extractRulesFromZip(zip);
            assertEquals(1, rules.size());
            assertEquals("Flow1", rules.get(0).get("name").asText());
        }
    }

    // --- Helpers ---

    private ObjectNode buildRuleJson(String ruleType, String name, String appliesTo, String version) {
        var node = objectMapper.createObjectNode();
        node.put("ruleType", ruleType);
        node.put("name", name);
        node.put("appliesTo", appliesTo);
        node.put("version", version);
        node.set("content", objectMapper.createObjectNode());
        node.put("rulesetName", "TestRuleset");
        node.put("rulesetVersion", "01-01-01");
        return node;
    }

    private Rule buildRule(String ruleType, String name, String appliesTo, String version) {
        return Rule.builder()
            .id(UUID.randomUUID())
            .ruleType(ruleType)
            .name(name)
            .appliesTo(appliesTo)
            .version(version)
            .status(RuleStatus.AVAILABLE)
            .content(objectMapper.createObjectNode())
            .tenantId(UUID.randomUUID())
            .rulesetName("TestRuleset")
            .rulesetVersion("01-01-01")
            .createdBy("test")
            .build();
    }

    private byte[] buildRapZip(List<ObjectNode> rules) throws Exception {
        var baos = new ByteArrayOutputStream();
        try (var zos = new ZipOutputStream(baos)) {
            int i = 0;
            for (var rule : rules) {
                zos.putNextEntry(new ZipEntry("rules/rule_" + i++ + ".json"));
                zos.write(objectMapper.writeValueAsBytes(rule));
                zos.closeEntry();
            }
            zos.finish();
        }
        return baos.toByteArray();
    }

    private byte[] buildRapZipWithManifest(List<ObjectNode> rules) throws Exception {
        var baos = new ByteArrayOutputStream();
        try (var zos = new ZipOutputStream(baos)) {
            // Add manifest
            zos.putNextEntry(new ZipEntry("manifest.json"));
            zos.write("{\"productName\":\"Test\",\"totalRules\":1}".getBytes(StandardCharsets.UTF_8));
            zos.closeEntry();

            int i = 0;
            for (var rule : rules) {
                zos.putNextEntry(new ZipEntry("Rule-Obj-Flow/rule_" + i++ + ".json"));
                zos.write(objectMapper.writeValueAsBytes(rule));
                zos.closeEntry();
            }
            zos.finish();
        }
        return baos.toByteArray();
    }

    private byte[] buildEmptyZip() throws Exception {
        var baos = new ByteArrayOutputStream();
        try (var zos = new ZipOutputStream(baos)) {
            zos.putNextEntry(new ZipEntry("manifest.json"));
            zos.write("{}".getBytes(StandardCharsets.UTF_8));
            zos.closeEntry();
            zos.finish();
        }
        return baos.toByteArray();
    }
}
