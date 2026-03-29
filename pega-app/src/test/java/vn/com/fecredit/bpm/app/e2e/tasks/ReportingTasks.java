package vn.com.fecredit.bpm.app.e2e.tasks;

import net.serenitybdd.screenplay.Task;
import net.serenitybdd.screenplay.rest.interactions.*;
import io.restassured.http.ContentType;

public class ReportingTasks {

    // Dashboard
    public static Task getSLAMetrics() {
        return Task.where("{0} gets SLA metrics",
                Get.resource("/api/dashboard/sla")
        );
    }
    
    public static Task getDashboardStats() {
        return Task.where("{0} gets dashboard statistics",
                Get.resource("/api/dashboard/stats")
        );
    }
    
    public static Task getRecentActivity() {
        return Task.where("{0} gets recent activity",
                Get.resource("/api/dashboard/activity")
        );
    }

    // Reports (CRUD)
    public static Task listReports() {
        return Task.where("{0} lists all reports",
                Get.resource("/api/reports")
        );
    }
    
    public static Task getAllReports() {
        return listReports();
    }

    public static Task createReport(String json) {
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

        return Task.where("{0} creates a report with context: " + json,
                Post.to("/api/reports")
                        .with(request -> request.contentType(ContentType.JSON).body(effectiveJson))
        );
    }

    public static Task runReport(Long id) {
        return Task.where("{0} runs report " + id,
                Get.resource("/api/reports/" + id + "/run")
        );
    }
    
    public static Task exportReport(Long id, String format) {
        return Task.where("{0} exports report " + id + " to " + format,
                Get.resource("/api/reports/" + id + "/export")
                        .with(request -> request.queryParam("format", format))
        );
    }
    
    public static Task getReportDefinition(Long id) {
        return Task.where("{0} gets definition for report " + id,
                Get.resource("/api/reports/" + id)
        );
    }
    
    public static Task updateReportFilter(Long id, String filter) {
        String json = String.format("{\"filter\":\"%s\"}", filter);
        return Task.where("{0} updates report " + id + " filter",
                Put.to("/api/reports/" + id + "/filter")
                        .with(request -> request.contentType(ContentType.JSON).body(json))
        );
    }
    
    public static Task deleteReport(Long id) {
        return Task.where("{0} deletes report " + id,
                Delete.from("/api/reports/" + id)
        );
    }
}
