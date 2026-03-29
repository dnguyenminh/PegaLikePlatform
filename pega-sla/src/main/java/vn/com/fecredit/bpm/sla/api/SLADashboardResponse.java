package vn.com.fecredit.bpm.sla.api;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

/**
 * SLA compliance dashboard response — aggregated statistics
 * plus a list of active SLA instances with deadline info.
 *
 * <p>Requirements: A14.2 — GET /api/v1/sla/dashboard
 */
public record SLADashboardResponse(
    long totalActive,
    long totalPaused,
    long totalCompleted,
    long totalBreached,
    List<ActiveSLAItem> activeInstances
) {

    /**
     * Summary of an active SLA instance for the dashboard.
     */
    public record ActiveSLAItem(
        UUID id,
        UUID assignmentId,
        String slaRuleName,
        Instant goalAt,
        Instant deadlineAt,
        long elapsedMs,
        Instant createdAt
    ) {}
}
