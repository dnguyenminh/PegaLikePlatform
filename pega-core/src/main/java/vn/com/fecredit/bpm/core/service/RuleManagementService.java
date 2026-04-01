package vn.com.fecredit.bpm.core.service;

import com.fasterxml.jackson.databind.JsonNode;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import vn.com.fecredit.bpm.core.domain.Rule;
import vn.com.fecredit.bpm.core.domain.RuleStatus;
import vn.com.fecredit.bpm.core.exception.RuleNotFoundException;
import vn.com.fecredit.bpm.core.exception.RuleValidationException;
import vn.com.fecredit.bpm.core.repository.RuleRepository;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

/**
 * Business logic for Rule CRUD operations.
 * <ul>
 *   <li>Validates JSON content against rule_type schema before saving (A1.3)</li>
 *   <li>Creates a new version on update instead of overwriting (A1.5 — version immutability)</li>
 *   <li>Supports paginated search by ruleType, appliesTo, name, status</li>
 *   <li>Soft-deletes by setting status to WITHDRAWN</li>
 * </ul>
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class RuleManagementService {

    private final RuleRepository ruleRepository;
    private final RuleContentValidator contentValidator;
    private final RulesetService rulesetService;

    private static final String INITIAL_VERSION = "01.01.01";

    // ─── Create ──────────────────────────────────────────────────────────────

    /**
     * Creates a new Rule with status DRAFT and initial version.
     * Validates JSON content against the rule_type schema before saving.
     * Checks ruleset status if rulesetName is provided.
     */
    @Transactional
    public Rule createRule(String ruleType, String name, String appliesTo,
                           JsonNode content, UUID tenantId, String rulesetName,
                           String requestedStatus, String createdBy) {
        // Check ruleset write guard — reject if LOCKED or AVAILABLE
        if (rulesetName != null && !rulesetName.isBlank()) {
            rulesetService.ensureWritable(rulesetName, null);
        }

        validateContent(ruleType, content);

        // Allow caller to set initial status (e.g. AVAILABLE for test setup)
        RuleStatus status = RuleStatus.DRAFT;
        if (requestedStatus != null && !requestedStatus.isBlank()) {
            try {
                status = RuleStatus.valueOf(requestedStatus);
            } catch (IllegalArgumentException ignored) {
                // Keep DRAFT
            }
        }

        var now = Instant.now();
        var rule = Rule.builder()
                .id(UUID.randomUUID())
                .ruleType(ruleType)
                .name(name)
                .appliesTo(appliesTo)
                .version(INITIAL_VERSION)
                .status(status)
                .content(content)
                .tenantId(tenantId)
                .rulesetName(rulesetName)
                .createdBy(createdBy)
                .createdAt(now)
                .updatedAt(now)
                .build();

        log.info("Creating rule: type={}, name={}, appliesTo={}, status={}", ruleType, name, appliesTo, status);
        return ruleRepository.save(rule);
    }

    /**
     * Backward-compatible overload without rulesetName/status.
     */
    @Transactional
    public Rule createRule(String ruleType, String name, String appliesTo,
                           JsonNode content, UUID tenantId, String createdBy) {
        return createRule(ruleType, name, appliesTo, content, tenantId, null, null, createdBy);
    }

    // ─── Update (version immutability) ───────────────────────────────────────

    /**
     * Updates a Rule by creating a NEW version instead of overwriting the existing one.
     * The original version remains unchanged in the database.
     * The new version gets an incremented patch version.
     */
    @Transactional
    public Rule updateRule(UUID existingRuleId, JsonNode newContent, String updatedBy) {
        var existing = ruleRepository.findById(existingRuleId)
                .orElseThrow(() -> new RuleNotFoundException(existingRuleId));

        validateContent(existing.getRuleType(), newContent);

        var now = Instant.now();
        var newVersion = incrementVersion(existing.getVersion());

        var newRule = Rule.builder()
                .id(UUID.randomUUID())
                .ruleType(existing.getRuleType())
                .name(existing.getName())
                .appliesTo(existing.getAppliesTo())
                .version(newVersion)
                .status(RuleStatus.DRAFT)
                .content(newContent)
                .tenantId(existing.getTenantId())
                .rulesetName(existing.getRulesetName())
                .rulesetVersion(existing.getRulesetVersion())
                .createdBy(updatedBy)
                .createdAt(now)
                .updatedAt(now)
                .build();

        log.info("Creating new version {} for rule {} (previous version {})",
                newVersion, existingRuleId, existing.getVersion());
        return ruleRepository.save(newRule);
    }

    // ─── Read ────────────────────────────────────────────────────────────────

    /**
     * Gets a Rule by ID or throws RuleNotFoundException.
     */
    @Transactional(readOnly = true)
    public Rule getRule(UUID id) {
        return ruleRepository.findById(id)
                .orElseThrow(() -> new RuleNotFoundException(id));
    }

    // ─── Search (paginated) ──────────────────────────────────────────────────

    /**
     * Paginated search with optional filters.
     * Filters are applied based on which parameters are non-null.
     */
    @Transactional(readOnly = true)
    public Page<Rule> searchRules(String ruleType, String appliesTo,
                                  RuleStatus status, Pageable pageable) {
        if (ruleType != null && appliesTo != null) {
            return ruleRepository.findByRuleTypeAndAppliesTo(ruleType, appliesTo, pageable);
        }
        if (ruleType != null) {
            return ruleRepository.findByRuleType(ruleType, pageable);
        }
        if (appliesTo != null) {
            return ruleRepository.findByAppliesTo(appliesTo, pageable);
        }
        if (status != null) {
            return ruleRepository.findByStatus(status, pageable);
        }
        return ruleRepository.findAll(pageable);
    }

    // ─── Soft Delete ─────────────────────────────────────────────────────────

    /**
     * Soft-deletes a Rule by setting its status to WITHDRAWN.
     */
    @Transactional
    public Rule deleteRule(UUID id) {
        var rule = ruleRepository.findById(id)
                .orElseThrow(() -> new RuleNotFoundException(id));
        rule.setStatus(RuleStatus.WITHDRAWN);
        rule.setUpdatedAt(Instant.now());
        log.info("Soft-deleting rule {} (set status to WITHDRAWN)", id);
        return ruleRepository.save(rule);
    }

    // ─── Legacy compatibility ────────────────────────────────────────────────

    /**
     * Save or update by ruleset+appliesTo+name+ruleType composite key.
     * Kept for backward compatibility with existing code.
     */
    @Transactional
    public Rule saveOrUpdateRule(String rulesetName, String appliesTo, String name,
                                 String ruleType, JsonNode content, UUID tenantId) {
        validateContent(ruleType, content);

        var now = Instant.now();
        Rule rule = ruleRepository.findByAppliesToAndNameAndRuleTypeAndRulesetName(
                        appliesTo, name, ruleType, rulesetName)
                .orElse(Rule.builder()
                        .id(UUID.randomUUID())
                        .rulesetName(rulesetName)
                        .appliesTo(appliesTo)
                        .name(name)
                        .ruleType(ruleType)
                        .tenantId(tenantId)
                        .status(RuleStatus.DRAFT)
                        .version(INITIAL_VERSION)
                        .createdAt(now)
                        .build());

        rule.setContent(content);
        rule.setUpdatedAt(now);
        return ruleRepository.save(rule);
    }

    /**
     * Legacy get by composite key.
     */
    @Transactional(readOnly = true)
    public java.util.Optional<Rule> getRule(String ruleType, String appliesTo,
                                             String name, String rulesetName) {
        return ruleRepository.findByAppliesToAndNameAndRuleTypeAndRulesetName(
                appliesTo, name, ruleType, rulesetName);
    }

    // ─── Internal helpers ────────────────────────────────────────────────────

    private void validateContent(String ruleType, JsonNode content) {
        List<String> errors = contentValidator.validate(ruleType, content);
        if (!errors.isEmpty()) {
            throw new RuleValidationException(errors);
        }
    }

    /**
     * Increments the patch segment of a version string in MM.mm.pp format.
     * Example: "01.01.01" → "01.01.02", "01.01.99" → "01.02.01"
     */
    static String incrementVersion(String version) {
        if (version == null || version.isBlank()) {
            return INITIAL_VERSION;
        }
        String[] parts = version.split("\\.");
        if (parts.length != 3) {
            return INITIAL_VERSION;
        }
        try {
            int major = Integer.parseInt(parts[0]);
            int minor = Integer.parseInt(parts[1]);
            int patch = Integer.parseInt(parts[2]);

            patch++;
            if (patch > 99) {
                patch = 1;
                minor++;
                if (minor > 99) {
                    minor = 1;
                    major++;
                }
            }
            return "%02d.%02d.%02d".formatted(major, minor, patch);
        } catch (NumberFormatException e) {
            return INITIAL_VERSION;
        }
    }
}
