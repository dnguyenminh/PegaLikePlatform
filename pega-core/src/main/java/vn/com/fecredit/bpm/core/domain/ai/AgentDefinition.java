package vn.com.fecredit.bpm.core.domain.ai;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

/**
 * AI Agent definition - autonomous worker with goals, tools, and constraints.
 * Maps to Pega Infinity 25's Agent record type.
 */
@Entity
@Table(name = "agent_definitions")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AgentDefinition {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String name;

    private String description;

    @Column(nullable = false)
    private String purpose;

    @Lob
    @Column(columnDefinition = "TEXT")
    private String personaJson;

    @Lob
    @Column(columnDefinition = "TEXT")
    private String toolIdsJson;

    @Lob
    @Column(columnDefinition = "TEXT")
    private String constraintsJson;

    @Lob
    @Column(columnDefinition = "TEXT")
    private String systemPrompt;

    private String genConnectId;
    private String rulesetName;
    private String rulesetVersion;

    @Builder.Default
    private boolean active = true;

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