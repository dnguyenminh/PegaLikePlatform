package vn.com.fecredit.bpm.decision.domain.rules;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class RuleEvaluationRequest {
    private String ruleName;
    private String ruleType; // e.g., Rule-Declare-DecisionTable, Rule-Obj-When, Rule-Obj-CaseType, etc.
    private String className;
    private String circumstance;
    private EvaluationContext context;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class EvaluationContext {
        private String pageName; // e.g., "pyWorkPage"
        private String stepPage; // e.g., ".Customer" or ".Loans(1)"
        private Map<String, Object> data; // The actual property values (Clipboard Page)
    }
}
