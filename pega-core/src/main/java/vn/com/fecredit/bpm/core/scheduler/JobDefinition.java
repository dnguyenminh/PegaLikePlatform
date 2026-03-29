package vn.com.fecredit.bpm.core.scheduler;

/**
 * Definition of a scheduled job (Rule-Async-JobScheduler).
 *
 * @param jobName           unique job identifier
 * @param cronExpression    CRON expression for scheduling
 * @param accessGroup       execution context access group
 * @param activityReference activity to execute
 * @param nodeClassification node classification for targeting specific nodes
 * @param task              the runnable task to execute
 */
public record JobDefinition(
        String jobName,
        String cronExpression,
        String accessGroup,
        String activityReference,
        String nodeClassification,
        Runnable task
) {
    public JobDefinition {
        if (jobName == null || jobName.isBlank()) throw new IllegalArgumentException("jobName required");
        if (cronExpression == null || cronExpression.isBlank()) throw new IllegalArgumentException("cronExpression required");
    }
}
