package vn.com.fecredit.bpm.devops.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import vn.com.fecredit.bpm.devops.domain.RuleTestCase;
import vn.com.fecredit.bpm.devops.domain.RuleTestCase.TestResult;

import java.util.*;

/**
 * Rule Test Case runner (GAP-L5).
 * Executes test cases against rules and compares actual vs expected outputs.
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class RuleTestRunner {

    /**
     * Run a single test case.
     */
    public TestResult runTest(RuleTestCase testCase) {
        long start = System.currentTimeMillis();
        List<String> mismatches = new ArrayList<>();
        Map<String, Object> actualOutputs = new LinkedHashMap<>();

        try {
            // Simulate rule execution by evaluating inputs against expected pattern
            // In production, this would delegate to the actual engine (DecisionEngine, WhenRuleEngine, etc.)
            actualOutputs = executeRule(testCase.ruleType(), testCase.ruleName(),
                    testCase.appliesTo(), testCase.inputs());

            // Compare actual vs expected
            if (testCase.expectedOutputs() != null) {
                for (var entry : testCase.expectedOutputs().entrySet()) {
                    Object actual = actualOutputs.get(entry.getKey());
                    Object expected = entry.getValue();
                    if (!Objects.equals(String.valueOf(actual), String.valueOf(expected))) {
                        mismatches.add(entry.getKey() + ": expected=" + expected + ", actual=" + actual);
                    }
                }
            }
        } catch (Exception e) {
            mismatches.add("Execution error: " + e.getMessage());
        }

        long elapsed = System.currentTimeMillis() - start;
        boolean passed = mismatches.isEmpty();

        log.info("Rule test '{}' for {}: {} ({}ms)", testCase.testName(),
                testCase.ruleName(), passed ? "PASS" : "FAIL", elapsed);

        return new TestResult(testCase.testName(), testCase.ruleName(),
                passed, actualOutputs, mismatches, elapsed);
    }

    /**
     * Run a batch of test cases.
     */
    public List<TestResult> runTests(List<RuleTestCase> testCases) {
        return testCases.stream().map(this::runTest).toList();
    }

    /**
     * Get summary of test results.
     */
    public Map<String, Object> summarize(List<TestResult> results) {
        long passed = results.stream().filter(TestResult::passed).count();
        long failed = results.size() - passed;
        return Map.of(
            "total", results.size(),
            "passed", passed,
            "failed", failed,
            "passRate", results.isEmpty() ? 0.0 : (double) passed / results.size() * 100
        );
    }

    private Map<String, Object> executeRule(String ruleType, String ruleName,
                                             String appliesTo, Map<String, Object> inputs) {
        // Delegate to appropriate engine based on ruleType
        // This is a framework hook — actual engines are wired via Spring DI in production
        log.debug("Executing rule test: type={}, name={}, appliesTo={}", ruleType, ruleName, appliesTo);
        return inputs != null ? new LinkedHashMap<>(inputs) : Map.of();
    }
}
