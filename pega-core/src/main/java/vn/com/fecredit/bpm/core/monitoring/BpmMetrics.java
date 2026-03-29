package vn.com.fecredit.bpm.core.monitoring;

import io.micrometer.core.instrument.Counter;
import io.micrometer.core.instrument.MeterRegistry;
import io.micrometer.core.instrument.Timer;
import org.springframework.stereotype.Component;

import java.util.concurrent.atomic.AtomicInteger;

/**
 * Centralized BPM business metrics using Micrometer.
 */
@Component
public class BpmMetrics {

    private final Counter casesCreated;
    private final Counter casesResolved;
    private final AtomicInteger casesActive = new AtomicInteger(0);
    private final AtomicInteger assignmentsPending = new AtomicInteger(0);
    private final Timer ruleResolutionDuration;
    private final Counter slaBreaches;
    private final Counter connectorRequests;
    private final Timer connectorDuration;

    public BpmMetrics(MeterRegistry registry) {
        this.casesCreated = Counter.builder("bpm_cases_created_total")
                .description("Total cases created").register(registry);
        this.casesResolved = Counter.builder("bpm_cases_resolved_total")
                .description("Total cases resolved").register(registry);
        registry.gauge("bpm_cases_active_count", casesActive);
        registry.gauge("bpm_assignments_pending_count", assignmentsPending);
        this.ruleResolutionDuration = Timer.builder("bpm_rule_resolution_duration_seconds")
                .description("Rule resolution duration").register(registry);
        this.slaBreaches = Counter.builder("bpm_sla_breaches_total")
                .description("Total SLA breaches").register(registry);
        this.connectorRequests = Counter.builder("bpm_connector_requests_total")
                .description("Total connector requests").register(registry);
        this.connectorDuration = Timer.builder("bpm_connector_duration_seconds")
                .description("Connector call duration").register(registry);
    }

    public void caseCreated() { casesCreated.increment(); casesActive.incrementAndGet(); }
    public void caseResolved() { casesResolved.increment(); casesActive.decrementAndGet(); }
    public void assignmentCreated() { assignmentsPending.incrementAndGet(); }
    public void assignmentCompleted() { assignmentsPending.decrementAndGet(); }
    public Timer ruleResolutionTimer() { return ruleResolutionDuration; }
    public void slaBreached() { slaBreaches.increment(); }
    public void connectorCalled() { connectorRequests.increment(); }
    public Timer connectorTimer() { return connectorDuration; }
}
