package vn.com.fecredit.bpm.ui.engine;

import vn.com.fecredit.bpm.ui.domain.ui.SectionDefinition;
import vn.com.fecredit.bpm.ui.repository.SectionRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Map;
import java.util.Optional;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class UIEngineTest {

    @Mock SectionRepository sectionRepo;

    UIEngine uiEngine;
    ObjectMapper objectMapper = new ObjectMapper();

    @BeforeEach
    void setUp() {
        uiEngine = new UIEngine(sectionRepo, objectMapper);
    }

    // ── Render Consistency ──────────────────────────────────────────────

    @Test
    void getRenderSpec_shouldReturnConsistentStructure() {
        var harness = new SectionDefinition();
        harness.setName("pyPerform");
        harness.setClassName("Work-Order");
        harness.setHarnessType("Perform");
        harness.setLayoutJson("{\"type\":\"Region\",\"children\":[]}");
        harness.setActionsJson("[{\"name\":\"Submit\",\"type\":\"FlowAction\"}]");

        when(sectionRepo.findByClassName("Work-Order")).thenReturn(List.of(harness));

        var spec = uiEngine.getRenderSpec("Work-Order", "Perform");

        assertThat(spec).containsKeys("className", "harnessType", "harnessName", "layout", "actions", "sections");
        assertThat(spec.get("className")).isEqualTo("Work-Order");
        assertThat(spec.get("harnessType")).isEqualTo("Perform");
        assertThat(spec.get("harnessName")).isEqualTo("pyPerform");
    }

    @Test
    void getRenderSpec_shouldReturnEmptySpecWhenNoHarness() {
        when(sectionRepo.findByClassName("Unknown-Class")).thenReturn(List.of());

        var spec = uiEngine.getRenderSpec("Unknown-Class", "Perform");

        assertThat(spec.get("className")).isEqualTo("Unknown-Class");
        assertThat(spec).doesNotContainKey("harnessName");
    }

    @Test
    void getRenderSpec_shouldBeDeterministic() {
        var harness = new SectionDefinition();
        harness.setName("pyPerform");
        harness.setClassName("Work-Order");
        harness.setHarnessType("Perform");
        harness.setLayoutJson("{\"type\":\"Region\"}");

        when(sectionRepo.findByClassName("Work-Order")).thenReturn(List.of(harness));

        var spec1 = uiEngine.getRenderSpec("Work-Order", "Perform");
        var spec2 = uiEngine.getRenderSpec("Work-Order", "Perform");

        // Same input → same output (render consistency)
        assertThat(spec1.get("harnessName")).isEqualTo(spec2.get("harnessName"));
        assertThat(spec1.get("className")).isEqualTo(spec2.get("className"));
    }

    // ── Form Data Preservation ──────────────────────────────────────────

    @Test
    void saveSection_shouldPreserveAllFields() {
        var section = new SectionDefinition();
        section.setName("OrderDetails");
        section.setClassName("Work-Order");
        section.setSectionType("Form");
        section.setLayoutJson("{\"type\":\"Region\",\"children\":[{\"type\":\"TextInput\",\"config\":{\"property\":\".OrderNumber\"}}]}");
        section.setConditionsJson("[{\"target\":\".Amount\",\"visibility\":\"isHighValue\"}]");

        when(sectionRepo.save(any())).thenReturn(section);

        var saved = uiEngine.saveSection(section);

        assertThat(saved.getName()).isEqualTo("OrderDetails");
        assertThat(saved.getLayoutJson()).contains("OrderNumber");
        assertThat(saved.getConditionsJson()).contains("isHighValue");
    }

    @Test
    void resolveSection_shouldFindByNameAndClass() {
        var section = new SectionDefinition();
        section.setName("CustomerDetails");
        section.setClassName("Data-Customer");

        when(sectionRepo.findByNameAndClassName("CustomerDetails", "Data-Customer"))
                .thenReturn(Optional.of(section));

        var result = uiEngine.resolveSection("CustomerDetails", "Data-Customer");

        assertThat(result).isPresent();
        assertThat(result.get().getName()).isEqualTo("CustomerDetails");
    }

    @Test
    void renderFormForCase_shouldDelegateToGetRenderSpec() {
        when(sectionRepo.findByClassName("Work-Order")).thenReturn(List.of());

        var result = uiEngine.renderFormForCase("CASE-001", "Work-Order");

        assertThat(result).containsKey("className");
        assertThat(result.get("className")).isEqualTo("Work-Order");
        assertThat(result.get("harnessType")).isEqualTo("Perform");
    }
}
