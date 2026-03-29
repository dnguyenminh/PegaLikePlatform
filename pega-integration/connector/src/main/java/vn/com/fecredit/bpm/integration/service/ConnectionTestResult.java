package vn.com.fecredit.bpm.integration.service;

/**
 * Result of a connector connection test.
 *
 * @param success   Whether the connection test succeeded
 * @param message   Descriptive message (success or error details)
 * @param latencyMs Round-trip latency in milliseconds
 */
public record ConnectionTestResult(
    boolean success,
    String message,
    long latencyMs
) {}
