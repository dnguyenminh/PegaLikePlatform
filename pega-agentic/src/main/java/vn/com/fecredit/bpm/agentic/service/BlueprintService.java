package vn.com.fecredit.bpm.agentic.service;

import vn.com.fecredit.bpm.agentic.domain.BlueprintRequest;
import vn.com.fecredit.bpm.agentic.domain.BlueprintResponse;

/**
 * Service for GenAI Blueprint generation (C14.1-C14.5).
 * Takes a natural language description and generates a complete BPM application blueprint
 * including Case Type, Data Model, UI Sections, and Decision Rules.
 */
public interface BlueprintService {

    /**
     * Generate a Blueprint from a natural language description.
     *
     * @param request the blueprint generation request
     * @return the generated blueprint with all artifacts
     */
    BlueprintResponse generate(BlueprintRequest request);
}
