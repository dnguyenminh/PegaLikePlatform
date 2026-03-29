package vn.com.fecredit.bpm.security.domain;

import java.util.Set;

/**
 * Utility for ABAC condition comparison operators.
 */
public final class ComparisonUtils {

    private ComparisonUtils() {}

    public static boolean compare(String actual, String operator, String expected) {
        if (actual == null) return false;
        return switch (operator.toUpperCase()) {
            case "==", "EQUALS" -> actual.equals(expected);
            case "!=", "NOT_EQUALS" -> !actual.equals(expected);
            case ">=", "GTE" -> actual.compareTo(expected) >= 0;
            case "<=", "LTE" -> actual.compareTo(expected) <= 0;
            case ">", "GT" -> actual.compareTo(expected) > 0;
            case "<", "LT" -> actual.compareTo(expected) < 0;
            case "IN" -> Set.of(expected.split(",")).contains(actual);
            case "CONTAINS" -> actual.contains(expected);
            default -> false;
        };
    }
}
