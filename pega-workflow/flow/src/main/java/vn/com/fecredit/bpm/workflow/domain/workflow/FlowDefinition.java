package vn.com.fecredit.bpm.workflow.domain.workflow;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

/**
 * Flow/Process definition - visual workflow with shapes and connectors.
 * Maps to Pega's Rule-Obj-Flow.
 */
@Entity
@Table(name = "flow_definitions")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class FlowDefinition {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    private String appName;

    @Column(nullable = false)
    private String rulesetName;

    @Column(nullable = false)
    private String rulesetVersion;

    private String appliesTo;

    @Builder.Default
    private String purpose = "Primary";

    @Lob
    @Column(columnDefinition = "TEXT", nullable = false)
    private String shapesJson;

    @Lob
    @Column(columnDefinition = "TEXT", nullable = false)
    private String connectorsJson;

    @Lob
    @Column(columnDefinition = "TEXT")
    private String ticketsJson;

    private String description;

    private String createdBy;
    @Builder.Default
    private LocalDateTime createdAt = LocalDateTime.now();
    @Builder.Default
    private LocalDateTime updatedAt = LocalDateTime.now();

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}