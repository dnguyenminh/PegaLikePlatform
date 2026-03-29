package vn.com.fecredit.bpm.data.domain;

import org.junit.jupiter.api.Test;
import static org.assertj.core.api.Assertions.assertThat;

class PropertyRuleTest {

    @Test
    void shouldCreatePropertyRuleWithNewFields() {
        PropertyRule property = PropertyRule.builder()
                .className("Data-Vehicle")
                .name("Make")
                .label("Manufacturer")
                .type("Text")
                .control("pxTextInput")
                .maxLength(50)
                .columnName("v_make")
                .ruleset("Pega-Vehicle")
                .version("01-01-01")
                .build();

        assertThat(property.getName()).isEqualTo("Make");
        assertThat(property.getControl()).isEqualTo("pxTextInput");
        assertThat(property.getMaxLength()).isEqualTo(50);
        assertThat(property.getColumnName()).isEqualTo("v_make");
    }

    @Test
    void shouldCreatePageListProperty() {
        PropertyRule property = PropertyRule.builder()
                .className("Data-Order")
                .name("Items")
                .label("Order Items")
                .type("Page List")
                .pageClass("Data-OrderItem")
                .ruleset("Pega-Order")
                .version("01-01-01")
                .build();

        assertThat(property.getType()).isEqualTo("Page List");
        assertThat(property.getPageClass()).isEqualTo("Data-OrderItem");
    }

    @Test
    void shouldCreateCalculatedProperty() {
        PropertyRule property = PropertyRule.builder()
                .className("Data-Order")
                .name("TotalPrice")
                .type("Decimal")
                .isCalculated(true)
                .calculationExpression(".Quantity * .UnitPrice")
                .ruleset("Pega-Order")
                .version("01-01-01")
                .build();

        assertThat(property.isCalculated()).isTrue();
        assertThat(property.getCalculationExpression()).isEqualTo(".Quantity * .UnitPrice");
    }
}
