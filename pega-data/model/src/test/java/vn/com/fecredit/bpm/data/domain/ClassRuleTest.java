package vn.com.fecredit.bpm.data.domain;
 
import vn.com.fecredit.bpm.core.domain.ClassRule;

import org.junit.jupiter.api.Test;
import static org.assertj.core.api.Assertions.assertThat;

import java.time.LocalDateTime;
import java.util.List;

class ClassRuleTest {

    @Test
    void shouldCreateClassRuleWithNewFields() {
        ClassRule classRule = ClassRule.builder()
                .name("Data-Vehicle")
                .label("Vehicle")
                .classCategory("Data")
                .classUsage("Component")
                .isAbstract(false)
                .classType("CONCRETE")
                .tableName("pr_data_vehicle")
                .historyClass("History-Data-Vehicle")
                .ruleset("Pega-Vehicle")
                .version("01-01-01")
                .keys(List.of("pyID"))
                .pxCreateDateTime(LocalDateTime.now())
                .pxCreateOperator("admin@pega.com")
                .build();

        assertThat(classRule.getName()).isEqualTo("Data-Vehicle");
        assertThat(classRule.getClassCategory()).isEqualTo("Data");
        assertThat(classRule.getClassUsage()).isEqualTo("Component");
        assertThat(classRule.getTableName()).isEqualTo("pr_data_vehicle");
        assertThat(classRule.getHistoryClass()).isEqualTo("History-Data-Vehicle");
        assertThat(classRule.isAbstract()).isFalse();
    }
}
