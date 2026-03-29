package vn.com.fecredit.bpm.reporting.domain;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "report_filters")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ReportFilter {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String propertyPath;

    @Column(nullable = false)
    private String operator; // e.g., EQUALS, CONTAINS, GREATER_THAN

    @Column(name = "filter_value")
    private String value;

    @ManyToOne
    @JoinColumn(name = "report_definition_id")
    private ReportDefinition reportDefinition;
}
