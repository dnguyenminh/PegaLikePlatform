package vn.com.fecredit.bpm.core.feature;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.Instant;
import java.util.List;
import java.util.Map;

/**
 * System Status API (GAP-115).
 * Returns overall system health and degraded components.
 */
@RestController
@RequestMapping("/api/v1/system")
public class SystemStatusController {

    public record SystemStatus(
            String status,
            Instant timestamp,
            List<DegradedComponent> degradedComponents
    ) {}

    public record DegradedComponent(
            String name,
            String status,
            String message
    ) {}

    @GetMapping("/status")
    public SystemStatus getStatus() {
        // Stub: check actual component health
        return new SystemStatus(
                "OPERATIONAL",
                Instant.now(),
                List.of()
        );
    }
}
