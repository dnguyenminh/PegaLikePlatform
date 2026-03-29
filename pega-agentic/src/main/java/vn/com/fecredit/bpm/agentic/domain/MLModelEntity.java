package vn.com.fecredit.bpm.agentic.domain;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.Instant;

@Entity
@Table(name = "ml_models")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MLModelEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "model_type", length = 50)
    private String modelType;

    @Column(name = "target_outcome")
    private String targetOutcome;

    private String status;

    @Column(name = "context_class")
    private String contextClass;

    @Column(name = "learning_rate")
    @Builder.Default
    private Double learningRate = 0.1;

    @Column(name = "exploration_rate")
    @Builder.Default
    private Double explorationRate = 0.05;

    @Builder.Default
    private Instant createdAt = Instant.now();

    @Builder.Default
    private Instant updatedAt = Instant.now();
}
