package vn.com.fecredit.bpm.core.exception;

import java.util.UUID;

public class RuleNotFoundException extends RuntimeException {

    public RuleNotFoundException(UUID id) {
        super("Rule not found: " + id);
    }

    public RuleNotFoundException(String message) {
        super(message);
    }
}
