package vn.com.fecredit.bpm.data.service;

import vn.com.fecredit.bpm.core.domain.ClassRule;
import vn.com.fecredit.bpm.data.domain.PropertyRule;
import vn.com.fecredit.bpm.core.repository.ClassRepository;
import vn.com.fecredit.bpm.core.service.RuleResolutionService;
import vn.com.fecredit.bpm.data.repository.PropertyRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.util.Optional;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

class DataModelServiceTest {

    private DataModelService dataModelService;

    @Mock
    private ClassRepository classRepo;

    @Mock
    private PropertyRepository propertyRepo;

    @Mock
    private RuleResolutionService ruleResolutionService;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
        dataModelService = new DataModelService(classRepo, propertyRepo, ruleResolutionService);
    }

    @Test
    void shouldSaveClassWithDefaults() {
        // Given
        ClassRule classRule = new ClassRule();
        classRule.setName("Data-Customer");

        when(classRepo.save(any())).thenAnswer(i -> i.getArguments()[0]);

        // When
        ClassRule saved = dataModelService.saveClass(classRule);

        // Then
        assertEquals("Data-Customer", saved.getLabel());
        assertEquals("Default", saved.getRuleset());
        assertEquals("CONCRETE", saved.getClassType());
        assertNotNull(saved.getPxCreateDateTime());
    }

    @Test
    void shouldDeleteClass() {
        // Given
        ClassRule classRule = new ClassRule();
        classRule.setName("Data-Old");
        when(classRepo.findByName("Data-Old")).thenReturn(Optional.of(classRule));

        // When
        dataModelService.deleteClass("Data-Old");

        // Then
        verify(classRepo, times(1)).delete(classRule);
    }

    @Test
    void shouldSavePropertyWithDefaults() {
        // Given
        PropertyRule prop = new PropertyRule();
        prop.setName("pyFirstName");
        prop.setClassName("Data-Customer");

        when(propertyRepo.save(any())).thenAnswer(i -> i.getArguments()[0]);

        // When
        PropertyRule saved = dataModelService.saveProperty(prop);

        // Then
        assertEquals("pyFirstName", saved.getLabel());
        assertEquals("Default", saved.getRuleset());
        assertEquals("1.0", saved.getVersion());
    }

    @Test
    void shouldExportClassWithProperties() {
        // Given
        ClassRule classRule = new ClassRule();
        classRule.setName("Data-Customer");
        PropertyRule p1 = new PropertyRule();
        p1.setName("p1");

        when(classRepo.findByName("Data-Customer")).thenReturn(Optional.of(classRule));
        when(ruleResolutionService.resolveRules(any(), any())).thenReturn(java.util.List.of(p1));

        // When
        Map<String, Object> export = (Map<String, Object>) dataModelService.exportClass("Data-Customer");

        // Then
        assertEquals(classRule, export.get("class"));
        assertEquals(1, ((java.util.List<?>) export.get("properties")).size());
    }
}
