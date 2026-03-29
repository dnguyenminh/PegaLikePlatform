package vn.com.fecredit.bpm.case_.domain;

import java.util.List;

/**
 * Router Type sealed interface (GAP-028).
 * Defines how assignments are routed to operators or work queues.
 * Extends the existing AssignmentRouter with additional strategies.
 */
public sealed interface RouterType
        permits RouterType.Worklist,
                RouterType.Workbasket,
                RouterType.SkillBased,
                RouterType.RoundRobin,
                RouterType.LeastBusy {

    String description();

    record Worklist(String operatorId) implements RouterType {
        public String description() { return "Route to operator: " + operatorId; }
    }

    record Workbasket(String queueName) implements RouterType {
        public String description() { return "Route to queue: " + queueName; }
    }

    record SkillBased(String skillName, String queueName) implements RouterType {
        public String description() { return "Route by skill: " + skillName; }
    }

    record RoundRobin(List<String> operators) implements RouterType {
        public String description() { return "Round-robin across " + operators.size() + " operators"; }
    }

    record LeastBusy(List<String> operators) implements RouterType {
        public String description() { return "Least-busy among " + operators.size() + " operators"; }
    }
}
