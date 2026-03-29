package vn.com.fecredit.bpm.core.api;

import org.springframework.web.bind.annotation.*;
import vn.com.fecredit.bpm.core.monitoring.TracerService;
import vn.com.fecredit.bpm.core.monitoring.TracerService.TraceEntry;

import java.util.List;
import java.util.Map;

/**
 * Tracer/Debugging Tool REST API (GAP-L6).
 * Exposes real-time rule execution traces for Dev Studio Tracer UI.
 */
@RestController
@RequestMapping("/api/v1/tracer")
public class TracerController {

    private final TracerService tracerService;

    public TracerController(TracerService tracerService) {
        this.tracerService = tracerService;
    }

    @GetMapping("/traces")
    public List<TraceEntry> getRecentTraces(
            @RequestParam(required = false) String operation,
            @RequestParam(required = false) String className,
            @RequestParam(required = false, defaultValue = "100") int limit) {
        var traces = tracerService.getRecentTraces();
        return traces.stream()
                .filter(t -> operation == null || t.operation().equalsIgnoreCase(operation))
                .filter(t -> className == null || t.className().contains(className))
                .limit(limit)
                .toList();
    }

    @GetMapping("/traces/summary")
    public Map<String, Object> getTraceSummary() {
        var traces = tracerService.getRecentTraces();
        long total = traces.size();
        long failures = traces.stream().filter(t -> !t.success()).count();
        double avgMs = traces.stream()
                .mapToLong(t -> t.duration().toMillis())
                .average().orElse(0);
        long slowCount = traces.stream()
                .filter(t -> t.duration().toMillis() > 1000)
                .count();
        return Map.of(
            "totalTraces", total,
            "failures", failures,
            "averageMs", Math.round(avgMs * 100.0) / 100.0,
            "slowOperations", slowCount
        );
    }

    @GetMapping("/traces/slow")
    public List<TraceEntry> getSlowTraces(
            @RequestParam(required = false, defaultValue = "1000") long thresholdMs) {
        return tracerService.getRecentTraces().stream()
                .filter(t -> t.duration().toMillis() > thresholdMs)
                .sorted((a, b) -> Long.compare(b.duration().toMillis(), a.duration().toMillis()))
                .toList();
    }

    @GetMapping("/traces/failures")
    public List<TraceEntry> getFailedTraces() {
        return tracerService.getRecentTraces().stream()
                .filter(t -> !t.success())
                .toList();
    }
}
