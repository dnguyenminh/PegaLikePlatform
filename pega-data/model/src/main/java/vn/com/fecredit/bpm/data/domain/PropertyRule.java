package vn.com.fecredit.bpm.data.domain;

import vn.com.fecredit.bpm.core.core.rule.BaseRule;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "property_rules")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PropertyRule implements BaseRule {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String className;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String type; // Text, Integer, Decimal, DateTime, TrueFalse, Page, Page List, Page Group

    private String pageClass; // For Page/Page List/Page Group

    private String control;   // UI hint (pxTextInput, pxDropdown, etc.)

    // Validation
    private Integer maxLength;
    private Integer minLength;
    private String validationPattern; // Regex

    // Mapping
    private String columnName; // Database column name

    // Calculation (Declare Expression light)
    private boolean isCalculated;
    private String calculationExpression;

    @Column(nullable = false)
    private String label;

    @Column(nullable = false)
    private String ruleset;

    @Column(nullable = false)
    private String version;

    @Override
    public String getRuleKey() {
        return name;
    }
}
