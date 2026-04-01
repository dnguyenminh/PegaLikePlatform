package vn.com.fecredit.bpm.core.api;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import vn.com.fecredit.bpm.core.domain.ClassDefinition;
import vn.com.fecredit.bpm.core.service.ClassHierarchyService;

import java.util.List;

/**
 * REST controller for Class Hierarchy management.
 * Endpoints:
 * - GET  /api/v1/classes           — list all classes
 * - POST /api/v1/classes           — create a new class
 * - GET  /api/v1/classes/{className} — get class by name
 */
@RestController
@RequestMapping("/api/v1/classes")
@RequiredArgsConstructor
public class ClassController {

    private final ClassHierarchyService classHierarchyService;

    @GetMapping
    public ResponseEntity<List<ClassDefinition>> getAllClasses() {
        return ResponseEntity.ok(classHierarchyService.getAllClasses());
    }

    @PostMapping
    public ResponseEntity<ClassDefinition> createClass(@RequestBody ClassDefinition definition) {
        ClassDefinition created = classHierarchyService.createClass(definition);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @GetMapping("/{className}")
    public ResponseEntity<ClassDefinition> getClass(@PathVariable String className) {
        return ResponseEntity.ok(classHierarchyService.getClass(className));
    }

    @PutMapping("/{className}")
    public ResponseEntity<ClassDefinition> updateClass(@PathVariable String className,
                                                        @RequestBody ClassDefinition definition) {
        ClassDefinition existing = classHierarchyService.getClass(className);
        var updated = new ClassDefinition(
                className,
                definition.classType() != null ? definition.classType() : existing.classType(),
                definition.inheritsFrom() != null ? definition.inheritsFrom() : existing.inheritsFrom(),
                definition.directedInheritance() != null ? definition.directedInheritance() : existing.directedInheritance(),
                definition.keys() != null ? definition.keys() : existing.keys(),
                definition.description() != null ? definition.description() : existing.description());
        return ResponseEntity.ok(classHierarchyService.updateClass(updated));
    }
}
