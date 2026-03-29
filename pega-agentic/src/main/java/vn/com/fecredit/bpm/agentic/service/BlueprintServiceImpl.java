package vn.com.fecredit.bpm.agentic.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import vn.com.fecredit.bpm.agentic.domain.*;
import vn.com.fecredit.bpm.agentic.domain.ChatRequest.ChatMessage;
import vn.com.fecredit.bpm.agentic.domain.GeneratedCaseType.Stage;
import vn.com.fecredit.bpm.agentic.domain.GeneratedCaseType.Step;
import vn.com.fecredit.bpm.agentic.domain.GeneratedDataModel.Property;
import vn.com.fecredit.bpm.agentic.domain.GeneratedDecisionRule.Condition;
import vn.com.fecredit.bpm.agentic.domain.GeneratedUISection.FieldReference;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

/**
 * Default implementation of {@link BlueprintService}.
 * <p>
 * Uses the {@link LLMClientRegistry} to call an LLM provider for generation.
 * The LLM response is parsed into structured domain records. If parsing fails
 * or the LLM is a stub, a structured stub response is returned based on
 * keyword analysis of the description.
 * </p>
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class BlueprintServiceImpl implements BlueprintService {

    static final String SYSTEM_PROMPT = """
            You are a Pega LSA (Lead System Architect). Given a business process description, \
            generate a complete BPM application blueprint as JSON with these keys:
            - caseType: { name, description, stages: [{ name, type, processes: [{ name, steps: [{ name, stepType }] }] }] }
            - dataModel: { className, description, properties: [{ name, dataType, required, defaultValue }] }
            - uiSections: [{ name, description, layout, fields: [{ propertyName, label, controlType, required, readOnly }] }]
            - decisionRules: [{ name, description, ruleType, evaluationStrategy, conditions: [{ property, operator, value, result }], defaultResult }]
            Output ONLY valid JSON, no markdown fences.""";

    private final LLMClientRegistry llmClientRegistry;
    private final ObjectMapper objectMapper;

    @Override
    public BlueprintResponse generate(BlueprintRequest request) {
        log.info("Generating blueprint for: {}", truncate(request.description(), 100));

        LLMProvider provider = request.llmProvider();
        String modelName = request.modelName() != null ? request.modelName() : defaultModel(provider);

        // Build a CopilotDefinition for the LLM call
        CopilotDefinition definition = new CopilotDefinition(
                CopilotPersona.ADVISOR,
                provider,
                modelName,
                SYSTEM_PROMPT,
                0.7,
                4096
        );

        List<ChatMessage> messages = List.of(
                new ChatMessage("system", SYSTEM_PROMPT),
                new ChatMessage("user", request.description())
        );

        LLMClient client = llmClientRegistry.getClient(provider);
        LLMClient.LLMCompletionResult result = client.complete(definition, messages);

        log.info("LLM response received: provider={}, model={}, tokens={}",
                provider, modelName, result.tokensUsed());

        // Try to parse LLM response as structured JSON
        BlueprintResponse parsed = tryParseLLMResponse(request, result, provider, modelName);
        if (parsed != null) {
            return parsed;
        }

        // Fallback: generate structured stub from description keywords
        log.info("LLM response not parseable as blueprint JSON, using structured stub generation");
        return generateStructuredStub(request, provider, modelName, result.tokensUsed());
    }

    /**
     * Attempt to parse the LLM response text as a structured blueprint JSON.
     */
    BlueprintResponse tryParseLLMResponse(BlueprintRequest request,
                                           LLMClient.LLMCompletionResult result,
                                           LLMProvider provider, String modelName) {
        try {
            var tree = objectMapper.readTree(result.text());

            GeneratedCaseType caseType = tree.has("caseType")
                    ? objectMapper.treeToValue(tree.get("caseType"), GeneratedCaseType.class)
                    : null;
            GeneratedDataModel dataModel = tree.has("dataModel")
                    ? objectMapper.treeToValue(tree.get("dataModel"), GeneratedDataModel.class)
                    : null;

            List<GeneratedUISection> uiSections = new ArrayList<>();
            if (tree.has("uiSections") && tree.get("uiSections").isArray()) {
                for (var node : tree.get("uiSections")) {
                    uiSections.add(objectMapper.treeToValue(node, GeneratedUISection.class));
                }
            }

            List<GeneratedDecisionRule> decisionRules = new ArrayList<>();
            if (tree.has("decisionRules") && tree.get("decisionRules").isArray()) {
                for (var node : tree.get("decisionRules")) {
                    decisionRules.add(objectMapper.treeToValue(node, GeneratedDecisionRule.class));
                }
            }

            if (caseType != null && dataModel != null) {
                return new BlueprintResponse(
                        request.description(), caseType, dataModel,
                        uiSections, decisionRules,
                        "GENERATED", provider, modelName,
                        result.tokensUsed(), Instant.now()
                );
            }
        } catch (JsonProcessingException e) {
            log.debug("Could not parse LLM response as blueprint JSON: {}", e.getMessage());
        }
        return null;
    }

    /**
     * Generate a structured stub blueprint based on keyword analysis of the description.
     * This provides a meaningful response even when the LLM returns unstructured text.
     */
    BlueprintResponse generateStructuredStub(BlueprintRequest request,
                                              LLMProvider provider, String modelName,
                                              int tokensUsed) {
        String desc = request.description().toLowerCase();
        String caseName = extractCaseName(desc);

        // Generate Case Type with standard lifecycle stages
        GeneratedCaseType caseType = new GeneratedCaseType(
                caseName,
                "Auto-generated case type for: " + request.description(),
                List.of(
                        new Stage("Submission", "AUTO", List.of(
                                new GeneratedCaseType.Process("Collect Information", List.of(
                                        new Step("Enter Details", "COLLECT_INFORMATION")
                                ))
                        )),
                        new Stage("Review", "MANUAL", List.of(
                                new GeneratedCaseType.Process("Review Process", List.of(
                                        new Step("Review Application", "APPROVAL"),
                                        new Step("Verify Documents", "COLLECT_INFORMATION")
                                ))
                        )),
                        new Stage("Decision", "MANUAL", List.of(
                                new GeneratedCaseType.Process("Approval Process", List.of(
                                        new Step("Approve or Reject", "APPROVAL")
                                ))
                        )),
                        new Stage("Completion", "AUTO", List.of(
                                new GeneratedCaseType.Process("Finalize", List.of(
                                        new Step("Send Notification", "SEND_NOTIFICATION")
                                ))
                        ))
                )
        );

        // Generate Data Model with common properties
        List<Property> properties = new ArrayList<>();
        properties.add(new Property("applicantName", "TEXT", true, null));
        properties.add(new Property("submissionDate", "DATE", true, null));
        properties.add(new Property("description", "TEXT", false, null));
        properties.add(new Property("priority", "TEXT", false, "Normal"));

        if (desc.contains("loan") || desc.contains("vay")) {
            properties.add(new Property("loanAmount", "DECIMAL", true, null));
            properties.add(new Property("interestRate", "DECIMAL", false, null));
            properties.add(new Property("loanTerm", "INTEGER", false, null));
        }
        if (desc.contains("customer") || desc.contains("khách")) {
            properties.add(new Property("customerEmail", "TEXT", false, null));
            properties.add(new Property("customerPhone", "TEXT", false, null));
        }

        GeneratedDataModel dataModel = new GeneratedDataModel(
                "Work-" + caseName,
                "Data model for " + caseName,
                properties
        );

        // Generate UI Sections
        List<GeneratedUISection> uiSections = List.of(
                new GeneratedUISection(
                        "SubmissionForm", "Main submission form", "TWO_COLUMN",
                        properties.stream()
                                .map(p -> new FieldReference(p.name(), p.name(), inferControl(p.dataType()), p.required(), false))
                                .toList()
                ),
                new GeneratedUISection(
                        "ReviewSummary", "Review summary view", "ONE_COLUMN",
                        properties.stream()
                                .map(p -> new FieldReference(p.name(), p.name(), inferControl(p.dataType()), false, true))
                                .toList()
                )
        );

        // Generate Decision Rules
        List<GeneratedDecisionRule> decisionRules = List.of(
                new GeneratedDecisionRule(
                        "Determine" + caseName + "Outcome",
                        "Decision table for " + caseName + " outcome",
                        "DECISION_TABLE", "FIRST_HIT",
                        List.of(
                                new Condition("priority", "EQUALS", "High", "AutoApprove"),
                                new Condition("priority", "EQUALS", "Normal", "ManualReview"),
                                new Condition("priority", "EQUALS", "Low", "AutoReject")
                        ),
                        "ManualReview"
                )
        );

        return new BlueprintResponse(
                request.description(), caseType, dataModel,
                uiSections, decisionRules,
                "GENERATED", provider, modelName,
                tokensUsed, Instant.now()
        );
    }

    private String extractCaseName(String description) {
        // Simple keyword-based case name extraction
        if (description.contains("loan") || description.contains("vay")) return "LoanApplication";
        if (description.contains("onboard") || description.contains("tuyển")) return "Onboarding";
        if (description.contains("claim") || description.contains("bồi thường")) return "ClaimProcessing";
        if (description.contains("order") || description.contains("đơn hàng")) return "OrderFulfillment";
        if (description.contains("complaint") || description.contains("khiếu nại")) return "ComplaintResolution";
        if (description.contains("invoice") || description.contains("hóa đơn")) return "InvoiceProcessing";
        // Default: capitalize first meaningful word
        String[] words = description.split("\\s+");
        for (String word : words) {
            if (word.length() > 3) {
                return capitalize(word) + "Process";
            }
        }
        return "BusinessProcess";
    }

    private String inferControl(String dataType) {
        return switch (dataType) {
            case "TEXT" -> "TEXT_INPUT";
            case "INTEGER", "DECIMAL" -> "TEXT_INPUT";
            case "BOOLEAN" -> "CHECKBOX";
            case "DATE", "DATETIME" -> "DATE_PICKER";
            default -> "TEXT_INPUT";
        };
    }

    private String defaultModel(LLMProvider provider) {
        return switch (provider) {
            case OPENAI -> "gpt-4o";
            case ANTHROPIC -> "claude-3-sonnet";
            case GOOGLE -> "gemini-pro";
            case AZURE -> "gpt-4";
            case AWS_BEDROCK -> "anthropic.claude-3-sonnet";
        };
    }

    private static String capitalize(String s) {
        if (s == null || s.isEmpty()) return s;
        return Character.toUpperCase(s.charAt(0)) + s.substring(1).toLowerCase();
    }

    private static String truncate(String s, int maxLen) {
        return s.length() <= maxLen ? s : s.substring(0, maxLen) + "...";
    }
}
