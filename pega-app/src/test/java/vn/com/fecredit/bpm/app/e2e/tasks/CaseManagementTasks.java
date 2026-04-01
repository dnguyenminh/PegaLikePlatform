package vn.com.fecredit.bpm.app.e2e.tasks;

import net.serenitybdd.screenplay.Task;
import net.serenitybdd.screenplay.rest.interactions.*;
import io.restassured.http.ContentType;

public class CaseManagementTasks {

    public static Task getAllCases() {
        return Task.where("{0} gets all cases",
                Get.resource("/api/v1/cases")
        );
    }

    public static Task getCaseTypes() {
        return Task.where("{0} gets all case types",
                Get.resource("/api/v1/rules?ruleType=Rule-Obj-CaseType")
        );
    }

    public static Task createCaseInstance(Long typeId, String operatorId, String initialDataJson) {
        String body = String.format(
                "{\"caseType\":\"Work-Loan-PersonalLoan\", \"operatorId\":\"%s\", \"initialData\":%s}",
                operatorId, initialDataJson);
        return Task.where("{0} creates a case instance",
                Post.to("/api/v1/cases")
                        .with(request -> request.contentType(ContentType.JSON).body(body))
        );
    }

    public static Task getCaseDetails(String caseId) {
        return Task.where("{0} gets details for case " + caseId,
                Get.resource("/api/v1/cases/" + caseId)
        );
    }

    public static Task advanceCase(String caseId, String nextStage, String operatorId) {
        String body = String.format("{\"type\":\"AUTO_ADVANCE\",\"nextStage\":\"%s\"}", nextStage);
        return Task.where("{0} advances case " + caseId + " to " + nextStage,
                Post.to("/api/v1/cases/" + caseId + "/advance")
                        .with(request -> request.contentType(ContentType.JSON).body(body))
        );
    }

    public static Task resolveCase(String caseId, String resolution, String operatorId) {
        String body = String.format("{\"resolution\":\"%s\"}", resolution);
        return Task.where("{0} resolves case " + caseId + " as " + resolution,
                Post.to("/api/v1/cases/" + caseId + "/resolve")
                        .with(request -> request.contentType(ContentType.JSON).body(body))
        );
    }

    public static Task escalateCase(String caseId, String escalateTo, String reason, int urgency, String operatorId) {
        String body = String.format("{\"urgency\":%d, \"operatorId\":\"%s\"}", urgency, operatorId);
        return Task.where("{0} escalates case " + caseId,
                Patch.to("/api/v1/cases/" + caseId + "/urgency")
                        .with(request -> request.contentType(ContentType.JSON).body(body))
        );
    }

    public static Task createCaseType(String json) {
        // Extract PrimaryPage if present, wrap as Rule-Obj-CaseType
        com.fasterxml.jackson.databind.ObjectMapper mapper = new com.fasterxml.jackson.databind.ObjectMapper();
        String effectiveJson = json;
        try {
            var contextMap = mapper.readValue(json,
                    new com.fasterxml.jackson.core.type.TypeReference<java.util.Map<String, Object>>() {});
            Object primary = contextMap.get("PrimaryPage");
            if (primary instanceof java.util.Map) {
                var primaryMap = (java.util.Map<String,Object>) primary;
                var ruleBody = new java.util.LinkedHashMap<String, Object>();
                ruleBody.put("ruleType", "Rule-Obj-CaseType");
                ruleBody.put("name", String.valueOf(primaryMap.getOrDefault("name", "TestCaseType")));
                ruleBody.put("appliesTo", "Work-Loan");
                // Ensure content has required 'stages' field
                if (!primaryMap.containsKey("stages")) {
                    primaryMap.put("stages", java.util.List.of());
                }
                ruleBody.put("content", primary);
                effectiveJson = mapper.writeValueAsString(ruleBody);
            }
        } catch (Exception ignored) {}

        final String body = effectiveJson;
        return Task.where("{0} creates a case type",
                Post.to("/api/v1/rules")
                        .with(request -> request.contentType(ContentType.JSON).body(body))
        );
    }

    public static Task getCaseHistory(String caseId) {
        return Task.where("{0} gets history for case " + caseId,
                Get.resource("/api/v1/cases/" + caseId + "/history")
        );
    }

    public static Task getWorklist(String operatorId) {
        return Task.where("{0} gets worklist for " + operatorId,
                Get.resource("/api/v1/worklist?operatorId=" + operatorId)
        );
    }

    public static Task assignCase(String caseId, String operatorId) {
        String body = String.format("{\"targetOperatorId\":\"%s\"}", operatorId);
        return Task.where("{0} assigns case " + caseId + " to " + operatorId,
                Post.to("/api/v1/assignments/latest/delegate")
                        .with(request -> request.contentType(ContentType.JSON).body(body))
        );
    }

    public static Task getWorkbaskets() {
        return Task.where("{0} gets workbaskets",
                Get.resource("/api/v1/workbaskets/DefaultBasket")
        );
    }

    public static Task getWorkbasketItems(String basketName) {
        return Task.where("{0} gets items for workbasket " + basketName,
                Get.resource("/api/v1/workbaskets/" + basketName)
        );
    }

    public static Task updateCase(String caseId, String json) {
        // Extract PrimaryPage if present
        com.fasterxml.jackson.databind.ObjectMapper mapper = new com.fasterxml.jackson.databind.ObjectMapper();
        String effectiveJson = json;
        try {
            var contextMap = mapper.readValue(json,
                    new com.fasterxml.jackson.core.type.TypeReference<java.util.Map<String, Object>>() {});
            if (contextMap.containsKey("PrimaryPage")) {
                effectiveJson = mapper.writeValueAsString(contextMap.get("PrimaryPage"));
            }
        } catch (Exception ignored) {}

        final String body = effectiveJson;
        return Task.where("{0} updates case " + caseId,
                Patch.to("/api/v1/cases/" + caseId + "/data")
                        .with(request -> request.contentType(ContentType.JSON).body(body))
        );
    }

    public static Task deleteCase(String caseId) {
        return Task.where("{0} deletes case " + caseId,
                Delete.from("/api/v1/cases/" + caseId)
        );
    }
}
