package vn.com.fecredit.bpm.app.e2e.tasks;

import net.serenitybdd.screenplay.Task;
import net.serenitybdd.screenplay.rest.interactions.*;
import io.restassured.http.ContentType;
import java.util.Map;
import java.util.HashMap;

public class RulesEngineTasks {

    public static Task getAllRules() {
        return Task.where("{0} gets all rules",
                Get.resource("/api/v1/rules")
        );
    }

    // Decision Tables
    public static Task createDecisionTable(String json) {
        return Task.where("{0} creates a decision table",
                Post.to("/api/v1/rules/decision-tables")
                        .with(request -> request.contentType(ContentType.JSON).body(json))
        );
    }

    public static Task listDecisionTables() {
        return Task.where("{0} lists decision tables",
                Get.resource("/api/v1/rules/decision-tables")
        );
    }

    public static Task evaluateDecisionTable(String name, String className, String inputJson) {
        return evaluateDecisionTable(name, className, "", inputJson);
    }

    public static Task evaluateDecisionTable(String name, String className, String stepPage, String inputJson) {
        String body = String.format(
            "{\"ruleName\":\"%s\", \"ruleType\":\"DecisionTable\", \"className\":\"%s\", \"context\":{\"pageName\":\"pyWorkPage\", \"stepPage\":\"%s\", \"data\":%s}}",
            name, className, stepPage, inputJson
        );
        return Task.where("{0} evaluates decision table " + name + " for class " + className + " using primary page: " + inputJson,
                Post.to("/api/v1/rules/evaluate")
                        .with(request -> request.contentType(ContentType.JSON).body(body))
        );
    }
    
    public static Task deleteDecisionTable(Long id) {
        return Task.where("{0} deletes decision table " + id,
                Delete.from("/api/v1/rules/decision-tables/" + id)
        );
    }

    // Decision Trees
    public static Task createDecisionTree(String json) {
        return Task.where("{0} creates a decision tree",
                Post.to("/api/v1/rules/decision-trees")
                        .with(request -> request.contentType(ContentType.JSON).body(json))
        );
    }

    public static Task evaluateDecisionTree(String name, String className, String inputJson) {
        return evaluateDecisionTree(name, className, "", inputJson);
    }

    public static Task evaluateDecisionTree(String name, String className, String stepPage, String inputJson) {
        String body = String.format(
            "{\"ruleName\":\"%s\", \"ruleType\":\"DecisionTree\", \"className\":\"%s\", \"context\":{\"pageName\":\"pyWorkPage\", \"stepPage\":\"%s\", \"data\":%s}}",
            name, className, stepPage, inputJson
        );
        return Task.where("{0} evaluates decision tree " + name + " for class " + className + " using primary page: " + inputJson,
                Post.to("/api/v1/rules/evaluate")
                        .with(request -> request.contentType(ContentType.JSON).body(body))
        );
    }

    // When Rules
    public static Task createWhenRule(String json) {
        return Task.where("{0} creates a when rule",
                Post.to("/api/v1/rules/when-rules")
                        .with(request -> request.contentType(ContentType.JSON).body(json))
        );
    }

    public static Task evaluateWhenRule(String name, String className, String inputJson) {
        return evaluateWhenRule(name, className, "", inputJson);
    }

    public static Task evaluateWhenRule(String name, String className, String stepPage, String inputJson) {
        String body = String.format(
            "{\"ruleName\":\"%s\", \"ruleType\":\"WhenRule\", \"className\":\"%s\", \"context\":{\"pageName\":\"pyWorkPage\", \"stepPage\":\"%s\", \"data\":%s}}",
            name, className, stepPage, inputJson
        );
        return Task.where("{0} evaluates when rule " + name + " for class " + className + " using primary page: " + inputJson,
                Post.to("/api/v1/rules/evaluate")
                        .with(request -> request.contentType(ContentType.JSON).body(body))
        );
    }
    
    public static Task updateWhenRule(Long id, String expression) {
        String body = String.format("{\"expression\":\"%s\"}", expression);
        return Task.where("{0} updates when rule " + id,
                Put.to("/api/v1/rules/when-rules/" + id)
                        .with(request -> request.contentType(ContentType.JSON).body(body))
        );
    }

    // Data Transforms
    public static Task createDataTransform(String json) {
        return Task.where("{0} creates a data transform",
                Post.to("/api/v1/rules/data-transforms")
                        .with(request -> request.contentType(ContentType.JSON).body(json))
        );
    }

    public static Task executeDataTransform(String name, String className, String inputJson) {
        return executeDataTransform(name, className, "", inputJson);
    }

    public static Task executeDataTransform(String name, String className, String stepPage, String inputJson) {
        String body = String.format(
            "{\"ruleName\":\"%s\", \"ruleType\":\"DataTransform\", \"className\":\"%s\", \"context\":{\"pageName\":\"pyWorkPage\", \"stepPage\":\"%s\", \"data\":%s}}",
            name, className, stepPage, inputJson
        );
        return Task.where("{0} executes data transform " + name + " for class " + className + " using primary page: " + inputJson,
                Post.to("/api/v1/rules/evaluate")
                        .with(request -> request.contentType(ContentType.JSON).body(body))
        );
    }

    // Rule Resolution
    public static Task resolveRule(String name, String type, String className) {
        return Task.where("{0} resolves rule " + name,
                Get.resource("/api/v1/rules/resolve")
                        .with(request -> request.queryParam("ruleName", name)
                                                .queryParam("ruleType", type)
                                                .queryParam("className", className))
        );
    }
    
    public static Task exportRuleset(String name, String version) {
        return Task.where("{0} exports ruleset " + name,
                Get.resource("/api/v1/rules/export")
                        .with(request -> request.queryParam("ruleset", name)
                                                .queryParam("version", version))
        );
    }
    public static Task evaluateRuleWithContext(String name, String type, String className, String contextJson) {
        // Parse the contextJson to extract PrimaryPage and other metadata
        // We use a simple approach to keep the report accurate while satisfying the API
        com.fasterxml.jackson.databind.ObjectMapper mapper = new com.fasterxml.jackson.databind.ObjectMapper();
        Map<String, Object> data = new HashMap<>();
        String stepPage = "";
        
        try {
            java.util.Map<String, Object> contextMap = mapper.readValue(contextJson, new com.fasterxml.jackson.core.type.TypeReference<java.util.Map<String, Object>>() {});
            Object primaryPageObj = contextMap.get("PrimaryPage");
            if (primaryPageObj instanceof java.util.Map) {
                @SuppressWarnings("unchecked")
                java.util.Map<String, Object> primaryPageMap = (java.util.Map<String, Object>) primaryPageObj;
                data.putAll(primaryPageMap);
            } else if (primaryPageObj == null) {
                // Backward compatibility: if no PrimaryPage wrapper, use the whole thing
                data.putAll(contextMap);
            }
            
            if (contextMap.containsKey("stepPage")) {
                stepPage = String.valueOf(contextMap.get("stepPage"));
            }
        } catch (Exception e) {
            // Fallback to sending raw if parsing fails (though it shouldn't in controlled E2E)
            return evaluateDecisionTable(name, className, contextJson); 
        }

        String flatDataJson;
        try {
            flatDataJson = mapper.writeValueAsString(data);
        } catch (Exception e) {
            flatDataJson = "{}";
        }

        String body = String.format(
            "{\"ruleName\":\"%s\", \"ruleType\":\"%s\", \"className\":\"%s\", \"context\":{\"pageName\":\"pyWorkPage\", \"stepPage\":\"%s\", \"data\":%s}}",
            name, type, className, stepPage, flatDataJson
        );
        
        // We still show the original categorized contextJson in the Task name for "Reporting Rigor"
        return Task.where("{0} evaluates " + type + " " + name + " for class " + className + " with context: " + contextJson,
                Post.to("/api/v1/rules/evaluate")
                        .with(request -> request.contentType(ContentType.JSON).body(body))
        );
    }
}
