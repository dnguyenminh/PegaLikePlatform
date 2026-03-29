package vn.com.fecredit.bpm.devops.domain;

import java.time.Instant;
import java.util.List;

/**
 * Result of a RAP or bulk import operation.
 */
public record ImportResult(
    int totalProcessed,
    int imported,
    int skipped,
    int overwritten,
    int versionedUp,
    int failed,
    List<ImportConflict> conflicts,
    List<String> errors,
    Instant importedAt,
    String importedBy
) {
    public ImportResult {
        conflicts = conflicts != null ? List.copyOf(conflicts) : List.of();
        errors = errors != null ? List.copyOf(errors) : List.of();
    }

    /**
     * Describes a single conflict encountered during import.
     */
    public record ImportConflict(
        String ruleType,
        String ruleName,
        String appliesTo,
        String existingVersion,
        String incomingVersion,
        ConflictResolution resolution
    ) {}
}
