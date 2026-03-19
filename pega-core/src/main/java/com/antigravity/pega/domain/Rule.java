package com.antigravity.pega.domain;

import java.time.LocalDateTime;

/**
 * Represents a BPM Rule using Java 21 Record.
 */
public record Rule(
    String id,
    String name,
    RuleType type,
    String status,
    String updatedBy,
    LocalDateTime updatedAt
) {}
