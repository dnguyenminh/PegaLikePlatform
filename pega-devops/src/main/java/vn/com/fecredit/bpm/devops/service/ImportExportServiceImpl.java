package vn.com.fecredit.bpm.devops.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import vn.com.fecredit.bpm.core.domain.Rule;
import vn.com.fecredit.bpm.core.domain.RuleStatus;
import vn.com.fecredit.bpm.core.repository.RuleRepository;
import vn.com.fecredit.bpm.devops.domain.*;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.*;
import java.util.zip.ZipEntry;
import java.util.zip.ZipInputStream;

/**
 * Implementation of Import/Export service.
 * Handles RAP ZIP import, bulk JSON import, and patch management.
 */
@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class ImportExportServiceImpl implements ImportExportService {

    private final RuleRepository ruleRepository;
    private final ObjectMapper objectMapper;

    @Override
    public ImportResult importRAP(byte[] zipBytes, UUID tenantId, String operatorId,
                                  ConflictResolution conflictStrategy) {
        log.info("Importing RAP package ({} bytes) for tenant {} by {}",
                zipBytes.length, tenantId, operatorId);

        List<JsonNode> ruleNodes = extractRulesFromZip(zipBytes);
        if (ruleNodes.isEmpty()) {
            return emptyResult(operatorId, List.of("No rules found in RAP package"));
        }

        return bulkImportRules(ruleNodes, tenantId, operatorId, conflictStrategy);
    }

    @Override
    public ImportResult bulkImportRules(List<JsonNode> rulesJson, UUID tenantId, String operatorId,
                                        ConflictResolution conflictStrategy) {
        log.info("Bulk importing {} rules for tenant {} by {}", rulesJson.size(), tenantId, operatorId);

        int imported = 0, skipped = 0, overwritten = 0, versionedUp = 0, failed = 0;
        List<ImportResult.ImportConflict> conflicts = new ArrayList<>();
        List<String> errors = new ArrayList<>();

        for (JsonNode ruleJson : rulesJson) {
            try {
                var result = importSingleRule(ruleJson, tenantId, operatorId, conflictStrategy);
                switch (result) {
                    case SingleImportOutcome.Imported _ -> imported++;
                    case SingleImportOutcome.Skipped s -> {
                        skipped++;
                        conflicts.add(s.conflict());
                    }
                    case SingleImportOutcome.Overwritten o -> {
                        overwritten++;
                        conflicts.add(o.conflict());
                    }
                    case SingleImportOutcome.VersionedUp v -> {
                        versionedUp++;
                        conflicts.add(v.conflict());
                    }
                }
            } catch (Exception e) {
                failed++;
                String ruleDesc = extractRuleDescription(ruleJson);
                errors.add("Failed to import " + ruleDesc + ": " + e.getMessage());
                log.warn("Failed to import rule: {}", ruleDesc, e);
            }
        }

        return new ImportResult(
            rulesJson.size(), imported, skipped, overwritten, versionedUp, failed,
            conflicts, errors, Instant.now(), operatorId
        );
    }

    @Override
    public ImportResult applyPatch(PatchDefinition patchDefinition, UUID tenantId, String operatorId,
                                   ConflictResolution conflictStrategy) {
        log.info("Applying patch '{}' with {} rules for tenant {} by {}",
                patchDefinition.name(), patchDefinition.includedRules().size(), tenantId, operatorId);

        List<JsonNode> patchRuleNodes = new ArrayList<>();
        List<String> errors = new ArrayList<>();

        for (var patchRule : patchDefinition.includedRules()) {
            // PatchRule references class + name; search across all rule types
            Optional<Rule> found = findRuleByClassAndName(
                    patchRule.ruleClass(), patchRule.ruleName());

            if (found.isPresent()) {
                patchRuleNodes.add(ruleToJsonNode(found.get()));
            } else {
                errors.add("Rule not found: " + patchRule.ruleClass() + "." + patchRule.ruleName());
            }
        }

        if (patchRuleNodes.isEmpty()) {
            return emptyResult(operatorId, errors);
        }

        var result = bulkImportRules(patchRuleNodes, tenantId, operatorId, conflictStrategy);
        // Merge errors from rule lookup with import errors
        List<String> allErrors = new ArrayList<>(errors);
        allErrors.addAll(result.errors());

        return new ImportResult(
            result.totalProcessed() + errors.size(),
            result.imported(), result.skipped(), result.overwritten(), result.versionedUp(),
            result.failed() + errors.size(),
            result.conflicts(), allErrors, Instant.now(), operatorId
        );
    }

    // --- Internal helpers ---

    /**
     * Outcome of importing a single rule.
     */
    private sealed interface SingleImportOutcome {
        record Imported() implements SingleImportOutcome {}
        record Skipped(ImportResult.ImportConflict conflict) implements SingleImportOutcome {}
        record Overwritten(ImportResult.ImportConflict conflict) implements SingleImportOutcome {}
        record VersionedUp(ImportResult.ImportConflict conflict) implements SingleImportOutcome {}
    }

    private SingleImportOutcome importSingleRule(JsonNode ruleJson, UUID tenantId,
                                                  String operatorId,
                                                  ConflictResolution conflictStrategy) {
        String ruleType = textField(ruleJson, "ruleType");
        String name = textField(ruleJson, "name");
        String appliesTo = textField(ruleJson, "appliesTo");
        String version = textField(ruleJson, "version");
        JsonNode content = ruleJson.has("content") ? ruleJson.get("content") : objectMapper.createObjectNode();

        if (ruleType.isBlank() || name.isBlank() || appliesTo.isBlank()) {
            throw new IllegalArgumentException("Missing required fields: ruleType, name, appliesTo");
        }

        // Check for existing rule with same key
        Optional<Rule> existing = ruleRepository.findByRuleTypeAndNameAndAppliesTo(ruleType, name, appliesTo);

        if (existing.isPresent()) {
            Rule existingRule = existing.get();
            var conflict = new ImportResult.ImportConflict(
                ruleType, name, appliesTo, existingRule.getVersion(), version, conflictStrategy
            );

            return switch (conflictStrategy) {
                case SKIP -> new SingleImportOutcome.Skipped(conflict);
                case OVERWRITE -> {
                    existingRule.setContent(content);
                    existingRule.setVersion(version.isBlank() ? existingRule.getVersion() : version);
                    existingRule.setUpdatedAt(Instant.now());
                    existingRule.setCreatedBy(operatorId);
                    ruleRepository.save(existingRule);
                    yield new SingleImportOutcome.Overwritten(conflict);
                }
                case VERSION_UP -> {
                    String newVersion = bumpPatchVersion(existingRule.getVersion());
                    Rule newRule = Rule.builder()
                        .id(UUID.randomUUID())
                        .ruleType(ruleType)
                        .name(name)
                        .appliesTo(appliesTo)
                        .version(newVersion)
                        .status(RuleStatus.CHECKED_IN)
                        .content(content)
                        .tenantId(tenantId)
                        .rulesetName(existingRule.getRulesetName())
                        .rulesetVersion(existingRule.getRulesetVersion())
                        .createdBy(operatorId)
                        .createdAt(Instant.now())
                        .updatedAt(Instant.now())
                        .build();
                    ruleRepository.save(newRule);
                    yield new SingleImportOutcome.VersionedUp(
                        new ImportResult.ImportConflict(
                            ruleType, name, appliesTo, existingRule.getVersion(), newVersion, conflictStrategy
                        )
                    );
                }
            };
        }

        // No conflict — create new rule
        Rule newRule = Rule.builder()
            .id(UUID.randomUUID())
            .ruleType(ruleType)
            .name(name)
            .appliesTo(appliesTo)
            .version(version.isBlank() ? "01.01.01" : version)
            .status(RuleStatus.CHECKED_IN)
            .content(content)
            .tenantId(tenantId)
            .rulesetName(textField(ruleJson, "rulesetName"))
            .rulesetVersion(textField(ruleJson, "rulesetVersion"))
            .createdBy(operatorId)
            .createdAt(Instant.now())
            .updatedAt(Instant.now())
            .build();
        ruleRepository.save(newRule);
        return new SingleImportOutcome.Imported();
    }

    /**
     * Extract rule JSON objects from a RAP ZIP file.
     * Reads manifest.json first, then all rule JSON files.
     */
    List<JsonNode> extractRulesFromZip(byte[] zipBytes) {
        List<JsonNode> rules = new ArrayList<>();
        try (var zis = new ZipInputStream(new ByteArrayInputStream(zipBytes))) {
            ZipEntry entry;
            while ((entry = zis.getNextEntry()) != null) {
                if (entry.isDirectory() || "manifest.json".equals(entry.getName())) {
                    continue;
                }
                if (entry.getName().endsWith(".json")) {
                    byte[] data = zis.readAllBytes();
                    String json = new String(data, StandardCharsets.UTF_8);
                    JsonNode node = objectMapper.readTree(json);
                    rules.add(node);
                }
            }
        } catch (IOException e) {
            throw new RuntimeException("Failed to read RAP ZIP package", e);
        }
        return rules;
    }

    /**
     * Bump the patch segment of a version string (MM.mm.pp → MM.mm.(pp+1)).
     */
    static String bumpPatchVersion(String version) {
        if (version == null || version.isBlank()) {
            return "01.01.02";
        }
        String[] parts = version.split("\\.");
        if (parts.length != 3) {
            return version + ".01";
        }
        try {
            int patch = Integer.parseInt(parts[2]) + 1;
            return parts[0] + "." + parts[1] + "." + String.format("%02d", patch);
        } catch (NumberFormatException e) {
            return version + ".01";
        }
    }

    private JsonNode ruleToJsonNode(Rule rule) {
        var node = objectMapper.createObjectNode();
        node.put("ruleType", rule.getRuleType());
        node.put("name", rule.getName());
        node.put("appliesTo", rule.getAppliesTo());
        node.put("version", rule.getVersion());
        node.set("content", rule.getContent() != null ? rule.getContent() : objectMapper.createObjectNode());
        node.put("rulesetName", rule.getRulesetName());
        node.put("rulesetVersion", rule.getRulesetVersion());
        return node;
    }

    private String textField(JsonNode node, String field) {
        return node.has(field) && !node.get(field).isNull() ? node.get(field).asText("") : "";
    }

    private String extractRuleDescription(JsonNode ruleJson) {
        return textField(ruleJson, "ruleType") + "/" + textField(ruleJson, "name")
            + "@" + textField(ruleJson, "appliesTo");
    }

    /**
     * Find a rule by appliesTo (class) and name, searching across all rule types.
     * Returns the first match.
     */
    private Optional<Rule> findRuleByClassAndName(String ruleClass, String ruleName) {
        return ruleRepository.findByAppliesTo(ruleClass, org.springframework.data.domain.Pageable.unpaged())
                .stream()
                .filter(r -> r.getName().equals(ruleName))
                .findFirst();
    }

    private ImportResult emptyResult(String operatorId, List<String> errors) {
        return new ImportResult(0, 0, 0, 0, 0, 0, List.of(), errors, Instant.now(), operatorId);
    }
}
