package vn.com.fecredit.bpm.workflow.domain;

import com.fasterxml.jackson.annotation.JsonSubTypes;
import com.fasterxml.jackson.annotation.JsonTypeInfo;

import java.util.List;
import java.util.Map;

/**
 * Activity Definition — sequential steps that execute methods.
 * Equivalent to Pega Rule-Obj-Activity.
 *
 * <p>Design spec §10: Activity = ordered list of steps, each calling a method
 * (Property-Set, Obj-Save, Connect-REST, Page-New, etc.).
 */
public record ActivityDefinition(
        String activityName,
        String appliesTo,
        List<ActivityStep> steps,
        List<ActivityPage> pages,
        Map<String, String> parameters
) {

    /**
     * A single step in an Activity.
     */
    public record ActivityStep(
            int stepNumber,
            ActivityMethod method,
            String whenCondition,
            String jumpTo,
            String description
    ) {}

    /**
     * Page declaration for Activity local data.
     */
    public record ActivityPage(
            String pageName,
            String className,
            String mode
    ) {}

    /**
     * Sealed interface for Activity methods — type-safe dispatch.
     */
    @JsonTypeInfo(use = JsonTypeInfo.Id.NAME, property = "type")
    @JsonSubTypes({
            @JsonSubTypes.Type(value = ActivityMethod.PropertySet.class, name = "Property-Set"),
            @JsonSubTypes.Type(value = ActivityMethod.ObjSave.class, name = "Obj-Save"),
            @JsonSubTypes.Type(value = ActivityMethod.ObjOpen.class, name = "Obj-Open"),
            @JsonSubTypes.Type(value = ActivityMethod.ConnectRest.class, name = "Connect-REST"),
            @JsonSubTypes.Type(value = ActivityMethod.PageNew.class, name = "Page-New"),
            @JsonSubTypes.Type(value = ActivityMethod.PageRemove.class, name = "Page-Remove"),
            @JsonSubTypes.Type(value = ActivityMethod.CallActivity.class, name = "Call-Activity"),
            @JsonSubTypes.Type(value = ActivityMethod.ApplyDataTransform.class, name = "Apply-DataTransform"),
            @JsonSubTypes.Type(value = ActivityMethod.PublishEvent.class, name = "Publish-Event"),
            @JsonSubTypes.Type(value = ActivityMethod.Log.class, name = "Log")
    })
    public sealed interface ActivityMethod permits
            ActivityMethod.PropertySet, ActivityMethod.ObjSave, ActivityMethod.ObjOpen,
            ActivityMethod.ConnectRest, ActivityMethod.PageNew, ActivityMethod.PageRemove,
            ActivityMethod.CallActivity, ActivityMethod.ApplyDataTransform,
            ActivityMethod.PublishEvent, ActivityMethod.Log {

        record PropertySet(String propertyPath, String valueExpression) implements ActivityMethod {}
        record ObjSave(String pageName) implements ActivityMethod {}
        record ObjOpen(String pageName, String className, Map<String, String> keys) implements ActivityMethod {}
        record ConnectRest(String connectorName, Map<String, String> inputMapping,
                           Map<String, String> outputMapping) implements ActivityMethod {}
        record PageNew(String pageName, String className) implements ActivityMethod {}
        record PageRemove(String pageName) implements ActivityMethod {}
        record CallActivity(String activityName, Map<String, String> parameterMapping) implements ActivityMethod {}
        record ApplyDataTransform(String transformName) implements ActivityMethod {}
        record PublishEvent(String eventType, Map<String, String> eventData) implements ActivityMethod {}
        record Log(String message, String level) implements ActivityMethod {}
    }
}
