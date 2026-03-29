package vn.com.fecredit.bpm.data.service;

import com.fasterxml.jackson.databind.JsonNode;

/**
 * Service for executing Data Transform rules (Rule-Declare-Expressions).
 * Maps data between source and target Pages (JsonNode objects) on the Clipboard.
 */
public interface DataTransformService {

    /**
     * Execute a Data Transform by name, transforming the target page using data from the source page.
     *
     * @param name       the Data Transform rule name
     * @param className  the class context for rule resolution
     * @param sourcePage the source page (read-only input data)
     * @param targetPage the target page to be transformed (modified in-place and returned)
     * @return the transformed target page as JsonNode
     * @throws IllegalArgumentException if the Data Transform rule is not found
     * @throws IllegalStateException    if circular reference is detected
     */
    JsonNode execute(String name, String className, JsonNode sourcePage, JsonNode targetPage);
}
