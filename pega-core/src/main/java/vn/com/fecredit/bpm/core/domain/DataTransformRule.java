package vn.com.fecredit.bpm.core.domain;

import vn.com.fecredit.bpm.core.core.rule.BaseRule;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Example of another Rule type following the same resolution principles.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DataTransformRule implements BaseRule {
    private String name;
    private String className;
    private String ruleset;
    private String version;
    
    private String label;
    private String definition; // Logic for the transform

    @Override
    public String getVersion() { return version; }

    @Override
    public String getRuleKey() {
        return name; // Pega: Rules of same name & class but different versions/rulesets
    }
}
