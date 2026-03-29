package vn.com.fecredit.bpm.workflow.domain;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.node.ObjectNode;

import java.util.LinkedHashMap;
import java.util.Map;

/**
 * Runtime context for Activity execution.
 * Holds local pages, parameters, and case data reference.
 */
public class ActivityExecutionContext {

    private final String caseId;
    private final String operatorId;
    private final ObjectNode caseData;
    private final Map<String, ObjectNode> localPages = new LinkedHashMap<>();
    private final Map<String, String> parameters = new LinkedHashMap<>();
    private String lastStatus = "Good";
    private String lastMessage;

    public ActivityExecutionContext(String caseId, String operatorId, ObjectNode caseData,
                                    Map<String, String> parameters) {
        this.caseId = caseId;
        this.operatorId = operatorId;
        this.caseData = caseData;
        if (parameters != null) this.parameters.putAll(parameters);
    }

    public String getCaseId() { return caseId; }
    public String getOperatorId() { return operatorId; }
    public ObjectNode getCaseData() { return caseData; }
    public Map<String, ObjectNode> getLocalPages() { return localPages; }
    public Map<String, String> getParameters() { return parameters; }
    public String getLastStatus() { return lastStatus; }
    public String getLastMessage() { return lastMessage; }

    public void setLastStatus(String status) { this.lastStatus = status; }
    public void setLastMessage(String message) { this.lastMessage = message; }

    /**
     * Resolve a property path to a value from case data or local pages.
     * Paths starting with "." reference case data, others reference local pages.
     */
    public JsonNode resolveProperty(String path) {
        if (path == null || path.isBlank()) return null;
        if (path.startsWith("@param.")) {
            String paramName = path.substring(7);
            String val = parameters.get(paramName);
            return val != null ? caseData.textNode(val) : null;
        }
        String[] parts = path.startsWith(".") ? path.substring(1).split("\\.") : path.split("\\.");
        JsonNode current = path.startsWith(".") ? caseData : localPages.get(parts[0]);
        if (current == null) return null;
        int start = path.startsWith(".") ? 0 : 1;
        for (int i = start; i < parts.length; i++) {
            current = current.get(parts[i]);
            if (current == null) return null;
        }
        return current;
    }

    /**
     * Set a property value in case data or local pages.
     */
    public void setProperty(String path, String value) {
        if (path == null || path.isBlank()) return;
        String[] parts = path.startsWith(".") ? path.substring(1).split("\\.") : path.split("\\.");
        ObjectNode target = path.startsWith(".") ? caseData : localPages.computeIfAbsent(
                parts[0], k -> caseData.objectNode());
        int start = path.startsWith(".") ? 0 : 1;
        for (int i = start; i < parts.length - 1; i++) {
            JsonNode child = target.get(parts[i]);
            if (child == null || !child.isObject()) {
                ObjectNode newNode = target.objectNode();
                target.set(parts[i], newNode);
                target = newNode;
            } else {
                target = (ObjectNode) child;
            }
        }
        target.put(parts[parts.length - 1], value);
    }
}
