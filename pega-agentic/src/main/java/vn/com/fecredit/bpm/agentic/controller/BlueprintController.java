package vn.com.fecredit.bpm.agentic.controller;

import vn.com.fecredit.bpm.agentic.domain.BlueprintRequest;
import vn.com.fecredit.bpm.agentic.domain.BlueprintResponse;
import vn.com.fecredit.bpm.agentic.service.BlueprintService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * REST controller for the GenAI Blueprint endpoint (C14.1-C14.5).
 * Takes a natural language description and generates a complete BPM application blueprint.
 */
@RestController
@RequestMapping("/api/v1/ai/blueprint")
@RequiredArgsConstructor
public class BlueprintController {

    private final BlueprintService blueprintService;

    /**
     * Generate a Blueprint from a natural language description.
     * Returns Case Type, Data Model, UI Sections, and Decision Rules.
     */
    @PostMapping
    public ResponseEntity<BlueprintResponse> generate(@RequestBody BlueprintRequest request) {
        BlueprintResponse response = blueprintService.generate(request);
        return ResponseEntity.ok(response);
    }
}
