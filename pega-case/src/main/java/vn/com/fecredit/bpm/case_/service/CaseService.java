package vn.com.fecredit.bpm.case_.service;

import com.fasterxml.jackson.databind.JsonNode;
import vn.com.fecredit.bpm.case_.domain.CaseHistory;
import vn.com.fecredit.bpm.case_.domain.CaseInstance;
import vn.com.fecredit.bpm.case_.domain.StageTransition;

import java.util.List;

/**
 * Case Management service interface.
 * Manages the full case lifecycle: New → Open → Pending-{Reason} → Resolved-{Result}.
 */
public interface CaseService {

    CaseInstance createCase(String caseType, JsonNode initialData, String operatorId);

    CaseInstance getCase(String caseId);

    CaseInstance advanceStage(String caseId, StageTransition transition);

    CaseInstance updateCaseData(String caseId, JsonNode patchData);

    CaseInstance resolveCase(String caseId, String resolution);

    List<CaseInstance> getWorklist(String operatorId);

    List<CaseInstance> getWorkbasket(String workQueue);

    List<CaseHistory> getCaseHistory(String caseId);

    CaseInstance createChildCase(String parentCaseId, String caseType, JsonNode initialData, String operatorId);

    CaseInstance adjustUrgency(String caseId, int newUrgency, String operatorId);

    List<CaseInstance> getChildCases(String parentCaseId);

    List<CaseInstance> searchByJsonProperty(String key, String value);

    List<CaseInstance> searchByJsonContains(String jsonFilter);

    List<CaseInstance> getAllCases();

    CaseInstance reopenCase(String caseId);

    void deleteCase(String caseId);
}
