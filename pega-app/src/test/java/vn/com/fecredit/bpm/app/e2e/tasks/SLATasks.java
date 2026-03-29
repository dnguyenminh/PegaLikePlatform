package vn.com.fecredit.bpm.app.e2e.tasks;

import net.serenitybdd.screenplay.Task;
import net.serenitybdd.screenplay.rest.interactions.*;
import io.restassured.http.ContentType;

public class SLATasks {

    public static Task createSLA(String json) {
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

        return Task.where("{0} creates an SLA with context: " + json,
                Post.to("/api/v1/sla")
                        .with(request -> request.contentType(ContentType.JSON).body(effectiveJson))
        );
    }

    public static Task listSLAs() {
        return Task.where("{0} lists all SLAs",
                Get.resource("/api/v1/sla")
        );
    }

    public static Task calculateMilestones(Long id, String startTime) {
        return Task.where("{0} calculates milestones for SLA " + id,
                Get.resource("/api/v1/sla/" + id + "/milestones")
                        .with(request -> request.queryParam("startTime", startTime))
        );
    }

    public static Task checkSLAStatus(Long id, String startTime, String currentTime) {
        return Task.where("{0} checks status for SLA " + id,
                Get.resource("/api/v1/sla/" + id + "/status")
                        .with(request -> request.queryParam("startTime", startTime)
                                                .queryParam("currentTime", currentTime))
        );
    }
    
    public static Task updateSLA(Long id, int goal, int deadline) {
        String json = String.format("{\"goalDays\":%d, \"deadlineDays\":%d}", goal, deadline);
        return Task.where("{0} updates SLA " + id,
                Put.to("/api/v1/sla/" + id)
                        .with(request -> request.contentType(ContentType.JSON).body(json))
        );
    }
    
    public static Task listOverdueItems(Long id) {
        return Task.where("{0} lists overdue items for SLA " + id,
                Get.resource("/api/v1/sla/" + id + "/overdue")
        );
    }
    
    public static Task deleteSLA(Long id) {
        return Task.where("{0} deletes SLA " + id,
                Delete.from("/api/v1/sla/" + id)
        );
    }
}
