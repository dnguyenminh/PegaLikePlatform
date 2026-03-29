package vn.com.fecredit.bpm.integration.service;

import com.fasterxml.jackson.databind.JsonNode;

import java.util.Map;

/**
 * Response from a Rule-Service-REST invocation.
 *
 * @param statusCode      HTTP status code returned to the external caller
 * @param responseData    response payload
 * @param headers         response headers
 * @param executionTimeMs time taken to process the request
 * @param serviceName     the service that handled the request
 */
public record ServiceRestResponse(
        int statusCode,
        JsonNode responseData,
        Map<String, String> headers,
        long executionTimeMs,
        String serviceName
) {}
