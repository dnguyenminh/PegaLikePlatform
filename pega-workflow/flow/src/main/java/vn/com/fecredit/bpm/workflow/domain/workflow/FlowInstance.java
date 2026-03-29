package vn.com.fecredit.bpm.workflow.domain.workflow;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

/**
 * A running instance of a Flow Definition.
 */
@Entity
@Table(name = "flow_instances")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class FlowInstance {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "flow_definition_id")
    private FlowDefinition flowDefinition;

    private String caseId;
    private String currentShapeId;

    @Builder.Default
    private String status = "Active";

    @Lob
    @Column(columnDefinition = "TEXT")
    @Builder.Default
    private String flowDataJson = "{}";

    @Lob
    @Column(columnDefinition = "TEXT")
    private String parallelPathsJson;

    @Builder.Default
    private LocalDateTime startedAt = LocalDateTime.now();
    private LocalDateTime completedAt;
    private String errorInfo;

    // Wait State
    private boolean isWaiting;
    private String waitType; // TIMER, CASE_DEPENDENCY
    private LocalDateTime waitUntil; // For Timer
    private String waitCondition;   // For Case Dependency (e.g., status)
}
