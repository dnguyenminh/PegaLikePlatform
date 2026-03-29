package vn.com.fecredit.bpm.agentic.domain;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.Instant;
import java.util.Set;

@Entity
@Table(name = "ai_agents")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AIAgentEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(length = 100)
    private String purpose;

    private String role;

    @Column(columnDefinition = "TEXT")
    private String expertise;

    @Column(name = "communication_style", length = 50)
    private String communicationStyle;

    @Column(name = "system_prompt", columnDefinition = "TEXT")
    private String systemPrompt;

    @Column(name = "gen_connect_id", length = 100)
    private String genConnectId;

    @Column(name = "require_human_approval")
    @Builder.Default
    private Boolean requireHumanApproval = true;

    @Column(name = "confidence_threshold")
    @Builder.Default
    private Double confidenceThreshold = 0.7;

    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(
        name = "agent_tool_mapping",
        joinColumns = @JoinColumn(name = "agent_id"),
        inverseJoinColumns = @JoinColumn(name = "tool_id")
    )
    private Set<AgentToolEntity> tools;

    @Builder.Default
    private Instant createdAt = Instant.now();

    @Builder.Default
    private Instant updatedAt = Instant.now();
}
