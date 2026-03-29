package vn.com.fecredit.bpm.app.e2e.tasks;

import net.serenitybdd.screenplay.Task;
import net.serenitybdd.screenplay.rest.interactions.*;
import io.restassured.http.ContentType;

public class SecurityTasks {

    // Operators
    public static Task getAllOperators() {
        return Task.where("{0} gets all operators",
                Get.resource("/api/security/operators")
        );
    }

    public static Task createOperator(String json) {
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

        return Task.where("{0} creates an operator profile with context: " + json,
                Post.to("/api/v1/security/operators")
                        .with(request -> request.contentType(ContentType.JSON).body(effectiveJson))
        );
    }
    
    public static Task getOperatorProfile(String operatorId) {
        return Task.where("{0} gets profile for " + operatorId,
                Get.resource("/api/v1/security/operators/" + operatorId)
        );
    }
    
    public static Task disableOperator(String operatorId) {
        return Task.where("{0} disables operator " + operatorId,
                Put.to("/api/v1/security/operators/" + operatorId + "/disable")
        );
    }
    
    public static Task updateAccessGroups(String operatorId, String accessGroupsJson) {
        return Task.where("{0} updates access groups for " + operatorId,
                Put.to("/api/v1/security/operators/" + operatorId + "/access-groups")
                        .with(request -> request.contentType(ContentType.JSON).body(accessGroupsJson))
        );
    }

    // Access Groups
    public static Task listAccessGroups() {
        return Task.where("{0} lists access groups",
                Get.resource("/api/v1/security/access-groups")
        );
    }

    public static Task createAccessGroup(String json) {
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

        return Task.where("{0} creates an access group with context: " + json,
                Post.to("/api/v1/security/access-groups")
                        .with(request -> request.contentType(ContentType.JSON).body(effectiveJson))
        );
    }
    
    public static Task deleteAccessGroup(String name) {
        return Task.where("{0} deletes access group " + name,
                Delete.from("/api/v1/security/access-groups/" + name)
        );
    }
    
    public static Task assignRoleToAccessGroup(String group, String role) {
        return Task.where("{0} assigns role " + role + " to " + group,
                Put.to("/api/v1/security/access-groups/" + group + "/roles/" + role)
        );
    }

    // Auth & Authorization
    public static Task login(String operatorId, String password) {
        String body = String.format("{\"operatorId\":\"%s\", \"password\":\"%s\"}", operatorId, password);
        return Task.where("{0} logs in as " + operatorId,
                Post.to("/api/v1/security/auth/login")
                        .with(request -> request.contentType(ContentType.JSON).body(body))
        );
    }

    public static Task checkAccess(String operatorId, String resource, String action) {
        String body = String.format("{\"operatorId\":\"%s\", \"resource\":\"%s\", \"action\":\"%s\"}", operatorId, resource, action);
        return Task.where("{0} checks access for " + resource,
                Post.to("/api/v1/security/auth/check-access")
                        .with(request -> request.contentType(ContentType.JSON).body(body))
        );
    }

    public static Task getRulesetStack(String operatorId) {
        return Task.where("{0} gets ruleset stack for " + operatorId,
                Get.resource("/api/v1/security/operators/" + operatorId + "/ruleset-stack")
        );
    }
    
    public static Task listSessions() {
        return Task.where("{0} lists security sessions",
                Get.resource("/api/v1/security/sessions")
        );
    }
    
    public static Task createRole(String roleName) {
        String json = String.format("{\"name\":\"%s\"}", roleName);
        return Task.where("{0} creates security role " + roleName,
                Post.to("/api/v1/security/roles")
                        .with(request -> request.contentType(ContentType.JSON).body(json))
        );
    }
}
