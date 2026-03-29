package vn.com.fecredit.bpm.ui.controller;

import vn.com.fecredit.bpm.ui.domain.UISection;
import vn.com.fecredit.bpm.ui.service.UISectionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/ui-sections")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173") // Allow frontend access
public class UISectionController {
    private final UISectionService service;

    @GetMapping
    public List<UISection> getAllSections() {
        return service.getAllSections();
    }

    @GetMapping("/{name}")
    public ResponseEntity<UISection> getSectionByName(@PathVariable String name) {
        return service.getSectionByName(name)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public UISection saveSection(@RequestBody UISection section) {
        return service.saveSection(section);
    }

    @DeleteMapping("/{idOrName}")
    public ResponseEntity<Void> deleteSection(@PathVariable String idOrName) {
        try {
            Long id = Long.parseLong(idOrName);
            service.deleteSection(id);
        } catch (NumberFormatException e) {
            service.deleteSectionByName(idOrName);
        }
        return ResponseEntity.noContent().build();
    }
}
