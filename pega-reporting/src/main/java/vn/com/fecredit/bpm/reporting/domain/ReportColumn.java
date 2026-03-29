package vn.com.fecredit.bpm.reporting.domain;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "report_columns")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ReportColumn {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String label;

    @Column(nullable = false)
    private String propertyPath;

    private int displayOrder;

    @ManyToOne
    @JoinColumn(name = "report_definition_id")
    private ReportDefinition reportDefinition;
}
