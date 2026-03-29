package vn.com.fecredit.bpm.agentic.domain;

import java.util.List;

/**
 * AI-generated Case Type definition from a GenAI Blueprint.
 * Contains stages, processes, and steps that define the case lifecycle.
 *
 * @param name        case type name (e.g. "LoanApplication")
 * @param description human-readable description
 * @param stages      ordered list of stages in the case lifecycle
 */
public record GeneratedCaseType(
        String name,
        String description,
        List<Stage> stages
) {
    public GeneratedCaseType {
        if (name == null || name.isBlank()) throw new IllegalArgumentException("name must not be blank");
        if (stages == null) stages = List.of();
    }

    /**
     * A stage in the case lifecycle.
     *
     * @param name       stage name
     * @param type       transition type: "AUTO", "MANUAL", "CONDITIONAL"
     * @param processes  processes within this stage
     */
    public record Stage(String name, String type, List<Process> processes) {
        public Stage {
            if (name == null || name.isBlank()) throw new IllegalArgumentException("stage name must not be blank");
            if (type == null || type.isBlank()) type = "MANUAL";
            if (processes == null) processes = List.of();
        }
    }

    /**
     * A process within a stage.
     *
     * @param name  process name
     * @param steps steps within this process
     */
    public record Process(String name, List<Step> steps) {
        public Process {
            if (name == null || name.isBlank()) throw new IllegalArgumentException("process name must not be blank");
            if (steps == null) steps = List.of();
        }
    }

    /**
     * A step within a process.
     *
     * @param name     step name
     * @param stepType step type: "COLLECT_INFORMATION", "APPROVAL", "AUTOMATION", "SEND_NOTIFICATION"
     */
    public record Step(String name, String stepType) {
        public Step {
            if (name == null || name.isBlank()) throw new IllegalArgumentException("step name must not be blank");
            if (stepType == null || stepType.isBlank()) stepType = "COLLECT_INFORMATION";
        }
    }
}
