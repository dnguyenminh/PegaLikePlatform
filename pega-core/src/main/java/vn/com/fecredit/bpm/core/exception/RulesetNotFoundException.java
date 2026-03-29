package vn.com.fecredit.bpm.core.exception;

/**
 * Thrown when a Ruleset or Ruleset Version is not found.
 */
public class RulesetNotFoundException extends RuntimeException {

    public RulesetNotFoundException(String name) {
        super("Ruleset not found: " + name);
    }

    public RulesetNotFoundException(String name, String version) {
        super("Ruleset '%s' version '%s' not found".formatted(name, version));
    }
}
