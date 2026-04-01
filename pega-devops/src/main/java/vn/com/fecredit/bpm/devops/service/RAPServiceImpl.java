package vn.com.fecredit.bpm.devops.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import vn.com.fecredit.bpm.core.domain.Rule;
import vn.com.fecredit.bpm.core.domain.RuleStatus;
import vn.com.fecredit.bpm.core.repository.RuleRepository;
import vn.com.fecredit.bpm.devops.domain.*;
import vn.com.fecredit.bpm.devops.repository.ApplicationDefinitionRepository;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.*;
import java.util.regex.Pattern;
import java.util.stream.Collectors;
import java.util.zip.ZipEntry;
import java.util.zip.ZipOutputStream;

/**
 * Implementation of RAP packaging service.
 * Resolves Rule-Admin-Product definition, collects rules, validates dependencies,
 * runs guardrail compliance checks, and packages into a ZIP with manifest.
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class RAPServiceImpl implements RAPService {

    private final RuleRepository ruleRepository;
    private final ApplicationDefinitionRepository appRepository;
    private final ObjectMapper objectMapper;

    // Guardrail patterns
    private static final Pattern NAMING_PATTERN = Pattern.compile("^[A-Z][a-zA-Z0-9\\-_]+$");
    private static final Set<String> SECURITY_KEYWORDS = Set.of(
        "password", "secret", "credential", "apikey", "api_key", "token"
    );

    // Rule types that reference other rules via content fields
    private static final Map<String, List<String>> REFERENCE_FIELDS = Map.of(
        "Rule-Obj-Flow", List.of("whenRule", "flowAction", "subFlowRef",
                                  "activityRef", "correspondenceRef", "slaRef"),
        "Rule-Obj-CaseType", List.of("defaultFlow", "stages"),
        "Rule-Obj-FlowAction", List.of("preActivity", "postActivity", "validationRule")
    );

    @Override
    public byte[] exportRAP(RAPDefinition definition, String operatorId) {
        log.info("Exporting RAP: {} v{}", definition.productName(), definition.productVersion());

        List<Rule> rules = collectRules(definition);
        if (rules.isEmpty()) {
            throw new IllegalStateException("No rules found matching RAP definition: " + definition.productName());
        }

        DependencyValidationResult depResult = validateDependencies(rules);
        GuardrailResult guardrailResult = checkGuardrails(rules);
        RAPManifest manifest = buildManifest(definition, rules, guardrailResult, depResult, operatorId);

        return packageToZip(rules, manifest);
    }

    @Override
    public List<Rule> collectRules(RAPDefinition definition) {
        Set<Rule> collected = new LinkedHashSet<>();

        for (String appName : definition.applications()) {
            var appOpt = appRepository.findByName(appName);
            if (appOpt.isPresent()) {
                var app = appOpt.get();
                // Collect rules from each ruleset in the application's stack
                if (app.getRulesets() != null) {
                    for (var ruleset : app.getRulesets()) {
                        List<Rule> rulesetRules;
                        if (definition.rulesetFilter().isEmpty()) {
                            rulesetRules = ruleRepository.findByRulesetNameAndRulesetVersion(
                                ruleset.getName(), latestVersion(ruleset));
                        } else if (definition.rulesetFilter().contains(ruleset.getName())) {
                            rulesetRules = ruleRepository.findByRulesetNameAndRulesetVersion(
                                ruleset.getName(), latestVersion(ruleset));
                        } else {
                            continue;
                        }
                        collected.addAll(filterByDefinition(rulesetRules, definition));
                    }
                }
            } else {
                // Fallback: treat appName as "rulesetName:version" or just rulesetName
                log.info("Application not found: {}, trying as ruleset name", appName);
                String rsName = appName;
                String rsVersion = null;
                if (appName.contains(":")) {
                    String[] parts = appName.split(":", 2);
                    rsName = parts[0];
                    rsVersion = parts[1].replace(".", "-");
                }
                List<Rule> rulesetRules;
                if (rsVersion != null) {
                    rulesetRules = ruleRepository.findByRulesetNameAndRulesetVersion(rsName, rsVersion);
                } else {
                    rulesetRules = ruleRepository.findByRulesetName(rsName);
                }
                collected.addAll(filterByDefinition(rulesetRules, definition));
            }
        }

        return new ArrayList<>(collected);
    }

    @Override
    public DependencyValidationResult validateDependencies(List<Rule> rules) {
        // Build index of rules in the package for fast lookup
        Set<String> packagedRuleKeys = rules.stream()
            .map(r -> ruleKey(r.getRuleType(), r.getName(), r.getAppliesTo()))
            .collect(Collectors.toSet());

        List<DependencyValidationResult.MissingDependency> missing = new ArrayList<>();

        for (Rule rule : rules) {
            List<String> refFields = REFERENCE_FIELDS.getOrDefault(rule.getRuleType(), List.of());
            JsonNode content = rule.getContent();
            if (content == null || refFields.isEmpty()) continue;

            for (String field : refFields) {
                extractReferences(content, field).forEach(ref -> {
                    // Check if referenced rule exists in package or in the repository
                    if (!packagedRuleKeys.contains(ref) && !existsInRepository(ref)) {
                        String[] parts = ref.split("\\|");
                        missing.add(new DependencyValidationResult.MissingDependency(
                            rule.getRuleType(),
                            rule.getName(),
                            parts.length > 0 ? parts[0] : "unknown",
                            parts.length > 1 ? parts[1] : "unknown",
                            parts.length > 2 ? parts[2] : "unknown"
                        ));
                    }
                });
            }
        }

        return new DependencyValidationResult(missing.isEmpty(), missing);
    }

    @Override
    public GuardrailResult checkGuardrails(List<Rule> rules) {
        List<GuardrailViolation> violations = new ArrayList<>();

        for (Rule rule : rules) {
            checkNamingConventions(rule, violations);
            checkSecurityPatterns(rule, violations);
            checkPerformancePatterns(rule, violations);
            checkBestPractices(rule, violations);
        }

        long errors = violations.stream().filter(v -> "ERROR".equals(v.severity())).count();
        long warnings = violations.stream().filter(v -> "WARNING".equals(v.severity())).count();

        // Score: start at 100, deduct 10 per error, 3 per warning, floor at 0
        int score = Math.max(0, 100 - (int)(errors * 10 + warnings * 3));
        boolean passed = errors == 0 && score >= 50;

        return new GuardrailResult(score, passed, violations);
    }

    @Override
    public RAPManifest buildManifest(RAPDefinition definition, List<Rule> rules,
                                     GuardrailResult guardrailResult,
                                     DependencyValidationResult depResult,
                                     String operatorId) {
        List<String> ruleTypes = rules.stream()
            .map(Rule::getRuleType)
            .distinct()
            .sorted()
            .toList();

        return new RAPManifest(
            definition.productName(),
            definition.productVersion(),
            definition.applications(),
            rules.size(),
            ruleTypes,
            Instant.now(),
            operatorId,
            guardrailResult,
            depResult
        );
    }

    // --- Private helpers ---

    private List<Rule> filterByDefinition(List<Rule> rules, RAPDefinition definition) {
        return rules.stream()
            .filter(r -> {
                if (!definition.includeDataTypes()
                    && "Rule-Obj-Class".equals(r.getRuleType())
                    && isDataType(r)) {
                    return false;
                }
                if (!definition.includeOperators()
                    && "Rule-Obj-Operator".equals(r.getRuleType())) {
                    return false;
                }
                if (!definition.includeAccessGroups()
                    && "Rule-Access-Group".equals(r.getRuleType())) {
                    return false;
                }
                return true;
            })
            .toList();
    }

    private boolean isDataType(Rule rule) {
        JsonNode content = rule.getContent();
        if (content != null && content.has("classType")) {
            String ct = content.get("classType").asText("");
            return "DATA".equalsIgnoreCase(ct) || "EMBED".equalsIgnoreCase(ct);
        }
        return false;
    }

    private String latestVersion(vn.com.fecredit.bpm.devops.domain.RulesetEntity ruleset) {
        if (ruleset.getVersions() != null && !ruleset.getVersions().isEmpty()) {
            return ruleset.getVersions().stream()
                .map(RulesetVersionEntity::getVersion)
                .max(Comparator.naturalOrder())
                .orElse("01-01-01");
        }
        return "01-01-01";
    }

    private String ruleKey(String ruleType, String name, String appliesTo) {
        return ruleType + "|" + name + "|" + appliesTo;
    }

    private List<String> extractReferences(JsonNode content, String field) {
        List<String> refs = new ArrayList<>();
        if (content.has(field)) {
            JsonNode node = content.get(field);
            if (node.isTextual() && !node.asText().isBlank()) {
                // Simple reference: "whenRule": "IsEligible"
                // We can't fully resolve without knowing ruleType, so skip simple strings
            } else if (node.isArray()) {
                for (JsonNode item : node) {
                    if (item.isObject()) {
                        String refType = item.has("ruleType") ? item.get("ruleType").asText() : "";
                        String refName = item.has("name") ? item.get("name").asText() : "";
                        String refClass = item.has("appliesTo") ? item.get("appliesTo").asText() : "";
                        if (!refType.isBlank() && !refName.isBlank()) {
                            refs.add(ruleKey(refType, refName, refClass));
                        }
                    }
                }
            }
        }
        return refs;
    }

    private boolean existsInRepository(String ruleKey) {
        String[] parts = ruleKey.split("\\|");
        if (parts.length < 3) return false;
        List<Rule> found = ruleRepository.findAllForResolution(
            parts[0], parts[2],
            List.of(RuleStatus.AVAILABLE, RuleStatus.CHECKED_IN)
        );
        return found.stream().anyMatch(r -> r.getName().equals(parts[1]));
    }

    private void checkNamingConventions(Rule rule, List<GuardrailViolation> violations) {
        if (rule.getName() != null && !NAMING_PATTERN.matcher(rule.getName()).matches()) {
            violations.add(new GuardrailViolation(
                "NAMING", "WARNING", rule.getRuleType(), rule.getName(),
                "Rule name does not follow naming convention: " + rule.getName()
            ));
        }
        // Check appliesTo follows class naming pattern
        if (rule.getAppliesTo() != null && !rule.getAppliesTo().contains("-") && !"@baseclass".equals(rule.getAppliesTo())) {
            violations.add(new GuardrailViolation(
                "NAMING", "WARNING", rule.getRuleType(), rule.getName(),
                "appliesTo class should use dash-separated naming: " + rule.getAppliesTo()
            ));
        }
    }

    private void checkSecurityPatterns(Rule rule, List<GuardrailViolation> violations) {
        if (rule.getContent() == null) return;
        String contentStr = rule.getContent().toString().toLowerCase();
        for (String keyword : SECURITY_KEYWORDS) {
            if (contentStr.contains(keyword)) {
                violations.add(new GuardrailViolation(
                    "SECURITY", "ERROR", rule.getRuleType(), rule.getName(),
                    "Potential hardcoded credential detected: contains '" + keyword + "'"
                ));
                break;
            }
        }
        // Check for SQL injection patterns in activities
        if ("Rule-Obj-Activity".equals(rule.getRuleType()) && contentStr.contains("createquery")) {
            if (!contentStr.contains("parameterized") && !contentStr.contains("setparameter")) {
                violations.add(new GuardrailViolation(
                    "SECURITY", "WARNING", rule.getRuleType(), rule.getName(),
                    "Activity uses createQuery without parameterized queries"
                ));
            }
        }
    }

    private void checkPerformancePatterns(Rule rule, List<GuardrailViolation> violations) {
        if (rule.getContent() == null) return;
        JsonNode content = rule.getContent();

        // Check for large action lists
        if (content.has("actions")) {
            JsonNode actions = content.get("actions");
            if (actions.isArray() && actions.size() > 50) {
                violations.add(new GuardrailViolation(
                    "PERFORMANCE", "WARNING", rule.getRuleType(), rule.getName(),
                    "Rule has " + actions.size() + " actions (>50), consider splitting"
                ));
            }
        }
        // Check for deeply nested decision trees
        if ("Rule-Declare-DecisionTree".equals(rule.getRuleType()) && content.has("rootNode")) {
            int depth = measureTreeDepth(content.get("rootNode"), 0);
            if (depth > 10) {
                violations.add(new GuardrailViolation(
                    "PERFORMANCE", "WARNING", rule.getRuleType(), rule.getName(),
                    "Decision tree depth is " + depth + " (>10), consider Decision Table"
                ));
            }
        }
        // Check for flows with too many shapes
        if ("Rule-Obj-Flow".equals(rule.getRuleType()) && content.has("shapes")) {
            JsonNode shapes = content.get("shapes");
            if (shapes.isArray() && shapes.size() > 75) {
                violations.add(new GuardrailViolation(
                    "PERFORMANCE", "WARNING", rule.getRuleType(), rule.getName(),
                    "Flow has " + shapes.size() + " shapes (>75), consider sub-flows"
                ));
            }
        }
    }

    private int measureTreeDepth(JsonNode node, int current) {
        if (node == null || !node.has("branches")) return current;
        int max = current;
        JsonNode branches = node.get("branches");
        if (branches.isArray()) {
            for (JsonNode branch : branches) {
                if (branch.has("childNode")) {
                    max = Math.max(max, measureTreeDepth(branch.get("childNode"), current + 1));
                }
            }
        }
        return max;
    }

    private void checkBestPractices(Rule rule, List<GuardrailViolation> violations) {
        if (rule.getStatus() == RuleStatus.DRAFT) {
            violations.add(new GuardrailViolation(
                "BEST_PRACTICE", "WARNING", rule.getRuleType(), rule.getName(),
                "Rule is still in DRAFT status"
            ));
        }
        if (rule.getContent() == null || rule.getContent().isEmpty()) {
            violations.add(new GuardrailViolation(
                "BEST_PRACTICE", "WARNING", rule.getRuleType(), rule.getName(),
                "Rule has empty content"
            ));
        }
        // Check for missing description
        if (rule.getContent() != null && !rule.getContent().has("description")) {
            violations.add(new GuardrailViolation(
                "BEST_PRACTICE", "WARNING", rule.getRuleType(), rule.getName(),
                "Rule is missing a description field"
            ));
        }
        // Check case types without resolution stages
        if ("Rule-Obj-CaseType".equals(rule.getRuleType()) && rule.getContent() != null) {
            JsonNode stages = rule.getContent().get("stages");
            if (stages != null && stages.isArray() && stages.size() > 0) {
                boolean hasResolution = false;
                for (JsonNode stage : stages) {
                    if (stage.has("stageType") && "RESOLUTION".equals(stage.get("stageType").asText())) {
                        hasResolution = true;
                        break;
                    }
                }
                if (!hasResolution) {
                    violations.add(new GuardrailViolation(
                        "BEST_PRACTICE", "WARNING", rule.getRuleType(), rule.getName(),
                        "Case type has no RESOLUTION stage defined"
                    ));
                }
            }
        }
    }

    private byte[] packageToZip(List<Rule> rules, RAPManifest manifest) {
        try (var baos = new ByteArrayOutputStream();
             var zos = new ZipOutputStream(baos)) {

            // Write manifest.json
            zos.putNextEntry(new ZipEntry("manifest.json"));
            zos.write(objectMapper.writerWithDefaultPrettyPrinter()
                .writeValueAsBytes(manifest));
            zos.closeEntry();

            // Write each rule as JSON file organized by ruleType
            for (Rule rule : rules) {
                String path = rule.getRuleType() + "/" + rule.getName() + "_"
                    + rule.getAppliesTo().replace("-", "_") + ".json";
                zos.putNextEntry(new ZipEntry(path));

                Map<String, Object> ruleData = new LinkedHashMap<>();
                ruleData.put("id", rule.getId());
                ruleData.put("ruleType", rule.getRuleType());
                ruleData.put("name", rule.getName());
                ruleData.put("appliesTo", rule.getAppliesTo());
                ruleData.put("version", rule.getVersion());
                ruleData.put("status", rule.getStatus());
                ruleData.put("content", rule.getContent());
                ruleData.put("rulesetName", rule.getRulesetName());
                ruleData.put("rulesetVersion", rule.getRulesetVersion());

                zos.write(objectMapper.writerWithDefaultPrettyPrinter()
                    .writeValueAsString(ruleData).getBytes(StandardCharsets.UTF_8));
                zos.closeEntry();
            }

            zos.finish();
            return baos.toByteArray();
        } catch (IOException e) {
            throw new RuntimeException("Failed to create RAP ZIP package", e);
        }
    }
}
