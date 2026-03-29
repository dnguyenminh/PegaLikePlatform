package vn.com.fecredit.bpm.devops.domain;

import java.util.List;
import java.util.Map;

/**
 * Rule Test Case definition (GAP-L5).
 * Allows automated testing of individual rules with predefined inputs and expected outputs.
 * Corresponds to Rule-RuleTest-Case in Pega Infinity '25.
 */
public record RuleTestCase(
    String testName,
    String ruleType,            // e.g., "Rule-Declare-DecisionTable"
    String ruleName,            // name of the rule to test
    String appliesTo,           // class context
    Map<String, Object> inputs, // input property values
    Map<String, Object> expectedOutputs, // expected result values
    String description
) {

    /**
     * Result of executing a single test case.
     */
    public record TestResult(
        String testName,
        String ruleName,
        boolean passed,
        Map<String, Object> actualOutputs,
        List<String> mismatches,
        long executionMs
    ) {}
}
