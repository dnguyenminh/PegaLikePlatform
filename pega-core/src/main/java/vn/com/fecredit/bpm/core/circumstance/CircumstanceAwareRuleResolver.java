package vn.com.fecredit.bpm.core.circumstance;

import com.fasterxml.jackson.databind.JsonNode;
import org.springframework.stereotype.Component;
import vn.com.fecredit.bpm.core.core.rule.BaseRule;
import vn.com.fecredit.bpm.core.domain.ResolutionContext;

import java.util.Comparator;
import java.util.List;
import java.util.Optional;

/**
 * Integrates CircumstanceEvaluator into Rule Resolution (step 2.5).
 * After Pattern Inheritance finds multiple matching rules,
 * this filters by circumstance match and sorts by priority then specificity.
 *
 * Priority: Template (3) > Property (2) > Date (1) > No circumstance (0).
 */
@Component
public class CircumstanceAwareRuleResolver {

    /**
     * Filter and rank candidate rules by circumstance match.
     * If no circumstance rules match, returns the first (default) candidate.
     */
    public <T extends BaseRule> Optional<T> selectBestMatch(
            List<T> candidates,
            List<CircumstanceEvaluator> circumstances,
            ResolutionContext context
    ) {
        if (candidates == null || candidates.isEmpty()) {
            return Optional.empty();
        }
        if (circumstances == null || circumstances.isEmpty()) {
            return Optional.of(candidates.getFirst());
        }

        // Find candidates whose circumstance matches
        record Scored<R>(R rule, int priority) {}

        List<Scored<T>> scored = candidates.stream()
                .flatMap(rule -> circumstances.stream()
                        .filter(c -> c.matches(context, ruleContent(rule)))
                        .max(Comparator.comparingInt(CircumstanceEvaluator::priority))
                        .map(c -> new Scored<>(rule, c.priority()))
                        .stream())
                .sorted(Comparator.comparingInt(Scored<T>::priority).reversed())
                .toList();

        if (!scored.isEmpty()) {
            return Optional.of(scored.getFirst().rule());
        }
        // Fallback: return first candidate (no circumstance match)
        return Optional.of(candidates.getFirst());
    }

    private JsonNode ruleContent(BaseRule rule) {
        try {
            var method = rule.getClass().getMethod("getContent");
            return (JsonNode) method.invoke(rule);
        } catch (Exception e) {
            return null;
        }
    }
}
