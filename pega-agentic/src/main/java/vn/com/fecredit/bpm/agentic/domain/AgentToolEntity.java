package vn.com.fecredit.bpm.agentic.domain;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.Instant;

@Entity
@Table(name = "agent_tools")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AgentToolEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "tool_type", length = 50)
    private String toolType;

    @Column(name = "implementation_ref", columnDefinition = "TEXT")
    private String implementationRef;

    @Column(name = "input_schema", columnDefinition = "TEXT")
    private String inputSchema;

    @Column(name = "output_schema", columnDefinition = "TEXT")
    private String outputSchema;

    @Column(name = "risk_level", length = 50)
    private String riskLevel;

    @Column(name = "requires_confirmation")
    @Builder.Default
    private Boolean requiresConfirmation = false;

    @Builder.Default
    private Instant createdAt = Instant.now();
}
