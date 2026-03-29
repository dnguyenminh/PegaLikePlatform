package vn.com.fecredit.bpm.integration.engine;

import vn.com.fecredit.bpm.integration.domain.integration.ConnectorDefinition;
import io.github.resilience4j.circuitbreaker.CircuitBreaker;
import io.github.resilience4j.circuitbreaker.CircuitBreakerConfig;
import io.github.resilience4j.retry.Retry;
import io.github.resilience4j.retry.RetryConfig;
import io.github.resilience4j.timelimiter.TimeLimiter;
import io.github.resilience4j.timelimiter.TimeLimiterConfig;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

import java.time.Duration;
import java.util.Map;
import java.util.concurrent.Callable;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.Executors;
import java.util.function.Supplier;

/**
 * Wraps connector calls with Resilience4j: CircuitBreaker + Retry (max 3) + TimeLimiter.
 */
@Component
public class ConnectorExecutor {

    private static final Logger log = LoggerFactory.getLogger(ConnectorExecutor.class);

    private final ConcurrentHashMap<String, CircuitBreaker> circuitBreakers = new ConcurrentHashMap<>();
    private final ConcurrentHashMap<String, Retry> retries = new ConcurrentHashMap<>();

    private final TimeLimiter timeLimiter = TimeLimiter.of(
            TimeLimiterConfig.custom()
                    .timeoutDuration(Duration.ofSeconds(10)) // A6.4: 10s timeout
                    .build()
    );

    /**
     * Execute a connector call with CircuitBreaker + Retry + TimeLimiter.
     */
    public Map<String, Object> execute(ConnectorDefinition connector,
                                       Callable<Map<String, Object>> call) {
        String name = connector.getName();

        CircuitBreaker cb = circuitBreakers.computeIfAbsent(name, k ->
                CircuitBreaker.of(k, CircuitBreakerConfig.custom()
                        .failureRateThreshold(connector.getCircuitBreakerThreshold())
                        .waitDurationInOpenState(Duration.ofSeconds(30))
                        .slidingWindowSize(10)
                        .build())
        );

        Retry retry = retries.computeIfAbsent(name, k ->
                Retry.of(k, RetryConfig.custom()
                        .maxAttempts(3)
                        .waitDuration(Duration.ofMillis(500))
                        .retryExceptions(Exception.class)
                        .build())
        );

        try {
            var executor = Executors.newVirtualThreadPerTaskExecutor();
            Supplier<Map<String, Object>> decorated =
                    Retry.decorateSupplier(retry,
                            CircuitBreaker.decorateSupplier(cb, () -> {
                                try {
                                    return timeLimiter.executeFutureSupplier(
                                            () -> executor.submit(call));
                                } catch (Exception e) {
                                    throw new RuntimeException(e);
                                }
                            }));
            return decorated.get();
        } catch (Exception e) {
            log.error("ConnectorExecutor failed for {}: {}", name, e.getMessage());
            return Map.of("success", false, "error", e.getMessage(),
                    "connector", name, "circuitBreakerState", cb.getState().name());
        }
    }

    public CircuitBreaker.State getCircuitBreakerState(String connectorName) {
        var cb = circuitBreakers.get(connectorName);
        return cb != null ? cb.getState() : CircuitBreaker.State.CLOSED;
    }

    public void resetCircuitBreaker(String connectorName) {
        var cb = circuitBreakers.get(connectorName);
        if (cb != null) cb.reset();
    }
}
