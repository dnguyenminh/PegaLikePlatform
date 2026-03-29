package vn.com.fecredit.bpm.app.e2e.tasks;

import net.serenitybdd.screenplay.Task;
import net.serenitybdd.screenplay.rest.interactions.*;
import io.restassured.http.ContentType;

public class CaseManagementTasks {

    public static Task getAllCases() {
        return Task.where("{0} gets all cases",
                Get.resource("/api/v1/cases/open")
        );
    }

    public static Task getCaseTypes() {
        return Task.where("{0} gets all case types",
                Get.resource("/api/v1/cases/types")
        );
    }

    public static Task createCaseInstance(Long typeId, String operatorId, String initialDataJson) {
        String body = String.format("{\"caseTypeId\":%d, \"operatorId\":\"%s\", \"initialData\":%s}", typeId, operatorId, initialDataJson);
        return Task.where("{0} creates a case instance for type " + typeId,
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
        String body = String.format("{\"nextStage\":\"%s\", \"operatorId\":\"%s\"}", nextStage, operatorId);
        return Task.where("{0} advances case " + caseId + " to " + nextStage,
                Put.to("/api/v1/cases/" + caseId + "/advance")
                        .with(request -> request.contentType(ContentType.JSON).body(body))
        );
    }

    public static Task resolveCase(String caseId, String resolution, String operatorId) {
        String body = String.format("{\"resolution\":\"%s\", \"operatorId\":\"%s\"}", resolution, operatorId);
        return Task.where("{0} resolves case " + caseId + " as " + resolution,
                Put.to("/api/v1/cases/" + caseId + "/resolve")
                        .with(request -> request.contentType(ContentType.JSON).body(body))
        );
    }

    public static Task escalateCase(String caseId, String escalateTo, String reason, int urgency, String operatorId) {
        String body = String.format("{\"escalateTo\":\"%s\", \"reason\":\"%s\", \"urgencyIncrease\":%d, \"operatorId\":\"%s\"}", escalateTo, reason, urgency, operatorId);
        return Task.where("{0} escalates case " + caseId,
                Put.to("/api/v1/cases/" + caseId + "/escalate")
                        .with(request -> request.contentType(ContentType.JSON).body(body))
        );
    }

    public static Task createCaseType(String json) {
        // Support both raw JSON and categorized "Full Context" (PrimaryPage)
        com.fasterxml.jackson.databind.ObjectMapper mapper = new com.fasterxml.jackson.databind.ObjectMapper();
        String tempJson = json;
        try {
            java.util.Map<String, Object> contextMap = mapper.readValue(json, new com.fasterxml.jackson.core.type.TypeReference<java.util.Map<String, Object>>() {});
            if (contextMap.containsKey("PrimaryPage") && contextMap.get("PrimaryPage") instanceof java.util.Map) {
                tempJson = mapper.writeValueAsString(contextMap.get("PrimaryPage"));
            }
        } catch (Exception e) {
            // Fallback to raw json
        }
        
        final String effectiveJson = tempJson;

        return Task.where("{0} creates a case type with context: " + json,
                Post.to("/api/v1/cases/types")
                        .with(request -> request.contentType(ContentType.JSON).body(effectiveJson))
        );
    }

    public static Task getCaseHistory(String caseId) {
        return Task.where("{0} gets history for case " + caseId,
                Get.resource("/api/v1/cases/" + caseId + "/history")
        );
    }

    public static Task getWorklist(String operatorId) {
        return Task.where("{0} gets worklist for " + operatorId,
                Get.resource("/api/v1/cases/worklist/" + operatorId)
        );
    }

    public static Task assignCase(String caseId, String operatorId) {
        return Task.where("{0} assigns case " + caseId + " to " + operatorId,
                Put.to("/api/v1/cases/" + caseId + "/assign")
                        .with(request -> request.queryParam("operatorId", operatorId))
        );
    }

    public static Task getWorkbaskets() {
        return Task.where("{0} gets workbaskets",
                Get.resource("/api/v1/cases/workbaskets")
        );
    }

    public static Task getWorkbasketItems(String basketName) {
        return Task.where("{0} gets items for workbasket " + basketName,
                Get.resource("/api/v1/cases/workbasket/" + basketName)
        );
    }

    public static Task updateCase(String caseId, String json) {
        // Support both raw JSON and categorized "Full Context" (PrimaryPage)
        com.fasterxml.jackson.databind.ObjectMapper mapper = new com.fasterxml.jackson.databind.ObjectMapper();
        String tempJson = json;
        try {
            java.util.Map<String, Object> contextMap = mapper.readValue(json, new com.fasterxml.jackson.core.type.TypeReference<java.util.Map<String, Object>>() {});
            if (contextMap.containsKey("PrimaryPage") && contextMap.get("PrimaryPage") instanceof java.util.Map) {
                tempJson = mapper.writeValueAsString(contextMap.get("PrimaryPage"));
            }
        } catch (Exception e) {
            // Fallback to raw json
        }
        
        final String effectiveJson = tempJson;

        return Task.where("{0} updates case " + caseId + " with context: " + json,
                Put.to("/api/v1/cases/" + caseId)
                        .with(request -> request.contentType(ContentType.JSON).body(effectiveJson))
        );
    }

    public static Task deleteCase(String caseId) {
        return Task.where("{0} deletes case " + caseId,
                Delete.from("/api/v1/cases/" + caseId)
        );
    }
}
