package vn.com.fecredit.bpm.agentic.domain;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.Instant;

@Entity
@Table(name = "ml_prediction_results")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MLPredictionResultEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "model_id")
    private MLModelEntity model;

    @Column(name = "case_id")
    private String caseId;

    @Column(name = "input_features", columnDefinition = "TEXT")
    private String inputFeatures;

    @Column(name = "predicted_value")
    private String predictedValue;

    private Double propensity;

    @Column(name = "actual_outcome")
    private String actualOutcome;

    @Column(name = "feedback_received_at")
    private Instant feedbackReceivedAt;

    @Builder.Default
    private Instant timestamp = Instant.now();
}
