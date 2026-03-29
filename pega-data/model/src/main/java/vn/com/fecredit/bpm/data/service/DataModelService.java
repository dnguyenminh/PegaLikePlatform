package vn.com.fecredit.bpm.data.service;

import vn.com.fecredit.bpm.core.core.rule.BaseRule;
import vn.com.fecredit.bpm.core.service.RuleResolutionService;
import vn.com.fecredit.bpm.core.domain.ClassRule;
import vn.com.fecredit.bpm.data.domain.PropertyRule;
import vn.com.fecredit.bpm.core.repository.ClassRepository;
import vn.com.fecredit.bpm.data.repository.PropertyRepository;
import org.springframework.stereotype.Service;
import java.util.Map;
import java.util.List;
import java.util.ArrayList;

@Service
public class DataModelService {
    private final ClassRepository classRepository;
    private final PropertyRepository propertyRepository;
    private final RuleResolutionService ruleResolutionService;

    public DataModelService(ClassRepository classRepository, 
                            PropertyRepository propertyRepository,
                            RuleResolutionService ruleResolutionService) {
        this.classRepository = classRepository;
        this.propertyRepository = propertyRepository;
        this.ruleResolutionService = ruleResolutionService;
    }

    public List<ClassRule> getAllClasses() {
        return classRepository.findAll();
    }

    public ClassRule saveClass(ClassRule classRule) {
        java.time.LocalDateTime now = java.time.LocalDateTime.now();
        String currentOperator = "LSA-Antigravity"; // To be replaced by actual user sync

        // Provide defaults for required fields when omitted in test payloads
        if (classRule.getLabel() == null || classRule.getLabel().isBlank()) {
            classRule.setLabel(classRule.getName());
        }
        if (classRule.getRuleset() == null || classRule.getRuleset().isBlank()) {
            classRule.setRuleset("Default");
        }
        if (classRule.getVersion() == null || classRule.getVersion().isBlank()) {
            classRule.setVersion("1.0");
        }
        if (classRule.getClassType() == null || classRule.getClassType().isBlank()) {
            classRule.setClassType("CONCRETE");
        }

        if (classRule.getId() == null) {
            classRule.setPxCreateOperator(currentOperator);
            classRule.setPxCreateDateTime(now);
        }
        classRule.setPxUpdateOperator(currentOperator);
        classRule.setPxUpdateDateTime(now);
        
        return classRepository.save(classRule);
    }

    public List<PropertyRule> getAllProperties() {
        return propertyRepository.findAll();
    }

    public void deleteClass(String className) {
        classRepository.findByName(className).ifPresent(classRepository::delete);
    }

    public Object exportClass(String className) {
        var classRule = classRepository.findByName(className);
        if (classRule.isEmpty()) {
            return Map.of("error", "Class not found: " + className);
        }
        var properties = getPropertiesByClass(className);
        return Map.of("class", classRule.get(), "properties", properties);
    }

    public List<PropertyRule> getPropertiesByClass(String className) {
        return ruleResolutionService.resolveRules(className, propertyRepository::findByClassName);
    }

    public PropertyRule saveProperty(PropertyRule propertyRule) {
        // Provide defaults for required fields when payload omits them
        if (propertyRule.getLabel() == null || propertyRule.getLabel().isBlank()) {
            propertyRule.setLabel(propertyRule.getName());
        }
        if (propertyRule.getRuleset() == null || propertyRule.getRuleset().isBlank()) {
            propertyRule.setRuleset("Default");
        }
        if (propertyRule.getVersion() == null || propertyRule.getVersion().isBlank()) {
            propertyRule.setVersion("1.0");
        }
        return propertyRepository.save(propertyRule);
    }
}
