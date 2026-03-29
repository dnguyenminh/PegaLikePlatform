package vn.com.fecredit.bpm.agentic.domain;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.Instant;

@Entity
@Table(name = "agent_traces")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AgentTraceEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "execution_id")
    private AgentExecutionEntity execution;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "agent_id")
    private AIAgentEntity agent;

    private String action;

    @Column(columnDefinition = "TEXT")
    private String reasoning;

    @Column(name = "tool_call", columnDefinition = "TEXT")
    private String toolCall;

    @Column(name = "input_data", columnDefinition = "TEXT")
    private String inputData;

    @Column(name = "output_data", columnDefinition = "TEXT")
    private String outputData;

    private Double confidence;

    @Column(name = "human_approved")
    private Boolean humanApproved;

    @Column(name = "operator_id")
    private String operatorId;

    @Builder.Default
    private Instant timestamp = Instant.now();
}
