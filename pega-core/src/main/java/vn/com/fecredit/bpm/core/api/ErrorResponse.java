package vn.com.fecredit.bpm.core.api;

import java.time.Instant;
import java.util.List;

/**
 * Standardized error response format with correlationId.
 */
public record ErrorResponse(
        String error,
        String message,
        List<String> details,
        String correlationId,
        Instant timestamp
) {

    public static ErrorResponse of(String error, String message, List<String> details, String correlationId) {
        return new ErrorResponse(error, message, details, correlationId, Instant.now());
    }

    public static ErrorResponse of(String error, String message, String correlationId) {
        return new ErrorResponse(error, message, List.of(), correlationId, Instant.now());
    }
}
