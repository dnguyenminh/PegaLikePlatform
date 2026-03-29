package vn.com.fecredit.bpm.workflow.domain.workflow;

import jakarta.persistence.*;
import lombok.*;

/**
 * Definition of a Wait Step within a flow.
 */
@Entity
@Table(name = "wait_step_definitions")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class WaitStepDefinition {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String flowName;

    @Column(nullable = false)
    private String shapeId;

    @Column(nullable = false)
    private String waitType; // TIMER, CASE_DEPENDENCY

    // Timer specific
    private Long durationSeconds;
    
    // Case dependency specific
    private String dependentCaseType;
    private String dependentStatus; // e.g., Resolved-Completed

    @Column(nullable = false)
    private String ruleset;

    @Column(nullable = false)
    private String version;
}
