package vn.com.fecredit.bpm.reporting.domain;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "scheduled_reports")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ScheduledReportEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "report_definition_id", nullable = false)
    private ReportDefinition reportDefinition;

    @Column(nullable = false)
    private String operatorId;

    @Column(nullable = false)
    private String cronExpression;

    @Column
    private LocalDateTime lastRunAt;

    @Column
    private LocalDateTime nextRunAt;

    @Builder.Default
    @Column
    private Boolean active = true;

    @Builder.Default
    @Column
    private String deliveryChannel = "EMAIL";
}
