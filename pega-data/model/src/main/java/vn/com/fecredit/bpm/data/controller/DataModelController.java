package vn.com.fecredit.bpm.data.controller;

import vn.com.fecredit.bpm.core.domain.ClassRule;
import vn.com.fecredit.bpm.data.domain.PropertyRule;
import vn.com.fecredit.bpm.data.service.DataModelService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/datamodel")
@CrossOrigin(origins = "*")
public class DataModelController {
    private final DataModelService dataModelService;

    public DataModelController(DataModelService dataModelService) {
        this.dataModelService = dataModelService;
    }

    @GetMapping("/classes")
    public List<ClassRule> getAllClasses() {
        return dataModelService.getAllClasses();
    }

    @PostMapping("/classes")
    public ClassRule createClass(@RequestBody ClassRule classRule) {
        return dataModelService.saveClass(classRule);
    }

    @GetMapping("/classes/{className}/properties")
    public List<PropertyRule> getProperties(@PathVariable String className) {
        return dataModelService.getPropertiesByClass(className);
    }

    @GetMapping("/properties")
    public List<PropertyRule> getAllProperties() {
        return dataModelService.getAllProperties();
    }

    @PostMapping("/properties")
    public PropertyRule createProperty(@RequestBody PropertyRule propertyRule) {
        return dataModelService.saveProperty(propertyRule);
    }

    @DeleteMapping("/classes/{className}")
    public ResponseEntity<Void> deleteClass(@PathVariable String className) {
        dataModelService.deleteClass(className);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/classes/{className}/export")
    public ResponseEntity<Object> exportClass(@PathVariable String className) {
        // For now, return the class definition and its properties.
        return ResponseEntity.ok(dataModelService.exportClass(className));
    }
}
