package vn.com.fecredit.bpm.reporting.domain;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

@Entity
@Table(name = "report_definitions")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ReportDefinition {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true)
    private String name;

    @Column
    private String label;

    private String applyTo; // The class name this report runs on

    @OneToMany(mappedBy = "reportDefinition", cascade = CascadeType.ALL, orphanRemoval = true)
    @com.fasterxml.jackson.annotation.JsonIgnore
    private List<ReportColumn> columns;

    @OneToMany(mappedBy = "reportDefinition", cascade = CascadeType.ALL, orphanRemoval = true)
    @com.fasterxml.jackson.annotation.JsonIgnore
    private List<ReportFilter> filters;

    private String ruleset;
    private String version;
    @Builder.Default
    private Boolean scheduled = false;
}
