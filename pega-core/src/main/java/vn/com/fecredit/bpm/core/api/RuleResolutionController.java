package vn.com.fecredit.bpm.core.api;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import vn.com.fecredit.bpm.core.domain.Rule;
import vn.com.fecredit.bpm.core.service.RuleResolver;

import java.util.Optional;

/**
 * REST endpoint for Rule Resolution (B4.1).
 * POST /api/v1/rules/resolve
 */
@RestController
@RequestMapping("/api/v1/rules")
@RequiredArgsConstructor
public class RuleResolutionController {

    private final RuleResolver ruleResolver;

    /**
     * Resolve a rule using the Situational Layer Cake algorithm.
     */
    @PostMapping("/resolve")
    public ResponseEntity<RuleResponse> resolveRule(@Valid @RequestBody ResolveRequest request) {
        Optional<Rule> result = ruleResolver.resolve(
                request.className(), request.ruleName(), request.ruleType());
        return result
                .map(rule -> ResponseEntity.ok(RuleResponse.from(rule)))
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    public record ResolveRequest(
            @NotBlank String className,
            @NotBlank String ruleName,
            @NotBlank String ruleType
    ) {}
}
