package vn.com.fecredit.bpm.core.command;

import com.fasterxml.jackson.databind.node.ObjectNode;
import java.util.Map;
import java.util.UUID;

/**
 * Shared context passed through the command execution chain.
 * Carries case data, operator info, and execution trace.
 */
public record ExecutionContext(
        String caseId,
        String operatorId,
        UUID tenantId,
        ObjectNode clipboard,
        Map<String, Object> params,
        CommandTrace trace
) {
    public ExecutionContext(String caseId, String operatorId, UUID tenantId, ObjectNode clipboard) {
        this(caseId, operatorId, tenantId, clipboard, Map.of(), new CommandTrace());
    }
}
