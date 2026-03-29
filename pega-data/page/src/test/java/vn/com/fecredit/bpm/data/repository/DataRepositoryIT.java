package vn.com.fecredit.bpm.data.repository;

import vn.com.fecredit.bpm.data.TestApplication;
import vn.com.fecredit.bpm.core.domain.ClassRule;
import vn.com.fecredit.bpm.core.repository.ClassRepository;
import vn.com.fecredit.bpm.data.domain.PropertyRule;
import vn.com.fecredit.bpm.data.domain.data.DataPageDefinition;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;

@org.springframework.boot.test.context.SpringBootTest
@org.springframework.test.context.ActiveProfiles("test")
@org.junit.jupiter.api.condition.EnabledIfSystemProperty(named = "spring.profiles.active", matches = ".*integration.*")
class DataRepositoryIT {

    @Autowired
    private DataPageRepository dataPageRepo;

    @Autowired
    private ClassRepository classRepo;

    @Autowired
    private PropertyRepository propertyRepo;

    @Test
    void shouldFindPropertiesViaInheritance() {
        vn.com.fecredit.bpm.core.service.RuleResolutionService ruleResolutionService = new vn.com.fecredit.bpm.core.service.RuleResolutionService(classRepo);
        vn.com.fecredit.bpm.data.service.DataModelService dataModelService = 
            new vn.com.fecredit.bpm.data.service.DataModelService(classRepo, propertyRepo, ruleResolutionService);

        // 1. Parent Class
        ClassRule parent = new ClassRule();
        parent.setName("Work-Object");
        parent.setLabel("Work Object");
        parent.setRuleset("Pega-Core");
        parent.setVersion("01-01-01");
        parent.setClassType("ABSTRACT");
        classRepo.save(parent);

        PropertyRule p1 = new PropertyRule();
        p1.setName("pyID");
        p1.setClassName("Work-Object");
        p1.setLabel("ID");
        p1.setType("Text");
        p1.setRuleset("Pega-Core");
        p1.setVersion("01-01-01");
        propertyRepo.save(p1);

        // 2. Child Class with Pattern Inheritance (Work-Object-MyCase)
        ClassRule child = new ClassRule();
        child.setName("Work-Object-MyCase");
        child.setLabel("My Case");
        child.setRuleset("MyApp");
        child.setVersion("01-01-01");
        child.setClassType("CONCRETE");
        child.setPatternInheritance(true); // Pattern inheritance on
        classRepo.save(child);

        PropertyRule p2 = new PropertyRule();
        p2.setName("myProp");
        p2.setClassName("Work-Object-MyCase");
        p2.setLabel("My Prop");
        p2.setType("Text");
        p2.setRuleset("MyApp");
        p2.setVersion("01-01-01");
        propertyRepo.save(p2);

        // When
        List<PropertyRule> inheritedProps = dataModelService.getPropertiesByClass("Work-Object-MyCase");

        // Then
        assertEquals(2, inheritedProps.size());
        assertTrue(inheritedProps.stream().anyMatch(p -> p.getName().equals("pyID")));
        assertTrue(inheritedProps.stream().anyMatch(p -> p.getName().equals("myProp")));
    }

    @Test
    void shouldHandlePropertyShadowing() {
        vn.com.fecredit.bpm.core.service.RuleResolutionService ruleResolutionService = new vn.com.fecredit.bpm.core.service.RuleResolutionService(classRepo);
        vn.com.fecredit.bpm.data.service.DataModelService dataModelService = 
            new vn.com.fecredit.bpm.data.service.DataModelService(classRepo, propertyRepo, ruleResolutionService);

        // 1. Parent Class with Prop
        ClassRule parent = new ClassRule();
        parent.setName("Work-Base");
        parent.setLabel("Work Base"); // Added
        parent.setRuleset("Base");
        parent.setVersion("1.0");
        parent.setClassType("ABSTRACT");
        classRepo.save(parent);

        PropertyRule pParent = new PropertyRule();
        pParent.setName("Status");
        pParent.setClassName("Work-Base");
        pParent.setLabel("Parent Status");
        pParent.setType("Text"); // Added
        pParent.setRuleset("Base"); // Added
        pParent.setVersion("01-01-01"); // Added
        propertyRepo.save(pParent);

        // 2. Child Class with same Prop (Override)
        ClassRule child = new ClassRule();
        child.setName("Work-Base-Child");
        child.setLabel("Work Base Child"); // Added
        child.setRuleset("App");
        child.setVersion("1.0");
        child.setClassType("CONCRETE");
        child.setPatternInheritance(true);
        classRepo.save(child);

        PropertyRule pChild = new PropertyRule();
        pChild.setName("Status");
        pChild.setClassName("Work-Base-Child");
        pChild.setLabel("Child Status");
        pChild.setType("Text"); // Added
        pChild.setRuleset("App"); // Added
        pChild.setVersion("01-01-01"); // Added
        propertyRepo.save(pChild);

        // When
        List<PropertyRule> resolvedProps = dataModelService.getPropertiesByClass("Work-Base-Child");

        // Then
        // Should only have 1 "Status" property, and it should be the Child's version
        long statusCount = resolvedProps.stream().filter(p -> p.getName().equals("Status")).count();
        assertEquals(1, statusCount);
        
        PropertyRule resolvedStatus = resolvedProps.stream()
                .filter(p -> p.getName().equals("Status"))
                .findFirst().get();
        assertEquals("Child Status", resolvedStatus.getLabel());
    }

    @Test
    void shouldPrioritizePatternOverDirectedInheritance() {
        // Pega Resolution Order: Pattern Parents > Directed Parent
        vn.com.fecredit.bpm.core.service.RuleResolutionService ruleResolutionService = new vn.com.fecredit.bpm.core.service.RuleResolutionService(classRepo);
        vn.com.fecredit.bpm.data.service.DataModelService dataModelService = 
            new vn.com.fecredit.bpm.data.service.DataModelService(classRepo, propertyRepo, ruleResolutionService);

        // 1. Directed Parent (D)
        ClassRule directedParent = new ClassRule();
        directedParent.setName("Directed-Parent");
        directedParent.setLabel("Directed Parent");
        directedParent.setRuleset("Base");
        directedParent.setVersion("1.0");
        directedParent.setClassType("ABSTRACT");
        classRepo.save(directedParent);

        PropertyRule pDirected = new PropertyRule();
        pDirected.setName("ConflictProp");
        pDirected.setClassName("Directed-Parent");
        pDirected.setLabel("FROM DIRECTED");
        pDirected.setType("Text");
        pDirected.setRuleset("Base");
        pDirected.setVersion("01-01-01");
        propertyRepo.save(pDirected);

        // 2. Pattern Parent (A-B)
        ClassRule patternParent = new ClassRule();
        patternParent.setName("A-B");
        patternParent.setLabel("A-B Parent");
        patternParent.setRuleset("Base");
        patternParent.setVersion("1.0");
        patternParent.setClassType("ABSTRACT");
        classRepo.save(patternParent);

        PropertyRule pPattern = new PropertyRule();
        pPattern.setName("ConflictProp");
        pPattern.setClassName("A-B");
        pPattern.setLabel("FROM PATTERN");
        pPattern.setType("Text");
        pPattern.setRuleset("Base");
        pPattern.setVersion("01-01-01");
        propertyRepo.save(pPattern);

        // 3. Child Class (A-B-C)
        ClassRule child = new ClassRule();
        child.setName("A-B-C");
        child.setLabel("A-B-C Child");
        child.setRuleset("App");
        child.setVersion("1.0");
        child.setClassType("CONCRETE");
        child.setPatternInheritance(true);
        child.setDirectedInheritance("Directed-Parent");
        classRepo.save(child);

        // When
        List<PropertyRule> resolvedProps = dataModelService.getPropertiesByClass("A-B-C");

        // Then
        PropertyRule conflict = resolvedProps.stream()
                .filter(p -> p.getName().equals("ConflictProp"))
                .findFirst().get();
        
        // Pega Resolution: A-B (Pattern) must be checked before Directed-Parent (Directed)
        assertEquals("FROM PATTERN", conflict.getLabel());
    }

    @Test
    void shouldResolveHighestVersionOfProperty() {
        vn.com.fecredit.bpm.core.service.RuleResolutionService ruleResolutionService = new vn.com.fecredit.bpm.core.service.RuleResolutionService(classRepo);
        vn.com.fecredit.bpm.data.service.DataModelService dataModelService = 
            new vn.com.fecredit.bpm.data.service.DataModelService(classRepo, propertyRepo, ruleResolutionService);

        // 1. Class
        ClassRule c = new ClassRule();
        c.setName("Data-Vehicle");
        c.setLabel("Vehicle");
        c.setRuleset("Auto");
        c.setVersion("01-01-01");
        c.setClassType("CONCRETE");
        classRepo.save(c);

        // 2. Property Version 01-01-01
        PropertyRule v1 = new PropertyRule();
        v1.setName("VIN");
        v1.setClassName("Data-Vehicle");
        v1.setLabel("Vehicle ID (V1)");
        v1.setType("Text");
        v1.setRuleset("Auto");
        v1.setVersion("01-01-01");
        propertyRepo.save(v1);

        // 3. Property Version 01-01-02 (Highest)
        PropertyRule v2 = new PropertyRule();
        v2.setName("VIN");
        v2.setClassName("Data-Vehicle");
        v2.setLabel("Vehicle ID (V2)");
        v2.setType("Text");
        v2.setRuleset("Auto");
        v2.setVersion("01-01-02");
        propertyRepo.save(v2);

        // When
        List<PropertyRule> resolvedProps = dataModelService.getPropertiesByClass("Data-Vehicle");

        // Then
        assertEquals(1, resolvedProps.size());
        assertEquals("Vehicle ID (V2)", resolvedProps.get(0).getLabel());
        assertEquals("01-01-02", resolvedProps.get(0).getVersion());
    }

    @Test
    void shouldSaveAndFindDataPageByName() {
        DataPageDefinition dp = new DataPageDefinition();
        dp.setName("D_IntegrationTest");
        dp.setSourceType("Connector");
        dp.setObjectClass("Data-Test");
        
        dataPageRepo.save(dp);

        Optional<DataPageDefinition> found = dataPageRepo.findByName("D_IntegrationTest");
        assertTrue(found.isPresent());
        assertEquals("Data-Test", found.get().getObjectClass());
    }

    @Test
    void shouldSaveAndFindClassByName() {
        ClassRule classRule = new ClassRule();
        classRule.setName("Work-MyCase");
        classRule.setLabel("My Case");
        classRule.setRuleset("MyRules");
        classRule.setVersion("1.0");
        classRule.setClassType("CONCRETE");
        
        classRepo.save(classRule);

        Optional<ClassRule> found = classRepo.findByName("Work-MyCase");
        assertTrue(found.isPresent());
        assertEquals("MyRules", found.get().getRuleset());
    }

    @Test
    void shouldFindPropertiesByClassName() {
        PropertyRule p1 = new PropertyRule();
        p1.setName("Prop1");
        p1.setClassName("Data-C1");
        p1.setLabel("Prop 1");
        p1.setType("Text");
        p1.setRuleset("Rules");
        p1.setVersion("01-01-01");
        propertyRepo.save(p1);

        List<PropertyRule> props = propertyRepo.findByClassName("Data-C1");
        assertEquals(1, props.size());
        assertEquals("Prop1", props.get(0).getName());
    }
}
