package vn.com.fecredit.bpm.core.api;

import com.fasterxml.jackson.databind.JsonNode;
import jakarta.validation.constraints.NotNull;

/**
 * Request DTO for updating a Rule (creates new version per A1.5).
 */
public record UpdateRuleRequest(
        @NotNull JsonNode content
) {}
