package vn.com.fecredit.bpm.app.e2e.tasks;

import net.serenitybdd.screenplay.Task;
import net.serenitybdd.screenplay.rest.interactions.*;
import io.restassured.http.ContentType;

public class DataModelTasks {

    // Classes
    public static Task getAllClasses() {
        return Task.where("{0} gets all classes",
                Get.resource("/api/datamodel/classes")
        );
    }

    public static Task createClass(String json) {
        return Task.where("{0} creates a class",
                Post.to("/api/datamodel/classes")
                        .with(request -> request.contentType(ContentType.JSON).body(json))
        );
    }
    
    public static Task deleteClass(String className) {
        return Task.where("{0} deletes class " + className,
                Delete.from("/api/datamodel/classes/" + className)
        );
    }

    // Properties
    public static Task getProperties(String className) {
        return Task.where("{0} gets properties for " + className,
                Get.resource("/api/datamodel/classes/" + className + "/properties")
        );
    }

    public static Task createProperty(String json) {
        return Task.where("{0} creates a property",
                Post.to("/api/datamodel/properties")
                        .with(request -> request.contentType(ContentType.JSON).body(json))
        );
    }
    
    public static Task getAllProperties() {
        return Task.where("{0} gets all properties",
                Get.resource("/api/datamodel/properties")
        );
    }

    // Data Pages
    public static Task listDataPages() {
        return Task.where("{0} lists data pages",
                Get.resource("/api/v1/data/pages")
        );
    }

    public static Task createDataPage(String json) {
        return Task.where("{0} creates a data page",
                Post.to("/api/v1/data/pages")
                        .with(request -> request.contentType(ContentType.JSON).body(json))
        );
    }

    public static Task loadDataPage(String name, String paramsJson) {
        // Support both raw params and categorized "Full Context" (ParameterPage)
        com.fasterxml.jackson.databind.ObjectMapper mapper = new com.fasterxml.jackson.databind.ObjectMapper();
        String tempParams = paramsJson;
        try {
            java.util.Map<String, Object> contextMap = mapper.readValue(paramsJson, new com.fasterxml.jackson.core.type.TypeReference<java.util.Map<String, Object>>() {});
            if (contextMap.containsKey("ParameterPage") && contextMap.get("ParameterPage") instanceof java.util.Map) {
                tempParams = mapper.writeValueAsString(contextMap.get("ParameterPage"));
            } else if (contextMap.containsKey("PrimaryPage") && contextMap.get("PrimaryPage") instanceof java.util.Map) {
                tempParams = mapper.writeValueAsString(contextMap.get("PrimaryPage"));
            }
        } catch (Exception e) {
            // Fallback to raw paramsJson
        }
        
        final String effectiveParams = tempParams;

        return Task.where("{0} loads data page " + name + " with context: " + paramsJson,
                Post.to("/api/v1/data/pages/" + name + "/load")
                        .with(request -> request.contentType(ContentType.JSON).body(effectiveParams))
        );
    }
    
    public static Task clearDataPageCache(String name) {
        return Task.where("{0} clears cache for data page " + name,
                Delete.from("/api/v1/data/pages/" + name + "/cache")
        );
    }

    // Connectors
    public static Task listConnectors() {
        return Task.where("{0} lists connectors",
                Get.resource("/api/v1/integration/connectors")
        );
    }

    public static Task createConnector(String json) {
        return Task.where("{0} creates a connector",
                Post.to("/api/v1/integration/connectors")
                        .with(request -> request.contentType(ContentType.JSON).body(json))
        );
    }

    public static Task executeConnectorByName(String name, String inputJson) {
        // Support both raw input and categorized "Full Context" (PrimaryPage)
        com.fasterxml.jackson.databind.ObjectMapper mapper = new com.fasterxml.jackson.databind.ObjectMapper();
        String tempInput = inputJson;
        try {
            java.util.Map<String, Object> contextMap = mapper.readValue(inputJson, new com.fasterxml.jackson.core.type.TypeReference<java.util.Map<String, Object>>() {});
            if (contextMap.containsKey("PrimaryPage") && contextMap.get("PrimaryPage") instanceof java.util.Map) {
                tempInput = mapper.writeValueAsString(contextMap.get("PrimaryPage"));
            }
        } catch (Exception e) {
            // Fallback to raw inputJson
        }
        
        final String effectiveInput = tempInput;

        return Task.where("{0} executes connector " + name + " with context: " + inputJson,
                Post.to("/api/v1/integration/connectors/" + name + "/execute-by-name")
                        .with(request -> request.contentType(ContentType.JSON).body(effectiveInput))
        );
    }
    
    public static Task testConnectorConnectivity(Long id) {
        return Task.where("{0} tests connectivity for connector " + id,
                Get.resource("/api/v1/integration/connectors/" + id + "/test")
        );
    }

    // Clipboard
    public static Task getClipboardPage(String sessionId, String pageName) {
        return Task.where("{0} gets clipboard page " + pageName,
                Get.resource("/api/v1/data/clipboard/" + sessionId + "/" + pageName)
        );
    }

    public static Task updateClipboard(String sessionId, String pageName, String propertiesJson) {
        // Support both raw properties and categorized "Full Context" (PrimaryPage)
        com.fasterxml.jackson.databind.ObjectMapper mapper = new com.fasterxml.jackson.databind.ObjectMapper();
        String tempProps = propertiesJson;
        try {
            java.util.Map<String, Object> contextMap = mapper.readValue(propertiesJson, new com.fasterxml.jackson.core.type.TypeReference<java.util.Map<String, Object>>() {});
            if (contextMap.containsKey("PrimaryPage") && contextMap.get("PrimaryPage") instanceof java.util.Map) {
                tempProps = mapper.writeValueAsString(contextMap.get("PrimaryPage"));
            }
        } catch (Exception e) {
            // Fallback to raw propertiesJson
        }
        
        final String effectiveProps = tempProps;

        return Task.where("{0} updates clipboard page " + pageName + " with context: " + propertiesJson,
                Put.to("/api/v1/data/clipboard/" + sessionId + "/" + pageName)
                        .with(request -> request.contentType(ContentType.JSON).body(effectiveProps))
        );
    }
    
    // External Data Source
    public static Task createDataSource(String name, String type) {
        String json = String.format("{\"name\":\"%s\", \"type\":\"%s\"}", name, type);
        return Task.where("{0} creates data source " + name,
                Post.to("/api/v1/integration/sources")
                        .with(request -> request.contentType(ContentType.JSON).body(json))
        );
    }
    
    public static Task getDataTransform(String name) {
        return Task.where("{0} gets data transform " + name,
                Get.resource("/api/v1/rules/data-transforms/name/" + name)
        );
    }
    
    public static Task exportDataModel(String className) {
        return Task.where("{0} exports data model for " + className,
                Get.resource("/api/datamodel/classes/" + className + "/export")
        );
    }
}
