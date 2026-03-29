package vn.com.fecredit.bpm.workflow.domain.workflow;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

/**
 * Immutable audit trail cho mỗi shape execution trong flow.
 * Maps to Pega's Flow History.
 */
@Entity
@Table(name = "flow_history")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class FlowHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Long flowInstanceId;

    @Column(nullable = false)
    private String shapeId;

    private String shapeType;   // StartShape | AssignmentShape | DecisionShape | ..

    @Column(nullable = false)
    private String action;      // ShapeEntered | ShapeExited | ShapeExecuted

    private String outcome;     // Approve | Reject | TimerExpired | ..
    private String performedBy;

    @Lob
    @Column(columnDefinition = "TEXT")
    private String detailsJson;

    @Builder.Default
    private LocalDateTime executedAt = LocalDateTime.now();
}
