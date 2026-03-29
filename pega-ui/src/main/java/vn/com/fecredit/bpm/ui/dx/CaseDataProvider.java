package vn.com.fecredit.bpm.ui.dx;

import java.util.Map;
import java.util.Optional;

/**
 * Abstraction for accessing case data without direct dependency on pega-case.
 * Implemented by pega-app or pega-case and injected at runtime.
 */
public interface CaseDataProvider {

    Optional<Map<String, Object>> getCaseData(String caseId);

    void updateCaseData(String caseId, Map<String, Object> data);

    Optional<String> getCaseType(String caseId);
}
