package vn.com.fecredit.bpm.core.api;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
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
        try {
            Optional<Rule> result = ruleResolver.resolve(
                    request.className(), request.ruleName(), request.ruleType());
            if (result.isEmpty()) {
                throw new ResponseStatusException(HttpStatus.NOT_FOUND,
                        "Rule not found: %s [type=%s, class=%s]".formatted(
                                request.ruleName(), request.ruleType(), request.className()));
            }
            return ResponseEntity.ok(RuleResponse.from(result.get()));
        } catch (ResponseStatusException e) {
            throw e;
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND,
                    "Rule not found: %s [type=%s, class=%s]".formatted(
                            request.ruleName(), request.ruleType(), request.className()));
        }
    }

    public record ResolveRequest(
            @NotBlank String className,
            @NotBlank String ruleName,
            @NotBlank String ruleType
    ) {}
}
