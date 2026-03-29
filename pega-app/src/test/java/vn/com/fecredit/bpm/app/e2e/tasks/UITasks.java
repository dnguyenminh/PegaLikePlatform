package vn.com.fecredit.bpm.app.e2e.tasks;

import net.serenitybdd.screenplay.Task;
import net.serenitybdd.screenplay.rest.interactions.*;
import io.restassured.http.ContentType;

public class UITasks {

    // Sections (Legacy)
    public static Task getUISections() {
        return Task.where("{0} gets all UI sections",
                Get.resource("/api/ui-sections")
        );
    }
    
    public static Task getUISection(String name) {
        return Task.where("{0} gets UI section " + name,
                Get.resource("/api/ui-sections/" + name)
        );
    }

    public static Task createUISection(String json) {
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

        return Task.where("{0} creates a UI section with context: " + json,
                Post.to("/api/ui-sections")
                        .with(request -> request.contentType(ContentType.JSON).body(effectiveJson))
        );
    }
    
    public static Task deleteUISection(String name) {
        return Task.where("{0} deletes UI section " + name,
                Delete.from("/api/ui-sections/" + name)
        );
    }
    
    public static Task createPortal(String name) {
        String json = String.format("{\"name\":\"%s\"}", name);
        return Task.where("{0} creates UI portal " + name,
                Post.to("/api/v1/ui/portals")
                        .with(request -> request.contentType(ContentType.JSON).body(json))
        );
    }

    public static Task getUIPortal(String portalName) {
        return Task.where("{0} gets UI portal " + portalName,
                Get.resource("/api/v1/ui/portals/" + portalName)
        );
    }
    
    public static Task getUIModules() {
        return Task.where("{0} gets all UI menus",
                Get.resource("/api/v1/ui/menus")
        );
    }
    
    public static Task getUIMetadata(String className) {
        return Task.where("{0} gets UI metadata for " + className,
                Get.resource("/api/v1/ui/metadata/" + className)
        );
    }

    // Sections (Engine v1)
    public static Task createSectionDefinition(String json) {
        return Task.where("{0} creates a section definition",
                Post.to("/api/v1/ui/sections")
                        .with(request -> request.contentType(ContentType.JSON).body(json))
        );
    }

    public static Task listSections(String className) {
        return Task.where("{0} lists sections for " + className,
                Get.resource("/api/v1/ui/sections")
                        .with(request -> request.queryParam("className", className))
        );
    }

    // Harnesses & Rendering
    public static Task getHarnesses(String type) {
        return Task.where("{0} gets harnesses of type " + type,
                Get.resource("/api/v1/ui/harnesses")
                        .with(request -> request.queryParam("harnessType", type))
        );
    }

    public static Task getRenderSpec(String className, String harnessType) {
        return Task.where("{0} gets render spec for " + className,
                Get.resource("/api/v1/ui/render-spec")
                        .with(request -> request.queryParam("className", className)
                                                .queryParam("harnessType", harnessType))
        );
    }
}
