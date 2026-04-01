package vn.com.fecredit.bpm.core.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import vn.com.fecredit.bpm.core.domain.Rule;
import vn.com.fecredit.bpm.core.domain.Ruleset;
import vn.com.fecredit.bpm.core.domain.RulesetStatus;
import vn.com.fecredit.bpm.core.exception.InvalidRulesetTransitionException;
import vn.com.fecredit.bpm.core.exception.RulesetLockedException;
import vn.com.fecredit.bpm.core.exception.RulesetNotFoundException;
import vn.com.fecredit.bpm.core.exception.RuleValidationException;
import vn.com.fecredit.bpm.core.repository.RuleRepository;
import vn.com.fecredit.bpm.core.repository.RulesetRepository;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

/**
 * Manages Ruleset lifecycle: OPEN → LOCKED → AVAILABLE.
 * <ul>
 *   <li>Write operations (add/update/delete rules) only allowed when OPEN (B5.2)</li>
 *   <li>Transition OPEN → LOCKED validates all rules are valid (B5.4)</li>
 *   <li>Copy-on-write when creating new version (B5.6)</li>
 * </ul>
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class RulesetService {

    private final RulesetRepository rulesetRepository;
    private final RuleRepository ruleRepository;
    private final RuleContentValidator contentValidator;

    private static final String INITIAL_VERSION = "01.01";

    // ─── Create Ruleset ──────────────────────────────────────────────────────

    /**
     * Creates a new Ruleset with initial version "01.01" and status OPEN.
     */
    @Transactional
    public Ruleset createRuleset(String name, String description, String createdBy) {
        var now = Instant.now();
        var ruleset = Ruleset.builder()
                .id(UUID.randomUUID())
                .name(name)
                .version(INITIAL_VERSION)
                .status(RulesetStatus.OPEN)
                .description(description)
                .createdBy(createdBy)
                .createdAt(now)
                .updatedAt(now)
                .build();

        log.info("Creating ruleset: name={}, version={}", name, INITIAL_VERSION);
        return rulesetRepository.save(ruleset);
    }

    // ─── Create New Version (Copy-on-Write) ──────────────────────────────────

    /**
     * Creates a new version of an existing Ruleset by copying all rules
     * from the latest version (B5.6 — copy-on-write).
     */
    @Transactional
    public Ruleset createVersion(String rulesetName, String createdBy) {
        var latest = rulesetRepository.findFirstByNameOrderByVersionDesc(rulesetName)
                .orElseThrow(() -> new RulesetNotFoundException(rulesetName));

        var newVersion = incrementRulesetVersion(latest.getVersion());
        var now = Instant.now();

        var newRuleset = Ruleset.builder()
                .id(UUID.randomUUID())
                .name(rulesetName)
                .version(newVersion)
                .status(RulesetStatus.OPEN)
                .description(latest.getDescription())
                .createdBy(createdBy)
                .createdAt(now)
                .updatedAt(now)
                .build();

        rulesetRepository.save(newRuleset);

        // Copy-on-write: duplicate all rules from latest version to new version
        var existingRules = ruleRepository.findByRulesetNameAndRulesetVersion(
                rulesetName, latest.getVersion());

        for (Rule source : existingRules) {
            var copy = Rule.builder()
                    .id(UUID.randomUUID())
                    .ruleType(source.getRuleType())
                    .name(source.getName())
                    .appliesTo(source.getAppliesTo())
                    .version(source.getVersion())
                    .status(source.getStatus())
                    .content(source.getContent() != null ? source.getContent().deepCopy() : null)
                    .tenantId(source.getTenantId())
                    .rulesetName(rulesetName)
                    .rulesetVersion(newVersion)
                    .createdBy(createdBy)
                    .createdAt(now)
                    .updatedAt(now)
                    .build();
            ruleRepository.save(copy);
        }

        log.info("Created ruleset version: name={}, version={}, copied {} rules from {}",
                rulesetName, newVersion, existingRules.size(), latest.getVersion());
        return newRuleset;
    }

    // ─── State Transitions ───────────────────────────────────────────────────

    /**
     * Transitions a Ruleset from OPEN → LOCKED.
     * Validates all rules in the ruleset are valid before locking (B5.4).
     */
    @Transactional
    public Ruleset lockRuleset(String rulesetName, String version, String lockedBy) {
        var ruleset = findRuleset(rulesetName, version);

        if (ruleset.getStatus() != RulesetStatus.OPEN) {
            throw new InvalidRulesetTransitionException(ruleset.getStatus(), RulesetStatus.LOCKED);
        }

        // Validate all rules in this ruleset version (B5.4)
        validateAllRules(rulesetName, version);

        var now = Instant.now();
        ruleset.setStatus(RulesetStatus.LOCKED);
        ruleset.setLockedAt(now);
        ruleset.setLockedBy(lockedBy);
        ruleset.setUpdatedAt(now);

        log.info("Locked ruleset: name={}, version={}, by={}", rulesetName, version, lockedBy);
        return rulesetRepository.save(ruleset);
    }

    /**
     * Transitions a Ruleset from LOCKED → AVAILABLE.
     */
    @Transactional
    public Ruleset publishRuleset(String rulesetName, String version, String publishedBy) {
        var ruleset = findRuleset(rulesetName, version);

        if (ruleset.getStatus() != RulesetStatus.LOCKED) {
            throw new InvalidRulesetTransitionException(ruleset.getStatus(), RulesetStatus.AVAILABLE);
        }

        var now = Instant.now();
        ruleset.setStatus(RulesetStatus.AVAILABLE);
        ruleset.setPublishedAt(now);
        ruleset.setPublishedBy(publishedBy);
        ruleset.setUpdatedAt(now);

        log.info("Published ruleset: name={}, version={}, by={}", rulesetName, version, publishedBy);
        return rulesetRepository.save(ruleset);
    }

    // ─── Write Guard ─────────────────────────────────────────────────────────

    /**
     * Ensures the ruleset is OPEN before allowing write operations (B5.2, B5.3).
     * Throws RulesetLockedException if not OPEN.
     */
    public void ensureWritable(String rulesetName, String rulesetVersion) {
        if (rulesetName == null || rulesetName.isBlank()) {
            return; // Rules without ruleset assignment are always writable
        }
        if (rulesetVersion != null) {
            var rulesetOpt = rulesetRepository.findByNameAndVersion(rulesetName, rulesetVersion);
            if (rulesetOpt.isEmpty()) {
                return; // Ruleset not managed — allow write
            }
            var ruleset = rulesetOpt.get();
            if (ruleset.getStatus() != RulesetStatus.OPEN) {
                throw new RulesetLockedException(rulesetName, rulesetVersion, ruleset.getStatus());
            }
        } else {
            // No version specified — check latest version of this ruleset
            var latestOpt = rulesetRepository.findFirstByNameOrderByVersionDesc(rulesetName);
            if (latestOpt.isEmpty()) {
                return; // Ruleset doesn't exist — allow write
            }
            var latest = latestOpt.get();
            if (latest.getStatus() != RulesetStatus.OPEN) {
                throw new RulesetLockedException(rulesetName, latest.getVersion(), latest.getStatus());
            }
        }
    }

    // ─── Add Rule to Ruleset ─────────────────────────────────────────────────

    /**
     * Adds a rule to a ruleset version. Only allowed when the ruleset is OPEN (B5.2).
     */
    @Transactional
    public Rule addRuleToRuleset(String rulesetName, String rulesetVersion, UUID ruleId) {
        ensureWritable(rulesetName, rulesetVersion);

        var rule = ruleRepository.findById(ruleId)
                .orElseThrow(() -> new vn.com.fecredit.bpm.core.exception.RuleNotFoundException(ruleId));

        rule.setRulesetName(rulesetName);
        rule.setRulesetVersion(rulesetVersion);
        rule.setUpdatedAt(Instant.now());

        log.info("Added rule {} to ruleset {}/{}", ruleId, rulesetName, rulesetVersion);
        return ruleRepository.save(rule);
    }

    // ─── Read Operations ─────────────────────────────────────────────────────

    @Transactional(readOnly = true)
    public Ruleset getRuleset(String name, String version) {
        return findRuleset(name, version);
    }

    @Transactional(readOnly = true)
    public List<Ruleset> listRulesets() {
        return rulesetRepository.findAll();
    }

    @Transactional(readOnly = true)
    public List<Ruleset> listVersions(String rulesetName) {
        return rulesetRepository.findByNameOrderByVersionDesc(rulesetName);
    }

    // ─── Internal Helpers ────────────────────────────────────────────────────

    private Ruleset findRuleset(String name, String version) {
        return rulesetRepository.findByNameAndVersion(name, version)
                .orElseThrow(() -> new RulesetNotFoundException(name, version));
    }

    /**
     * Validates all rules in a ruleset version pass content validation (B5.4).
     */
    private void validateAllRules(String rulesetName, String rulesetVersion) {
        var rules = ruleRepository.findByRulesetNameAndRulesetVersion(rulesetName, rulesetVersion);
        List<String> allErrors = new ArrayList<>();

        for (Rule rule : rules) {
            var errors = contentValidator.validate(rule.getRuleType(), rule.getContent());
            if (!errors.isEmpty()) {
                allErrors.add("Rule '%s' (type=%s): %s".formatted(
                        rule.getName(), rule.getRuleType(), String.join(", ", errors)));
            }
        }

        if (!allErrors.isEmpty()) {
            throw new RuleValidationException(allErrors);
        }
    }

    /**
     * Increments the minor segment of a ruleset version in MM.mm format.
     * Example: "01.01" → "01.02", "01.99" → "02.01"
     */
    static String incrementRulesetVersion(String version) {
        if (version == null || version.isBlank()) {
            return INITIAL_VERSION;
        }
        String[] parts = version.split("\\.");
        if (parts.length != 2) {
            return INITIAL_VERSION;
        }
        try {
            int major = Integer.parseInt(parts[0]);
            int minor = Integer.parseInt(parts[1]);
            minor++;
            if (minor > 99) {
                minor = 1;
                major++;
            }
            return "%02d.%02d".formatted(major, minor);
        } catch (NumberFormatException e) {
            return INITIAL_VERSION;
        }
    }
}
