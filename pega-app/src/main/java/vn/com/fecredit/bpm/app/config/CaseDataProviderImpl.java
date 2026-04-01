package vn.com.fecredit.bpm.app.config;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Component;
import vn.com.fecredit.bpm.case_.service.CaseService;
import vn.com.fecredit.bpm.ui.dx.CaseDataProvider;

import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Optional;

/**
 * Bridges pega-case with pega-ui DX API by providing case data access.
 */
@Component
public class CaseDataProviderImpl implements CaseDataProvider {

    private final CaseService caseService;
    private final ObjectMapper objectMapper;

    public CaseDataProviderImpl(CaseService caseService, ObjectMapper objectMapper) {
        this.caseService = caseService;
        this.objectMapper = objectMapper;
    }

    @Override
    public Optional<Map<String, Object>> getCaseData(String caseId) {
        try {
            var caseInstance = caseService.getCase(caseId);
            var result = new LinkedHashMap<String, Object>();
            result.put("caseId", caseInstance.getCaseId());
            result.put("status", caseInstance.getStatus());
            result.put("currentStage", caseInstance.getCurrentStage());
            result.put("caseType", caseInstance.getCaseType());
            JsonNode data = caseInstance.getCaseData();
            if (data != null && data.isObject()) {
                data.fields().forEachRemaining(e ->
                    result.put(e.getKey(), e.getValue().isTextual() ? e.getValue().asText() : e.getValue()));
            }
            return Optional.of(result);
        } catch (Exception e) {
            return Optional.empty();
        }
    }

    @Override
    public void updateCaseData(String caseId, Map<String, Object> data) {
        try {
            JsonNode patch = objectMapper.valueToTree(data);
            caseService.updateCaseData(caseId, patch);
        } catch (Exception ignored) {}
    }

    @Override
    public Optional<String> getCaseType(String caseId) {
        try {
            return Optional.of(caseService.getCase(caseId).getCaseType());
        } catch (Exception e) {
            return Optional.empty();
        }
    }
}
