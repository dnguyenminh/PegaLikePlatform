package vn.com.fecredit.bpm.workflow.domain;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.node.JsonNodeFactory;
import lombok.*;

import java.time.Instant;
import java.util.UUID;

/**
 * Spec-compliant FlowInstance DTO/domain object.
 * NOT a JPA entity — the actual entity is {@code workflow.domain.workflow.FlowInstance}.
 * Used by FlowExecutionServiceImpl and FlowInstanceJpaRepository (which is currently
 * disabled until migration is complete).
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class FlowInstance {

    @Builder.Default
    private UUID id = UUID.randomUUID();

    private String caseId;
    private String flowName;
    private String currentShape;

    @Builder.Default
    private FlowInstanceStatus status = FlowInstanceStatus.RUNNING;

    @Builder.Default
    private Instant startedAt = Instant.now();

    private Instant completedAt;

    @Builder.Default
    private JsonNode executionLog = JsonNodeFactory.instance.arrayNode();

    private boolean isWaiting;
    private String waitType;
    private Instant waitUntil;
    private String waitCondition;
}
