package vn.com.fecredit.bpm.integration.service;

import com.fasterxml.jackson.databind.JsonNode;
import java.util.Map;

/**
 * Response from connector execution.
 *
 * @param statusCode      HTTP status code (or 0 for non-HTTP connectors)
 * @param responseData    Response payload as JsonNode
 * @param headers         Response headers
 * @param executionTimeMs Execution time in milliseconds
 */
public record ConnectorResponse(
    int statusCode,
    JsonNode responseData,
    Map<String, String> headers,
    long executionTimeMs
) {}
