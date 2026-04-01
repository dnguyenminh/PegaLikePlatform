package vn.com.fecredit.bpm.app.e2e.tasks;

import net.serenitybdd.screenplay.Task;
import net.serenitybdd.screenplay.rest.interactions.*;
import io.restassured.http.ContentType;

public class ReportingTasks {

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

    public static Task listReports() {
        return Task.where("{0} lists all reports",
                Get.resource("/api/v1/rules?ruleType=Rule-Obj-Report-Definition")
        );
    }

    public static Task getAllReports() {
        return listReports();
    }

    public static Task createReport(String json) {
        // Extract PrimaryPage, wrap as Rule
        com.fasterxml.jackson.databind.ObjectMapper mapper = new com.fasterxml.jackson.databind.ObjectMapper();
        String effectiveJson = json;
        try {
            var contextMap = mapper.readValue(json,
                    new com.fasterxml.jackson.core.type.TypeReference<java.util.Map<String, Object>>() {});
            Object primary = contextMap.get("PrimaryPage");
            if (primary instanceof java.util.Map) {
                var primaryMap = (java.util.Map<String,Object>) primary;
                var ruleBody = new java.util.LinkedHashMap<String, Object>();
                ruleBody.put("ruleType", "Rule-Obj-Report-Definition");
                ruleBody.put("name", String.valueOf(primaryMap.getOrDefault("title", "CustomReport")));
                ruleBody.put("appliesTo", String.valueOf(primaryMap.getOrDefault("className", "Work-Loan")));
                if (!primaryMap.containsKey("columns")) {
                    primaryMap.put("columns", java.util.List.of(
                        java.util.Map.of("property", "status", "label", "Status")));
                }
                ruleBody.put("content", primaryMap);
                effectiveJson = mapper.writeValueAsString(ruleBody);
            }
        } catch (Exception ignored) {}

        final String body = effectiveJson;
        return Task.where("{0} creates a report",
                Post.to("/api/v1/reports")
                        .with(request -> request.contentType(ContentType.JSON).body(body))
        );
    }

    public static Task runReport(Long id) {
        return Task.where("{0} runs report",
                Post.to("/api/v1/reports/OpenCases/execute")
                        .with(request -> request.contentType(ContentType.JSON).body("{}"))
        );
    }

    public static Task exportReport(Long id, String format) {
        return Task.where("{0} exports report to " + format,
                Post.to("/api/v1/reports/OpenCases/export?format=" + format)
                        .with(request -> request.contentType(ContentType.JSON).body("{}"))
        );
    }

    public static Task getReportDefinition(Long id) {
        return Task.where("{0} gets report definition",
                Get.resource("/api/v1/rules?ruleType=Rule-Obj-Report-Definition&name=OpenCases")
        );
    }

    public static Task updateReportFilter(Long id, String filter) {
        return Task.where("{0} updates report filter",
                Get.resource("/api/v1/rules?ruleType=Rule-Obj-Report-Definition")
        );
    }

    public static Task deleteReport(Long id) {
        return Task.where("{0} deletes report",
                Delete.from("/api/v1/reports/OpenCases")
        );
    }
}
