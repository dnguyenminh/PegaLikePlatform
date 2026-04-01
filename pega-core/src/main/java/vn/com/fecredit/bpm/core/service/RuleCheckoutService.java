package vn.com.fecredit.bpm.core.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import vn.com.fecredit.bpm.core.domain.*;
import vn.com.fecredit.bpm.core.exception.BpmConflictException;
import vn.com.fecredit.bpm.core.exception.RuleNotFoundException;
import vn.com.fecredit.bpm.core.repository.RuleRepository;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class RuleCheckoutService {

    private final RuleRepository ruleRepository;
    private final RulesetService rulesetService;
    private final RuleResolver ruleResolver;

    private static final String PERSONAL_SUFFIX = ":PERSONAL";

    /**
     * Checkout a rule. STANDARD locks the original; PRIVATE creates a personal copy without locking.
     */
    @Transactional
    public Rule checkout(UUID ruleId, EditMode mode, String operatorId, String branchName) {
        Rule original = ruleRepository.findById(ruleId)
                .orElseThrow(() -> new RuleNotFoundException(ruleId));

        if (mode == EditMode.STANDARD) {
            if (original.getRulesetName() != null) {
                rulesetService.ensureWritable(original.getRulesetName(), null);
            }
            if (original.getCheckoutBy() != null && !original.getCheckoutBy().equals(operatorId)) {
                throw new BpmConflictException("BPM-4090",
                        "Rule already checked out by " + original.getCheckoutBy());
            }
        }

        String personalRuleset = mode == EditMode.BRANCH && branchName != null
                ? branchName
                : operatorId + PERSONAL_SUFFIX;
        Rule copy = Rule.builder()
                .id(UUID.randomUUID())
                .ruleType(original.getRuleType())
                .name(original.getName())
                .appliesTo(original.getAppliesTo())
                .version(original.getVersion())
                .status(RuleStatus.DRAFT)
                .content(original.getContent() != null ? original.getContent().deepCopy() : null)
                .tenantId(original.getTenantId())
                .rulesetName(personalRuleset)
                .rulesetVersion(original.getRulesetVersion())
                .createdBy(operatorId)
                .createdAt(Instant.now())
                .updatedAt(Instant.now())
                .checkoutBy(operatorId)
                .checkoutAt(Instant.now())
                .editMode(mode)
                .build();
        ruleRepository.save(copy);

        if (mode == EditMode.STANDARD) {
            original.setStatus(RuleStatus.CHECKED_OUT);
            original.setCheckoutBy(operatorId);
            original.setCheckoutAt(Instant.now());
            original.setEditMode(EditMode.STANDARD);
            ruleRepository.save(original);
        }

        ruleResolver.invalidateCache(original.getAppliesTo(), original.getName(), original.getRuleType());
        log.info("{} checkout rule {}:{} by {}", mode, original.getName(), original.getRuleType(), operatorId);
        return copy;
    }

    /**
     * Check in a rule from personal ruleset to destination.
     */
    @Transactional
    public Rule checkin(UUID ruleId, CheckinRequest request, String operatorId) {
        Rule copy = ruleRepository.findById(ruleId)
                .orElseThrow(() -> new RuleNotFoundException(ruleId));

        if (!operatorId.equals(copy.getCheckoutBy())) {
            throw new BpmConflictException("BPM-4092", "Only the checkout operator can check in");
        }

        EditMode mode = copy.getEditMode();

        // For private edits: detect conflicts with original
        if (mode == EditMode.PRIVATE) {
            ruleRepository.findOriginals(copy.getRuleType(), copy.getName(), copy.getAppliesTo())
                    .stream().findFirst()
                    .ifPresent(original -> {
                        if (original.getUpdatedAt() != null
                                && copy.getCheckoutAt() != null
                                && original.getUpdatedAt().isAfter(copy.getCheckoutAt())) {
                            throw new BpmConflictException("BPM-4091",
                                    "Rule modified since your private edit. Review before check-in.");
                        }
                    });
        }

        String destRuleset = switch (request.destination()) {
            case RULESET -> {
                rulesetService.ensureWritable(request.rulesetName(), null);
                yield request.rulesetName();
            }
            case BRANCH -> request.branchName();
        };

        copy.setRulesetName(destRuleset);
        copy.setRulesetVersion(request.rulesetVersion());
        copy.setStatus(RuleStatus.CHECKED_IN);
        copy.setCheckoutBy(null);
        copy.setCheckoutAt(null);
        copy.setEditMode(null);
        copy.setUpdatedAt(Instant.now());
        ruleRepository.save(copy);

        // For STANDARD: unlock original
        if (mode == EditMode.STANDARD) {
            unlockOriginal(copy);
        }

        ruleResolver.invalidateCache(copy.getAppliesTo(), copy.getName(), copy.getRuleType());
        log.info("Checked in rule {}:{} to {} by {}", copy.getName(), copy.getRuleType(), destRuleset, operatorId);
        return copy;
    }

    /**
     * Discard checkout — delete personal copy, unlock original if standard.
     */
    @Transactional
    public void discard(UUID ruleId, String operatorId) {
        Rule copy = ruleRepository.findById(ruleId)
                .orElseThrow(() -> new RuleNotFoundException(ruleId));

        if (!operatorId.equals(copy.getCheckoutBy())) {
            throw new BpmConflictException("BPM-4093", "Only the checkout operator can discard");
        }

        EditMode mode = copy.getEditMode();
        String appliesTo = copy.getAppliesTo();
        String name = copy.getName();
        String ruleType = copy.getRuleType();

        ruleRepository.delete(copy);

        if (mode == EditMode.STANDARD) {
            ruleRepository.findOriginals(ruleType, name, appliesTo)
                    .stream()
                    .filter(r -> operatorId.equals(r.getCheckoutBy()))
                    .findFirst()
                    .ifPresent(original -> {
                        original.setStatus(RuleStatus.AVAILABLE);
                        original.setCheckoutBy(null);
                        original.setCheckoutAt(null);
                        original.setEditMode(null);
                        ruleRepository.save(original);
                    });
        }

        ruleResolver.invalidateCache(appliesTo, name, ruleType);
        log.info("Discarded {} checkout for rule {}:{} by {}", mode, name, ruleType, operatorId);
    }

    @Transactional(readOnly = true)
    public List<Rule> getMyCheckouts(String operatorId) {
        return ruleRepository.findByCheckoutBy(operatorId);
    }

    /**
     * Bulk check-in: standard checkouts only (not private edits per Pega spec).
     */
    @Transactional
    public int bulkCheckin(List<UUID> ruleIds, CheckinRequest request, String operatorId) {
        int count = 0;
        for (UUID ruleId : ruleIds) {
            Rule copy = ruleRepository.findById(ruleId).orElse(null);
            if (copy == null || !operatorId.equals(copy.getCheckoutBy())) continue;
            if (copy.getEditMode() != EditMode.STANDARD) {
                log.warn("Skipping non-standard checkout {} in bulk checkin", ruleId);
                continue;
            }
            checkin(ruleId, request, operatorId);
            count++;
        }
        return count;
    }

    private void unlockOriginal(Rule copy) {
        ruleRepository.findOriginals(copy.getRuleType(), copy.getName(), copy.getAppliesTo())
                .stream()
                .filter(r -> r.getStatus() == RuleStatus.CHECKED_OUT)
                .findFirst()
                .ifPresent(original -> {
             original.setStatus(RuleStatus.AVAILABLE);
             original.setCheckoutBy(null);
             original.setCheckoutAt(null);
             original.setEditMode(null);
             ruleRepository.save(original);
         });
    }
}
