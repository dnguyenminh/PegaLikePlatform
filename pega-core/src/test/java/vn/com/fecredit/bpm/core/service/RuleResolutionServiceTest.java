package vn.com.fecredit.bpm.core.service;

import vn.com.fecredit.bpm.core.domain.ClassRule;
import vn.com.fecredit.bpm.core.domain.DataTransformRule;
import vn.com.fecredit.bpm.core.repository.ClassRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class RuleResolutionServiceTest {

    private RuleResolutionService ruleResolutionService;

    @Mock
    private ClassRepository classRepository;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
        ruleResolutionService = new RuleResolutionService(classRepository);
    }

    @Test
    void shouldResolveDataTransformAcrossInheritance() {
        // Given: A-B inherits from A (Pattern)
        ClassRule classA = ClassRule.builder()
                .name("A")
                .patternInheritance(true)
                .ruleset("Base")
                .version("01-01-01")
                .build();
        ClassRule classAB = ClassRule.builder()
                .name("A-B")
                .patternInheritance(true)
                .ruleset("App")
                .version("01-01-01")
                .build();

        when(classRepository.findByName("A")).thenReturn(Optional.of(classA));
        when(classRepository.findByName("A-B")).thenReturn(Optional.of(classAB));

        // Rules: DT1 in class A, DT1 in class A-B (Shadowing), DT2 only in A
        DataTransformRule dt1A = DataTransformRule.builder()
                .name("InitialSetup")
                .className("A")
                .ruleset("Base")
                .version("01-01-01")
                .build();
        DataTransformRule dt1AB = DataTransformRule.builder()
                .name("InitialSetup")
                .className("A-B")
                .ruleset("App")
                .version("01-01-01")
                .build();
        DataTransformRule dt2A = DataTransformRule.builder()
                .name("GlobalLogs")
                .className("A")
                .ruleset("Base")
                .version("01-01-01")
                .build();

        // Mock Loader
        List<DataTransformRule> resolved = ruleResolutionService.resolveRules("A-B", className -> {
            if ("A-B".equals(className)) return List.of(dt1AB);
            if ("A".equals(className)) return List.of(dt1A, dt2A);
            return List.of();
        });

        // Then
        assertEquals(2, resolved.size());
        
        DataTransformRule finalDT1 = resolved.stream().filter(r -> r.getName().equals("InitialSetup")).findFirst().get();
        assertEquals("A-B", finalDT1.getClassName(), "Should pick the closest class (Shadowing)");

        DataTransformRule finalDT2 = resolved.stream().filter(r -> r.getName().equals("GlobalLogs")).findFirst().get();
        assertEquals("A", finalDT2.getClassName(), "Should resolve from parent");
    }
}
