package vn.com.fecredit.bpm.ui.engine;

import vn.com.fecredit.bpm.ui.domain.ui.SectionDefinition;
import vn.com.fecredit.bpm.ui.repository.SectionRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;

/**
 * UI Engine - equivalent to Pega's Constellation DX Engine.
 * Manages section/view definitions, harnesses, and dynamic form rendering metadata.
 */
@Service
@Transactional
public class UIEngine {

    private static final Logger log = LoggerFactory.getLogger(UIEngine.class);

    private final SectionRepository sectionRepo;
    private final ObjectMapper objectMapper;

    public UIEngine(SectionRepository sectionRepo, ObjectMapper objectMapper) {
        this.sectionRepo = sectionRepo;
        this.objectMapper = objectMapper;
    }

    public SectionDefinition saveSection(SectionDefinition section) {
        var saved = sectionRepo.save(section);
        log.info("Section saved: {} [type={}, class={}]",
                saved.getName(), saved.getSectionType(), saved.getClassName());
        return saved;
    }

    public List<SectionDefinition> listSections() {
        return sectionRepo.findAll();
    }

    public Optional<SectionDefinition> getSection(Long id) {
        return sectionRepo.findById(id);
    }

    public List<SectionDefinition> getSectionsByClass(String className) {
        return sectionRepo.findByClassName(className);
    }

    public List<SectionDefinition> getSectionsByType(String sectionType) {
        return sectionRepo.findBySectionType(sectionType);
    }

    public Optional<SectionDefinition> getSectionByNameAndClass(String name, String className) {
        return sectionRepo.findByNameAndClassName(name, className);
    }

    public List<SectionDefinition> getHarnesses(String harnessType) {
        return sectionRepo.findByHarnessType(harnessType);
    }

    /**
     * Get a complete UI render spec for a case type.
     * Combines the harness, embedded sections, and action definitions.
     */
    public Map<String, Object> getRenderSpec(String className, String harnessType) {
        Map<String, Object> spec = new LinkedHashMap<>();
        spec.put("className", className);
        spec.put("harnessType", harnessType);

        // Get the harness for this class
        var sections = sectionRepo.findByClassName(className);
        var harness = sections.stream()
                .filter(s -> harnessType.equals(s.getHarnessType()))
                .findFirst();

        if (harness.isPresent()) {
            spec.put("harnessName", harness.get().getName());
            try {
                spec.put("layout", objectMapper.readTree(harness.get().getLayoutJson()));
                if (harness.get().getActionsJson() != null) {
                    spec.put("actions", objectMapper.readTree(harness.get().getActionsJson()));
                }
                if (harness.get().getConditionsJson() != null) {
                    spec.put("conditions", objectMapper.readTree(harness.get().getConditionsJson()));
                }
            } catch (Exception e) {
                log.warn("Failed to parse layout JSON for section {}: {}", harness.get().getName(), e.getMessage());
            }
        }

        // Include all sections for this class (for embedding)
        List<Map<String, Object>> embeddedSections = new ArrayList<>();
        for (var section : sections) {
            if (section.getHarnessType() == null) { // Not a harness, it's an embeddable section
                Map<String, Object> sectionInfo = new LinkedHashMap<>();
                sectionInfo.put("name", section.getName());
                sectionInfo.put("type", section.getSectionType());
                try {
                    sectionInfo.put("layout", objectMapper.readTree(section.getLayoutJson()));
                } catch (Exception e) {
                    sectionInfo.put("layout", section.getLayoutJson());
                }
                embeddedSections.add(sectionInfo);
            }
        }
        spec.put("sections", embeddedSections);

        return spec;
    }

    public void deleteSection(Long id) {
        sectionRepo.deleteById(id);
    }

    /**
     * Resolve a section by name for a given class (with inheritance fallback).
     */
    public Optional<SectionDefinition> resolveSection(String sectionName, String className) {
        return sectionRepo.findByNameAndClassName(sectionName, className);
    }

    /**
     * Render form metadata for a case — returns the Perform harness layout.
     */
    public Map<String, Object> renderFormForCase(String caseId, String className) {
        return getRenderSpec(className, "Perform");
    }

    /**
     * Resolve portal definition by name.
     */
    public Map<String, Object> resolvePortal(String portalName) {
        Map<String, Object> portal = new LinkedHashMap<>();
        portal.put("portalName", portalName);
        portal.put("type", "Constellation");
        // Get all harnesses for portal rendering
        var harnesses = sectionRepo.findByHarnessType("Perform");
        portal.put("harnessCount", harnesses.size());
        portal.put("harnesses", harnesses.stream().map(SectionDefinition::getName).toList());
        return portal;
    }
}