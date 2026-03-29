package vn.com.fecredit.bpm.core.scheduler;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.TaskScheduler;
import org.springframework.scheduling.support.CronTrigger;
import org.springframework.stereotype.Service;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ScheduledFuture;

/**
 * Job Scheduler service (Rule-Async-JobScheduler).
 * CRON expression scheduling with Virtual Threads.
 */
@Service
public class JobSchedulerService {

    private static final Logger log = LoggerFactory.getLogger(JobSchedulerService.class);

    private final TaskScheduler taskScheduler;
    private final Map<String, ScheduledFuture<?>> scheduledJobs = new ConcurrentHashMap<>();

    public JobSchedulerService(TaskScheduler taskScheduler) {
        this.taskScheduler = taskScheduler;
    }

    public void scheduleJob(JobDefinition job) {
        cancelJob(job.jobName());
        var future = taskScheduler.schedule(
                () -> executeJob(job),
                new CronTrigger(job.cronExpression())
        );
        scheduledJobs.put(job.jobName(), future);
        log.info("Scheduled job '{}' with cron '{}'", job.jobName(), job.cronExpression());
    }

    public void cancelJob(String jobName) {
        var existing = scheduledJobs.remove(jobName);
        if (existing != null) {
            existing.cancel(false);
            log.info("Cancelled job '{}'", jobName);
        }
    }

    public boolean isScheduled(String jobName) {
        var future = scheduledJobs.get(jobName);
        return future != null && !future.isCancelled();
    }

    public Map<String, ScheduledFuture<?>> getScheduledJobs() {
        return Map.copyOf(scheduledJobs);
    }

    private void executeJob(JobDefinition job) {
        Thread.startVirtualThread(() -> {
            log.info("Executing job '{}' in virtual thread, accessGroup='{}'",
                    job.jobName(), job.accessGroup());
            try {
                job.task().run();
                log.info("Job '{}' completed successfully", job.jobName());
            } catch (Exception e) {
                log.error("Job '{}' failed: {}", job.jobName(), e.getMessage(), e);
            }
        });
    }
}
