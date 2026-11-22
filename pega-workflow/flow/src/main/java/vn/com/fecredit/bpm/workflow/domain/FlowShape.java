package vn.com.fecredit.bpm.workflow.domain;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonSubTypes;
import com.fasterxml.jackson.annotation.JsonTypeInfo;

import java.util.List;
import java.util.Map;

/**
 * Sealed interface for all 41 Process Shape types in Pega Infinity '25.
 *
 * <p>Source: Pega Platform '25 Official Documentation — "Process shapes" page
 * (updated Mar 13, 2026). Shapes are organized into 3 categories:
 * <ul>
 *   <li><b>General/Core (19)</b>: Start, End, Assignment, Decision, Subprocess, etc.</li>
 *   <li><b>Automations (18)</b>: Approval, Send Email, Create Case, Agent, GenAI Connect, etc.</li>
 *   <li><b>Conversation (4)</b>: Ask a Question, Send a Message, Conversation Flow, Custom Event</li>
 * </ul>
 *
 * <p>Note: Automation shapes are only available for Work- class processes.
 * Some shapes (marked in Javadoc) are Dev Studio only.
 *
 * @see FlowDefinition
 * @see FlowConnector
 */
@JsonTypeInfo(use = JsonTypeInfo.Id.NAME, property = "type")
@JsonSubTypes({
        // ── General/Core (19) ──
        @JsonSubTypes.Type(value = FlowShape.StartShape.class, name = "START"),
        @JsonSubTypes.Type(value = FlowShape.EndShape.class, name = "END"),
        @JsonSubTypes.Type(value = FlowShape.AssignmentShape.class, name = "ASSIGNMENT"),
        @JsonSubTypes.Type(value = FlowShape.DecisionShape.class, name = "DECISION"),
        @JsonSubTypes.Type(value = FlowShape.SubprocessShape.class, name = "SUBPROCESS"),
        @JsonSubTypes.Type(value = FlowShape.AnnotationShape.class, name = "ANNOTATION"),
        @JsonSubTypes.Type(value = FlowShape.SwimlaneShape.class, name = "SWIMLANE"),
        @JsonSubTypes.Type(value = FlowShape.UtilityShape.class, name = "UTILITY"),
        @JsonSubTypes.Type(value = FlowShape.IntegratorShape.class, name = "INTEGRATOR"),
        @JsonSubTypes.Type(value = FlowShape.SplitJoinShape.class, name = "SPLIT_JOIN"),
        @JsonSubTypes.Type(value = FlowShape.SplitForEachShape.class, name = "SPLIT_FOR_EACH"),
        @JsonSubTypes.Type(value = FlowShape.AssignmentServiceShape.class, name = "ASSIGNMENT_SERVICE"),
        @JsonSubTypes.Type(value = FlowShape.AssignToRobotQueueShape.class, name = "ASSIGN_TO_ROBOT_QUEUE"),
        @JsonSubTypes.Type(value = FlowShape.QuestionShape.class, name = "QUESTION"),
        @JsonSubTypes.Type(value = FlowShape.QuestionPageShape.class, name = "QUESTION_PAGE"),
        @JsonSubTypes.Type(value = FlowShape.QuestionnaireShape.class, name = "QUESTIONNAIRE"),
        @JsonSubTypes.Type(value = FlowShape.LoadDataPageShape.class, name = "LOAD_DATA_PAGE"),
        @JsonSubTypes.Type(value = FlowShape.SaveDataPageShape.class, name = "SAVE_DATA_PAGE"),
        @JsonSubTypes.Type(value = FlowShape.RunInBackgroundShape.class, name = "RUN_IN_BACKGROUND"),
        // ── Automations (18) ──
        @JsonSubTypes.Type(value = FlowShape.AgentShape.class, name = "AGENT"),
        @JsonSubTypes.Type(value = FlowShape.ApprovalShape.class, name = "APPROVAL"),
        @JsonSubTypes.Type(value = FlowShape.AttachContentShape.class, name = "ATTACH_CONTENT"),
        @JsonSubTypes.Type(value = FlowShape.ChangeToStageShape.class, name = "CHANGE_TO_STAGE"),
        @JsonSubTypes.Type(value = FlowShape.ChangeToNextStageShape.class, name = "CHANGE_TO_NEXT_STAGE"),
        @JsonSubTypes.Type(value = FlowShape.ChangeToPreviousStageShape.class, name = "CHANGE_TO_PREVIOUS_STAGE"),
        @JsonSubTypes.Type(value = FlowShape.GenAIConnectShape.class, name = "GENAI_CONNECT"),
        @JsonSubTypes.Type(value = FlowShape.CreateCaseShape.class, name = "CREATE_CASE"),
        @JsonSubTypes.Type(value = FlowShape.CreatePDFShape.class, name = "CREATE_PDF"),
        @JsonSubTypes.Type(value = FlowShape.GenerateDocumentShape.class, name = "GENERATE_DOCUMENT"),
        @JsonSubTypes.Type(value = FlowShape.PostToPulseShape.class, name = "POST_TO_PULSE"),
        @JsonSubTypes.Type(value = FlowShape.PushNotificationShape.class, name = "PUSH_NOTIFICATION"),
        @JsonSubTypes.Type(value = FlowShape.RunDataTransformShape.class, name = "RUN_DATA_TRANSFORM"),
        @JsonSubTypes.Type(value = FlowShape.SearchDuplicateCasesShape.class, name = "SEARCH_DUPLICATE_CASES"),
        @JsonSubTypes.Type(value = FlowShape.SendEmailShape.class, name = "SEND_EMAIL"),
        @JsonSubTypes.Type(value = FlowShape.SendNotificationShape.class, name = "SEND_NOTIFICATION"),
        @JsonSubTypes.Type(value = FlowShape.UpdateCaseShape.class, name = "UPDATE_CASE"),
        @JsonSubTypes.Type(value = FlowShape.WaitShape.class, name = "WAIT"),
        // ── Conversation (4) ──
        @JsonSubTypes.Type(value = FlowShape.AskQuestionShape.class, name = "ASK_QUESTION"),
        @JsonSubTypes.Type(value = FlowShape.SendMessageShape.class, name = "SEND_MESSAGE"),
        @JsonSubTypes.Type(value = FlowShape.ConversationFlowShape.class, name = "CONVERSATION_FLOW"),
        @JsonSubTypes.Type(value = FlowShape.CustomEventShape.class, name = "CUSTOM_EVENT")
})
@JsonIgnoreProperties(ignoreUnknown = true)
public sealed interface FlowShape permits
        // ── General/Core (19) ──
        FlowShape.StartShape, FlowShape.EndShape, FlowShape.AssignmentShape,
        FlowShape.DecisionShape, FlowShape.SubprocessShape, FlowShape.AnnotationShape,
        FlowShape.SwimlaneShape, FlowShape.UtilityShape, FlowShape.IntegratorShape,
        FlowShape.SplitJoinShape, FlowShape.SplitForEachShape,
        FlowShape.AssignmentServiceShape, FlowShape.AssignToRobotQueueShape,
        FlowShape.QuestionShape, FlowShape.QuestionPageShape, FlowShape.QuestionnaireShape,
        FlowShape.LoadDataPageShape, FlowShape.SaveDataPageShape, FlowShape.RunInBackgroundShape,
        // ── Automations (18) ──
        FlowShape.AgentShape, FlowShape.ApprovalShape, FlowShape.AttachContentShape,
        FlowShape.ChangeToStageShape, FlowShape.ChangeToNextStageShape, FlowShape.ChangeToPreviousStageShape,
        FlowShape.GenAIConnectShape, FlowShape.CreateCaseShape, FlowShape.CreatePDFShape,
        FlowShape.GenerateDocumentShape, FlowShape.PostToPulseShape, FlowShape.PushNotificationShape,
        FlowShape.RunDataTransformShape, FlowShape.SearchDuplicateCasesShape,
        FlowShape.SendEmailShape, FlowShape.SendNotificationShape,
        FlowShape.UpdateCaseShape, FlowShape.WaitShape,
        // ── Conversation (4) ──
        FlowShape.AskQuestionShape, FlowShape.SendMessageShape,
        FlowShape.ConversationFlowShape, FlowShape.CustomEventShape {

    String id();
    double x();
    double y();

    // ════════════════════════════════════════════════════════════════════════════
    // GENERAL / CORE SHAPES (19)
    // ════════════════════════════════════════════════════════════════════════════

    record StartShape(String id, double x, double y) implements FlowShape {}

    record EndShape(String id, double x, double y, String status) implements FlowShape {}

    record AssignmentShape(String id, double x, double y,
            String flowAction, String router, String slaRef) implements FlowShape {}

    record DecisionShape(String id, double x, double y,
            String whenRule) implements FlowShape {}

    record SubprocessShape(String id, double x, double y,
            String subFlowRef) implements FlowShape {}

    record AnnotationShape(String id, double x, double y,
            String text) implements FlowShape {}

    /** Dev Studio only */
    record SwimlaneShape(String id, double x, double y,
            String swimlaneName, String role, double width) implements FlowShape {}

    /** Dev Studio only — calls Activity or Automation */
    record UtilityShape(String id, double x, double y,
            String activityRef) implements FlowShape {}

    /** Dev Studio only — connects to external system synchronously */
    record IntegratorShape(String id, double x, double y,
            String connectorRule, String dataTransformIn, String dataTransformOut) implements FlowShape {}

    /** Dev Studio only — parallel split (AND/OR) */
    record SplitJoinShape(String id, double x, double y,
            JoinType joinType) implements FlowShape {}

    /** Dev Studio only — iterate subprocess over page list */
    record SplitForEachShape(String id, double x, double y,
            String subFlowRef, String pageListProperty) implements FlowShape {}

    /** Dev Studio only — routes assignment to external system */
    record AssignmentServiceShape(String id, double x, double y,
            String activityRef) implements FlowShape {}

    /** Dev Studio only — routes to robotic work queue */
    record AssignToRobotQueueShape(String id, double x, double y,
            String robotQueueName, String automationName) implements FlowShape {}

    /** Dev Studio only — asks single question */
    record QuestionShape(String id, double x, double y,
            String questionId) implements FlowShape {}

    /** Dev Studio only — asks group of related questions */
    record QuestionPageShape(String id, double x, double y,
            String questionPageId) implements FlowShape {}

    record QuestionnaireShape(String id, double x, double y,
            String questionnaireRef) implements FlowShape {}

    /** Dev Studio only */
    record LoadDataPageShape(String id, double x, double y,
            String dataPageRef) implements FlowShape {}

    /** Dev Studio only */
    record SaveDataPageShape(String id, double x, double y,
            String dataPageRef) implements FlowShape {}

    record RunInBackgroundShape(String id, double x, double y,
            String activityRef, boolean asyncExecution) implements FlowShape {}

    // ════════════════════════════════════════════════════════════════════════════
    // AUTOMATION SMART SHAPES (18)
    // ════════════════════════════════════════════════════════════════════════════

    record AgentShape(String id, double x, double y,
            String agentRule) implements FlowShape {}

    record ApprovalShape(String id, double x, double y,
            String approver, String approvalType) implements FlowShape {}

    record AttachContentShape(String id, double x, double y,
            String attachCategory) implements FlowShape {}

    record ChangeToStageShape(String id, double x, double y,
            String targetStage) implements FlowShape {}

    record ChangeToNextStageShape(String id, double x, double y) implements FlowShape {}

    record ChangeToPreviousStageShape(String id, double x, double y) implements FlowShape {}

    record GenAIConnectShape(String id, double x, double y,
            String genaiRule) implements FlowShape {}

    record CreateCaseShape(String id, double x, double y,
            String caseType, String caseRelation) implements FlowShape {}

    record CreatePDFShape(String id, double x, double y,
            String sectionRef) implements FlowShape {}

    record GenerateDocumentShape(String id, double x, double y,
            String templateRef) implements FlowShape {}

    record PostToPulseShape(String id, double x, double y,
            String message) implements FlowShape {}

    record PushNotificationShape(String id, double x, double y,
            String pushTemplate) implements FlowShape {}

    record RunDataTransformShape(String id, double x, double y,
            String dataTransformRef) implements FlowShape {}

    record SearchDuplicateCasesShape(String id, double x, double y,
            String caseMatchRuleId) implements FlowShape {}

    record SendEmailShape(String id, double x, double y,
            String emailTo, String correspondenceRef) implements FlowShape {}

    record SendNotificationShape(String id, double x, double y,
            String notificationRule) implements FlowShape {}

    record UpdateCaseShape(String id, double x, double y,
            String targetCase, String dataTransformRef) implements FlowShape {}

    record WaitShape(String id, double x, double y,
            String waitCondition, int timeoutMinutes) implements FlowShape {}

    // ════════════════════════════════════════════════════════════════════════════
    // CONVERSATION SHAPES (4)
    // ════════════════════════════════════════════════════════════════════════════

    record AskQuestionShape(String id, double x, double y,
            String questionText, String format) implements FlowShape {}

    record SendMessageShape(String id, double x, double y,
            String messageText) implements FlowShape {}

    record ConversationFlowShape(String id, double x, double y,
            String conversationProcess) implements FlowShape {}

    record CustomEventShape(String id, double x, double y,
            String eventName) implements FlowShape {}

    // ════════════════════════════════════════════════════════════════════════════
    // ENUMS
    // ════════════════════════════════════════════════════════════════════════════

    enum JoinType { ALL, ANY }
}
