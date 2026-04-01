package vn.com.fecredit.bpm.core.api;

import com.fasterxml.jackson.databind.JsonNode;
import vn.com.fecredit.bpm.core.domain.EditMode;
import vn.com.fecredit.bpm.core.domain.Rule;
import vn.com.fecredit.bpm.core.domain.RuleStatus;

import java.time.Instant;
import java.util.UUID;

/**
 * Response DTO mapping all Rule fields to JSON.
 */
public record RuleResponse(
        UUID id,
        String ruleType,
        String name,
        String appliesTo,
        String version,
        RuleStatus status,
        JsonNode content,
        UUID tenantId,
        String rulesetName,
        String rulesetVersion,
        EditMode editMode,
        String createdBy,
        Instant createdAt,
        Instant updatedAt
) {

    public static RuleResponse from(Rule rule) {
        return new RuleResponse(
                rule.getId(),
                rule.getRuleType(),
                rule.getName(),
                rule.getAppliesTo(),
                rule.getVersion(),
                rule.getStatus(),
                rule.getContent(),
                rule.getTenantId(),
                rule.getRulesetName(),
                rule.getRulesetVersion(),
                rule.getEditMode(),
                rule.getCreatedBy(),
                rule.getCreatedAt(),
                rule.getUpdatedAt()
        );
    }
}
