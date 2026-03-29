package vn.com.fecredit.bpm.core.monitoring;

import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

import java.time.Duration;
import java.time.Instant;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/**
 * OpenTelemetry-style AOP tracer for rule executions, flow steps, connector calls.
 */
@Aspect
@Component
public class TracerService {

    private static final Logger log = LoggerFactory.getLogger(TracerService.class);

    public record TraceEntry(String operation, String className, String methodName,
                             Instant startTime, Duration duration, boolean success) {}

    private final List<TraceEntry> recentTraces = Collections.synchronizedList(new ArrayList<>());
    private static final int MAX_TRACES = 1000;

    @Around("@within(org.springframework.stereotype.Service) && " +
            "execution(* vn.com.fecredit.bpm..service..*(..))")
    public Object traceServiceMethod(ProceedingJoinPoint joinPoint) throws Throwable {
        var start = Instant.now();
        var className = joinPoint.getTarget().getClass().getSimpleName();
        var methodName = joinPoint.getSignature().getName();
        boolean success = true;
        try {
            return joinPoint.proceed();
        } catch (Throwable t) {
            success = false;
            throw t;
        } finally {
            var duration = Duration.between(start, Instant.now());
            var entry = new TraceEntry("SERVICE", className, methodName, start, duration, success);
            addTrace(entry);
            log.debug("Trace: {}.{} took {}ms ({})", className, methodName,
                    duration.toMillis(), success ? "OK" : "FAIL");
        }
    }

    public List<TraceEntry> getRecentTraces() {
        return List.copyOf(recentTraces);
    }

    private void addTrace(TraceEntry entry) {
        recentTraces.add(entry);
        if (recentTraces.size() > MAX_TRACES) {
            recentTraces.subList(0, recentTraces.size() - MAX_TRACES).clear();
        }
    }
}
