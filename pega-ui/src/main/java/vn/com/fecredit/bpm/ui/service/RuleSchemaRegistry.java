package vn.com.fecredit.bpm.ui.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.ObjectNode;
import jakarta.annotation.PostConstruct;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

/**
 * In-memory registry of JSON UI Schemas for core Rule Types.
 * Each schema defines the form layout (tabs, sections, fields with control types)
 * used by the Semantic Form Engine to auto-generate UI forms.
 *
 * @see vn.com.fecredit.bpm.ui.controller.RuleSchemaController
 */
@Service
public class RuleSchemaRegistry {

    private static final Logger log = LoggerFactory.getLogger(RuleSchemaRegistry.class);

    private final Map<String, JsonNode> schemas = new ConcurrentHashMap<>();
    private final ObjectMapper mapper;

    public RuleSchemaRegistry(ObjectMapper mapper) {
        this.mapper = mapper;
    }

    @PostConstruct
    void init() {
        registerCoreSchemas();
        registerExtendedSchemas();
        log.info("RuleSchemaRegistry initialized with {} schemas: {}",
                schemas.size(), schemas.keySet());
    }

    public Optional<JsonNode> getSchema(String ruleType) {
        return Optional.ofNullable(schemas.get(ruleType));
    }

    public Set<String> getRegisteredTypes() {
        return Collections.unmodifiableSet(schemas.keySet());
    }

    public int size() {
        return schemas.size();
    }

    public void register(String ruleType, JsonNode schema) {
        schemas.put(ruleType, schema);
    }

    // ── Core schema registration ─────────────────────────────────────

    private void registerCoreSchemas() {
        schemas.put("Rule-Obj-Flow", buildFlowSchema());
        schemas.put("Rule-Obj-FlowAction", buildFlowActionSchema());
        schemas.put("Rule-Obj-Activity", buildActivitySchema());
        schemas.put("Rule-HTML-Section", buildSectionSchema());
        schemas.put("Rule-HTML-Harness", buildHarnessSchema());
        schemas.put("Rule-Declare-DecisionTable", buildDecisionTableSchema());
        schemas.put("Rule-Obj-When", buildWhenSchema());
        schemas.put("Rule-Declare-Expressions", buildExpressionsSchema());
        schemas.put("Rule-Obj-CaseType", buildCaseTypeSchema());
        schemas.put("Rule-Obj-SLADefinition", buildSLASchema());
        schemas.put("Rule-Connect-REST", buildConnectRESTSchema());
        schemas.put("Rule-Service-REST", buildServiceRESTSchema());
    }

    // ── Schema builders ─────────────────────────────────────────────

    private JsonNode buildFlowSchema() {
        return schema("Rule-Obj-Flow", "Flow Designer",
                tab("Design",
                        section("Canvas",
                                field("shapes", "ArrayEditor", "Flow shapes (Start, End, Assignment, Decision…)"),
                                field("connectors", "ArrayEditor", "Connectors between shapes"))),
                tab("Properties",
                        section("General",
                                field("shortDescription", "TextInput", "Short description"),
                                field("startShapeId", "TextInput", "Start shape identifier")),
                        section("Execution",
                                field("executionMode", "Dropdown", "Execution mode",
                                        List.of("STANDARD", "SUB_FLOW")),
                                field("transactionType", "Dropdown", "Transaction type",
                                        List.of("NONE", "REQUIRED", "REQUIRES_NEW")))));
    }

    private JsonNode buildFlowActionSchema() {
        return schema("Rule-Obj-FlowAction", "Flow Action Designer",
                tab("Action",
                        section("General",
                                field("actionName", "TextInput", "Action name"),
                                field("flowActionType", "Dropdown", "Action type",
                                        List.of("ASSIGNMENT", "LOCAL_ACTION", "CONNECTOR_ACTION")),
                                field("sectionRef", "RuleReference", "Section to display")),
                        section("Pre/Post Processing",
                                field("preActivity", "RuleReference", "Pre-processing activity"),
                                field("postActivity", "RuleReference", "Post-processing activity"),
                                field("validationRules", "ArrayEditor", "Validation rules"))),
                tab("Validation",
                        section("Rules",
                                field("validateRules", "ArrayEditor", "Validate rules list"),
                                field("stopOnFirstError", "Checkbox", "Stop on first error"))));
    }

    private JsonNode buildActivitySchema() {
        return schema("Rule-Obj-Activity", "Activity Designer",
                tab("Steps",
                        section("Step List",
                                field("steps", "ArrayEditor", "Activity steps (method, parameters, when, jump)"))),
                tab("Parameters",
                        section("Input Parameters",
                                field("parameters", "ArrayEditor", "Parameters (name, type, required)"))),
                tab("Pages & Classes",
                        section("Page References",
                                field("pages", "ArrayEditor", "Page declarations (name, class, mode)"))),
                tab("Security",
                        section("Access",
                                field("privilegeRef", "RuleReference", "Required privilege"),
                                field("accessWhen", "RuleReference", "Access when rule"))));
    }

    private JsonNode buildSectionSchema() {
        return schema("Rule-HTML-Section", "Section Designer",
                tab("Design",
                        section("Layout",
                                field("layout", "ArrayEditor", "Layout nodes (rows, columns, fields)"),
                                field("controls", "ArrayEditor", "Field controls on canvas")),
                        section("Palette",
                                field("availableControls", "Dropdown", "Control types",
                                        List.of("TextInput", "TextArea", "DatePicker", "Dropdown",
                                                "Checkbox", "RadioGroup", "FileUpload", "DataTable",
                                                "Button", "Group", "TwoColumnLayout", "ThreeColumnLayout",
                                                "TabLayout")))),
                tab("Settings",
                        section("Visibility",
                                field("visibilityCondition", "RuleReference", "Visibility when rule"),
                                field("responsiveBreakpoints", "Dropdown", "Responsive mode",
                                        List.of("DESKTOP", "TABLET", "MOBILE")))));
    }

    private JsonNode buildHarnessSchema() {
        return schema("Rule-HTML-Harness", "Harness Designer",
                tab("Design",
                        section("Container Layout",
                                field("harnessType", "Dropdown", "Harness type",
                                        List.of("PERFORM", "REVIEW", "CONFIRM", "NEW")),
                                field("sections", "ArrayEditor", "Embedded section references")),
                        section("Actions",
                                field("actions", "ArrayEditor", "Action buttons (label, flowAction)"))),
                tab("Display Options",
                        section("Appearance",
                                field("themeRef", "RuleReference", "Theme reference"),
                                field("showHeader", "Checkbox", "Show header"),
                                field("showBreadcrumb", "Checkbox", "Show breadcrumb"))));
    }

    private JsonNode buildDecisionTableSchema() {
        return schema("Rule-Declare-DecisionTable", "Decision Table Designer",
                tab("Table",
                        section("Conditions & Results",
                                field("conditions", "ArrayEditor", "Condition columns (property, operator)"),
                                field("results", "ArrayEditor", "Result columns"),
                                field("rows", "ArrayEditor", "Table rows")),
                        section("Evaluation",
                                field("evaluationStrategy", "Dropdown", "Evaluation strategy",
                                        List.of("FIRST_HIT", "ALL_HITS", "WEIGHTED")),
                                field("defaultReturn", "TextInput", "Default return value"))),
                tab("Results",
                        section("Configuration",
                                field("resultProperty", "PropertyPicker", "Result property"),
                                field("resultType", "Dropdown", "Result type",
                                        List.of("STRING", "NUMBER", "BOOLEAN", "DATE")))));
    }

    private JsonNode buildWhenSchema() {
        return schema("Rule-Obj-When", "When Rule Editor",
                tab("Condition",
                        section("Logic",
                                field("logicString", "TextInput", "Logic string (e.g. A AND B OR C)"),
                                field("conditions", "ArrayEditor",
                                        "Conditions map (label → property, operator, value)")),
                        section("Testing",
                                field("testInputs", "CodeEditor", "Test input JSON"),
                                field("expectedResult", "Checkbox", "Expected boolean result"))));
    }

    private JsonNode buildExpressionsSchema() {
        return schema("Rule-Declare-Expressions", "Declare Expression Designer",
                tab("Expression",
                        section("Definition",
                                field("targetProperty", "PropertyPicker", "Target property"),
                                field("expression", "CodeEditor", "Expression formula"),
                                field("chainingMode", "Dropdown", "Chaining mode",
                                        List.of("FORWARD_CHAINING", "BACKWARD_CHAINING"))),
                        section("Dependencies",
                                field("inputProperties", "ArrayEditor", "Input properties"),
                                field("changeTracking", "Checkbox", "Track changes automatically"))));
    }

    private JsonNode buildCaseTypeSchema() {
        return schema("Rule-Obj-CaseType", "Case Type Designer",
                tab("Workflow",
                        section("Life Cycle",
                                field("stages", "ArrayEditor", "Stages (name, transitions, processes)"),
                                field("alternateStages", "ArrayEditor", "Alternate stages")),
                        section("Personas",
                                field("personas", "ArrayEditor", "Personas & channels"))),
                tab("Data Model",
                        section("Properties",
                                field("properties", "ArrayEditor", "Properties (name, type, required)"))),
                tab("Views",
                        section("Form Builder",
                                field("views", "ArrayEditor", "Views (name, sectionRef, step)"))),
                tab("Settings",
                        section("General",
                                field("caseIdPrefix", "TextInput", "Case ID prefix"),
                                field("defaultSLA", "RuleReference", "Default SLA rule")),
                        section("Security",
                                field("accessRoles", "ArrayEditor", "Access roles"),
                                field("auditEnabled", "Checkbox", "Enable audit trail"))));
    }

    private JsonNode buildSLASchema() {
        return schema("Rule-Obj-SLADefinition", "SLA Designer",
                tab("General",
                        section("Timeline",
                                field("goalDays", "NumberInput", "Goal — days"),
                                field("goalHours", "NumberInput", "Goal — hours"),
                                field("goalAction", "RuleReference", "Goal action"),
                                field("deadlineDays", "NumberInput", "Deadline — days"),
                                field("deadlineHours", "NumberInput", "Deadline — hours"),
                                field("deadlineAction", "RuleReference", "Deadline action"),
                                field("deadlineUrgencyIncrease", "NumberInput", "Deadline urgency increase"),
                                field("passedDeadlineHours", "NumberInput", "Passed-deadline repeat interval (hours)"),
                                field("passedDeadlineAction", "RuleReference", "Passed-deadline action")),
                        section("Calendar",
                                field("serviceCalendar", "RuleReference", "Service calendar"),
                                field("useBusinessHours", "Checkbox", "Use business hours only"))));
    }

    private JsonNode buildConnectRESTSchema() {
        return schema("Rule-Connect-REST", "REST Connector Designer",
                tab("Service",
                        section("Endpoint",
                                field("serviceURL", "TextInput", "Service URL"),
                                field("httpMethod", "Dropdown", "HTTP method",
                                        List.of("GET", "POST", "PUT", "PATCH", "DELETE")),
                                field("authProfile", "RuleReference", "Authentication profile")),
                        section("Request",
                                field("requestHeaders", "ArrayEditor", "Request headers"),
                                field("requestMapping", "RuleReference", "Request data transform")),
                        section("Response",
                                field("responseMapping", "RuleReference", "Response data transform"),
                                field("errorHandler", "RuleReference", "Error handler activity"))),
                tab("Resilience",
                        section("Circuit Breaker",
                                field("circuitBreakerEnabled", "Checkbox", "Enable circuit breaker"),
                                field("failureThreshold", "NumberInput", "Failure threshold (%)"),
                                field("retryCount", "NumberInput", "Retry count"),
                                field("timeoutSeconds", "NumberInput", "Timeout (seconds)"))));
    }

    private JsonNode buildServiceRESTSchema() {
        return schema("Rule-Service-REST", "REST Service Designer",
                tab("Service",
                        section("Definition",
                                field("servicePackage", "TextInput", "Service package"),
                                field("serviceVersion", "TextInput", "Service version"),
                                field("serviceName", "TextInput", "Service name"),
                                field("httpMethod", "Dropdown", "HTTP method",
                                        List.of("GET", "POST", "PUT", "PATCH", "DELETE"))),
                        section("Execution",
                                field("primaryPageClass", "PropertyPicker", "Primary page class"),
                                field("executionActivity", "RuleReference", "Execution activity"))),
                tab("Request/Response",
                        section("Mapping",
                                field("requestMapping", "RuleReference", "Request mapping"),
                                field("responseMapping", "RuleReference", "Response mapping"),
                                field("errorMapping", "RuleReference", "Error mapping"))));
    }

    // ── JSON node builder helpers ──────────────────────────────────

    // ── Extended schema registration (Groups 10-28) ────────────────

    private void registerExtendedSchemas() {
        // Group 10: Organization
        schemas.put("Rule-Application", simpleSchema("Rule-Application", "Application Definition",
                "appName", "description", "builtOnApplication", "rulesets"));
        schemas.put("Rule-Ruleset-Name", simpleSchema("Rule-Ruleset-Name", "Ruleset Name",
                "rulesetName", "description", "rulesetType"));
        schemas.put("Rule-Ruleset-Version", simpleSchema("Rule-Ruleset-Version", "Ruleset Version",
                "rulesetName", "version", "status", "description"));
        schemas.put("Rule-Admin-Product", simpleSchema("Rule-Admin-Product", "RAP Product",
                "productName", "applications", "includeDataTypes", "includeOperators"));

        // Group 11: UX & i18n
        schemas.put("Rule-Obj-FieldValue", simpleSchema("Rule-Obj-FieldValue", "Field Value",
                "fieldName", "values", "sortOrder"));
        schemas.put("Rule-HTML-Paragraph", simpleSchema("Rule-HTML-Paragraph", "Paragraph Rule",
                "content", "locale", "usage"));
        schemas.put("Rule-Navigation", simpleSchema("Rule-Navigation", "Navigation Rule",
                "navItems", "portalType", "accessRoles"));

        // Group 12: Declarative
        schemas.put("Rule-Declare-Trigger", simpleSchema("Rule-Declare-Trigger", "Declare Trigger",
                "triggerTiming", "targetActivity", "conditions"));
        schemas.put("Rule-Declare-Onchange", simpleSchema("Rule-Declare-Onchange", "Declare OnChange",
                "watchedProperty", "targetActivity", "conditions"));
        schemas.put("Rule-Declare-Index", simpleSchema("Rule-Declare-Index", "Declare Index",
                "sourceClass", "indexClass", "mappings"));

        // Group 14: Mapping/Parsing
        schemas.put("Rule-Parse-XML", simpleSchema("Rule-Parse-XML", "XML Parser",
                "xpathMappings", "rootElement", "namespaces"));
        schemas.put("Rule-Parse-Delimited", simpleSchema("Rule-Parse-Delimited", "Delimited Parser",
                "delimiter", "headerRow", "fieldMappings"));
        schemas.put("Rule-Map-JSON", simpleSchema("Rule-Map-JSON", "JSON Mapper",
                "mappingType", "sourceClass", "targetClass", "fieldMappings"));
        schemas.put("Rule-Parse-JSON", simpleSchema("Rule-Parse-JSON", "JSON Parser",
                "jsonPath", "targetClass", "fieldMappings"));
        schemas.put("Rule-Parse-Excel", simpleSchema("Rule-Parse-Excel", "Excel Parser",
                "sheetName", "headerRow", "fieldMappings"));

        // Group 15: File Assets
        schemas.put("Rule-File-Binary", simpleSchema("Rule-File-Binary", "Binary File",
                "fileName", "mimeType", "fileSize"));
        schemas.put("Rule-File-Text", simpleSchema("Rule-File-Text", "Text File",
                "fileName", "encoding", "content"));

        // Group 16: Routing
        schemas.put("Rule-Obj-Workbasket", simpleSchema("Rule-Obj-Workbasket", "Workbasket",
                "workbasketName", "description", "skills", "maxCapacity"));
        schemas.put("Rule-Obj-Skill", simpleSchema("Rule-Obj-Skill", "Skill",
                "skillName", "description", "proficiencyLevels"));

        // Group 17: UI Theme
        schemas.put("Rule-UI-Theme", simpleSchema("Rule-UI-Theme", "UI Theme",
                "primaryColor", "secondaryColor", "fontFamily", "borderRadius"));
        schemas.put("Rule-HTML-Property", simpleSchema("Rule-HTML-Property", "HTML Property",
                "propertyName", "controlType", "displayOptions"));

        // Group 18: Messaging
        schemas.put("Rule-Connect-Kafka", simpleSchema("Rule-Connect-Kafka", "Kafka Connector",
                "topicName", "cluster", "keyProperty", "retryPolicy"));
        schemas.put("Rule-Obj-Corr", simpleSchema("Rule-Obj-Corr", "Correspondence",
                "channel", "subject", "body", "recipients"));

        // Group 19: Decision Advanced
        schemas.put("Rule-Obj-MapValue", simpleSchema("Rule-Obj-MapValue", "Map Value",
                "dimensions", "keys", "values", "defaultValue"));
        schemas.put("Rule-Decision-Strategy", simpleSchema("Rule-Decision-Strategy", "Decision Strategy",
                "components", "connections", "outputProperty"));

        // Group 20: Security Advanced
        schemas.put("Rule-Access-Deny-Obj", simpleSchema("Rule-Access-Deny-Obj", "Access Deny",
                "deniedClass", "deniedActions", "reason"));
        schemas.put("Rule-Access-Policy", simpleSchema("Rule-Access-Policy", "Access Policy",
                "policyName", "conditions", "masking", "propertyFilters"));

        // Group 21: Admin
        schemas.put("Rule-Admin-DB-Table", simpleSchema("Rule-Admin-DB-Table", "DB Table Mapping",
                "tableName", "columns", "primaryKey", "indexes"));
        schemas.put("Rule-Admin-AuthProfile", simpleSchema("Rule-Admin-AuthProfile", "Auth Profile",
                "profileType", "providerURL", "clientId", "clientSecret"));
        schemas.put("Rule-Admin-Feature", simpleSchema("Rule-Admin-Feature", "Feature Toggle",
                "featureName", "enabled", "description", "rolloutPercentage"));

        // Group 22: Testing
        schemas.put("Rule-RuleTest-Case", simpleSchema("Rule-RuleTest-Case", "Rule Test Case",
                "testSteps", "assertions", "testData"));
        schemas.put("Rule-Admin-Patch", simpleSchema("Rule-Admin-Patch", "Patch",
                "patchName", "includedRules", "description"));

        // Group 23: Case Match
        schemas.put("Rule-Declare-CaseMatch", simpleSchema("Rule-Declare-CaseMatch", "Case Match",
                "mustMatch", "weightedMatch", "threshold"));

        // Group 24: Extended Services
        for (var svc : List.of("SOAP", "File", "JMS", "MQ", "Email", "HTTP", "Java", "EJB")) {
            schemas.put("Rule-Service-" + svc, simpleSchema("Rule-Service-" + svc,
                    svc + " Service", "serviceName", "serviceVersion", "configuration"));
        }

        // Group 25: Extended Connectors
        for (var conn : List.of("SOAP", "SAP", "JMS", "MQ", "Email", "HTTP", "Java", "EJB",
                "CMIS", "DotNet", "SalesForce")) {
            schemas.putIfAbsent("Rule-Connect-" + conn, simpleSchema("Rule-Connect-" + conn,
                    conn + " Connector", "endpoint", "authentication", "configuration"));
        }

        // Group 26: Security SSO
        schemas.put("Rule-Security-KEK", simpleSchema("Rule-Security-KEK", "Key Encryption Key",
                "algorithm", "keySize", "rotationPolicy"));
        schemas.put("Rule-Security-OIDCProfile", simpleSchema("Rule-Security-OIDCProfile", "OIDC Profile",
                "issuerURL", "clientId", "clientSecret", "scopes"));
        schemas.put("Rule-Security-OAuthProvider", simpleSchema("Rule-Security-OAuthProvider", "OAuth Provider",
                "authorizationURL", "tokenURL", "clientId", "clientSecret"));
        schemas.put("Rule-Security-SAMLAuthProfile", simpleSchema("Rule-Security-SAMLAuthProfile", "SAML Profile",
                "entityId", "ssoURL", "certificate"));
        for (var at : List.of("Setting", "When", "Attribute", "Role-Name", "Privilege")) {
            schemas.putIfAbsent("Rule-Access-" + at, simpleSchema("Rule-Access-" + at,
                    "Access " + at, "name", "description", "configuration"));
        }

        // Group 27: Case Entities
        schemas.put("Rule-Obj-Ticket", simpleSchema("Rule-Obj-Ticket", "Ticket",
                "ticketName", "urgency", "description"));
        schemas.put("Rule-Obj-AttachResource", simpleSchema("Rule-Obj-AttachResource", "Attachment Resource",
                "resourceType", "maxSize", "allowedTypes"));
        schemas.put("Rule-Obj-Folder", simpleSchema("Rule-Obj-Folder", "Folder",
                "folderName", "parentFolder", "accessRoles"));
        schemas.put("Rule-Obj-Cover", simpleSchema("Rule-Obj-Cover", "Cover",
                "coverName", "childCaseTypes", "propagation"));
        schemas.put("Rule-Obj-WorkLink", simpleSchema("Rule-Obj-WorkLink", "Work Link",
                "sourceCase", "targetCase", "linkType"));
        schemas.put("Rule-Obj-ActivityType", simpleSchema("Rule-Obj-ActivityType", "Activity Type",
                "typeName", "category", "description"));
        schemas.put("Rule-Router-ToSkilledGroup", simpleSchema("Rule-Router-ToSkilledGroup", "Skilled Group Router",
                "skills", "matchMode", "fallbackQueue"));

        // Group 28: Data Model extras + Background + Security core + Reporting + AI
        schemas.put("Rule-Obj-Class", simpleSchema("Rule-Obj-Class", "Class Definition",
                "className", "classType", "inheritsFrom", "description"));
        schemas.put("Rule-Obj-Property", simpleSchema("Rule-Obj-Property", "Property Definition",
                "propertyName", "propertyType", "mode", "pageClass"));
        schemas.put("Rule-Declare-Pages", simpleSchema("Rule-Declare-Pages", "Data Page",
                "pageName", "structure", "objectClass", "scope", "dataSource", "refreshStrategy"));
        schemas.put("Rule-Obj-Validate", simpleSchema("Rule-Obj-Validate", "Validation Rule",
                "validationItems", "stopOnFirstError"));
        schemas.put("Rule-Async-JobScheduler", simpleSchema("Rule-Async-JobScheduler", "Job Scheduler",
                "cronExpression", "accessGroup", "activityReference", "nodeClassification"));
        schemas.put("Rule-Async-QueueProcessor", simpleSchema("Rule-Async-QueueProcessor", "Queue Processor",
                "queueType", "maxRetries", "retryStrategy", "dlqActivity"));
        schemas.put("Rule-Access-Role-Obj", simpleSchema("Rule-Access-Role-Obj", "Access Role",
                "roleName", "permissions", "description"));
        schemas.put("Rule-Admin-System-Settings", simpleSchema("Rule-Admin-System-Settings", "System Settings",
                "settingName", "settingValue", "valueType", "description"));
        schemas.putIfAbsent("Rule-Obj-Report-Definition", simpleSchema("Rule-Obj-Report-Definition", "Report Definition",
                "columns", "filters", "sorting", "summaries", "maxRows"));
        schemas.put("Rule-Agentic-Copilot", simpleSchema("Rule-Agentic-Copilot", "Agentic Copilot",
                "persona", "llmProvider", "systemPrompt", "tools"));
        schemas.put("Rule-Decision-AdaptiveModel", simpleSchema("Rule-Decision-AdaptiveModel", "Adaptive Model",
                "contextClass", "predictors", "outcomes", "performanceMetric"));
    }

    private JsonNode simpleSchema(String ruleType, String displayName, String... fieldNames) {
        var fields = new JsonNode[fieldNames.length];
        for (int i = 0; i < fieldNames.length; i++) {
            fields[i] = field(fieldNames[i], "TextInput", fieldNames[i]);
        }
        return schema(ruleType, displayName, tab("General", section("Configuration", fields)));
    }

    // ── JSON node builder helpers ──────────────────────────────────

    private JsonNode schema(String ruleType, String displayName, JsonNode... tabs) {
        ObjectNode root = mapper.createObjectNode();
        root.put("ruleType", ruleType);
        root.put("displayName", displayName);
        ArrayNode tabsArray = root.putArray("tabs");
        for (JsonNode tab : tabs) {
            tabsArray.add(tab);
        }
        return root;
    }

    private JsonNode tab(String label, JsonNode... sections) {
        ObjectNode node = mapper.createObjectNode();
        node.put("label", label);
        ArrayNode arr = node.putArray("sections");
        for (JsonNode s : sections) {
            arr.add(s);
        }
        return node;
    }

    private JsonNode section(String title, JsonNode... fields) {
        ObjectNode node = mapper.createObjectNode();
        node.put("title", title);
        ArrayNode arr = node.putArray("fields");
        for (JsonNode f : fields) {
            arr.add(f);
        }
        return node;
    }

    private JsonNode field(String name, String control, String label) {
        ObjectNode node = mapper.createObjectNode();
        node.put("name", name);
        node.put("control", control);
        node.put("label", label);
        return node;
    }

    private JsonNode field(String name, String control, String label, List<String> options) {
        ObjectNode node = (ObjectNode) field(name, control, label);
        ArrayNode arr = node.putArray("options");
        options.forEach(arr::add);
        return node;
    }
}
