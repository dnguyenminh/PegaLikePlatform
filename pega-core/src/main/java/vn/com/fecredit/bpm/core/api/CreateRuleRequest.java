package vn.com.fecredit.bpm.core.api;

import com.fasterxml.jackson.databind.JsonNode;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.util.UUID;

/**
 * Request DTO for creating a new Rule.
 */
public record CreateRuleRequest(
        @NotBlank String ruleType,
        @NotBlank String name,
        @NotBlank String appliesTo,
        @NotNull JsonNode content,
        UUID tenantId,
        String rulesetName,
        String status
) {}
