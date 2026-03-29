package vn.com.fecredit.bpm.agentic.domain;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.Instant;

@Entity
@Table(name = "agent_executions")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AgentExecutionEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "agent_id")
    private AIAgentEntity agent;

    @Column(name = "case_id")
    private String caseId;

    private String status;

    @Builder.Default
    private Instant startTime = Instant.now();

    private Instant endTime;

    @Builder.Default
    private Integer tokensUsed = 0;

    @Builder.Default
    private Long latencyMs = 0L;
}
