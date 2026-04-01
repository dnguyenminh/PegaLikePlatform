package vn.com.fecredit.bpm.core.tracer;

import org.springframework.web.bind.annotation.*;
import java.util.*;

/**
 * REST API for Pega-style Rule Tracer.
 * Used by Dev Studio Tracer UI to debug rule execution chains.
 *
 * <p>Endpoints:
 * <ul>
 *   <li>POST /api/v1/tracer/sessions — start tracer session</li>
 *   <li>DELETE /api/v1/tracer/sessions/{id} — stop session</li>
 *   <li>GET /api/v1/tracer/sessions/{id} — get session entries</li>
 *   <li>GET /api/v1/tracer/sessions — list recent sessions</li>
 * </ul>
 */
@RestController
@RequestMapping("/api/v1/tracer/sessions")
public class RuleTracerController {

    private final RuleTracer tracer;

    public RuleTracerController(RuleTracer tracer) {
        this.tracer = tracer;
    }

    @PostMapping
    public Map<String, Object> startSession(@RequestBody(required = false) Map<String, Object> body) {
        String operatorId = body != null ? (String) body.getOrDefault("operatorId", "admin") : "admin";
        boolean traceInputs = body != null && Boolean.TRUE.equals(body.get("traceInputs"));
        boolean traceOutputs = body != null && Boolean.TRUE.equals(body.get("traceOutputs"));

        @SuppressWarnings("unchecked")
        Set<String> ruleTypes = body != null && body.get("ruleTypes") != null
                ? new HashSet<>((List<String>) body.get("ruleTypes")) : Set.of();

        var config = new RuleTracer.TracerConfig(ruleTypes, traceInputs, traceOutputs, true, 20);
        var session = tracer.startSession(operatorId, config);

        return Map.of("sessionId", session.sessionId(), "status", "ACTIVE");
    }

    @DeleteMapping("/{sessionId}")
    public Map<String, String> stopSession(@PathVariable String sessionId) {
        tracer.stopSession();
        return Map.of("sessionId", sessionId, "status", "STOPPED");
    }

    @GetMapping("/{sessionId}")
    public Map<String, Object> getSession(@PathVariable String sessionId) {
        var session = tracer.getSession(sessionId);
        if (session == null) return Map.of("error", "Session not found");

        return Map.of(
                "sessionId", session.sessionId(),
                "operatorId", session.operatorId(),
                "active", session.isActive(),
                "entryCount", session.entries().size(),
                "entries", session.entries().stream().map(this::entryToMap).toList());
    }

    @GetMapping
    public List<Map<String, Object>> listSessions(@RequestParam(defaultValue = "10") int limit) {
        return tracer.getRecentSessions(limit).stream()
                .map(s -> Map.<String, Object>of(
                        "sessionId", s.sessionId(),
                        "operatorId", s.operatorId(),
                        "active", s.isActive(),
                        "entryCount", s.entries().size(),
                        "startTime", s.startTime().toString()))
                .toList();
    }

    private Map<String, Object> entryToMap(RuleTracer.TraceEntry e) {
        var map = new LinkedHashMap<String, Object>();
        map.put("ruleType", e.ruleType());
        map.put("ruleName", e.ruleName());
        map.put("appliesTo", e.appliesTo());
        map.put("callerRule", e.callerRule());
        map.put("depth", e.depth());
        map.put("status", e.status().name());
        map.put("startTime", e.startTime().toString());
        if (e.duration() != null) map.put("durationMs", e.duration().toMillis());
        if (e.message() != null) map.put("message", e.message());
        if (e.resolutionChain() != null) map.put("resolutionChain", e.resolutionChain());
        if (e.inputs() != null && !e.inputs().isEmpty()) map.put("inputs", e.inputs());
        if (e.output() != null) map.put("output", e.output().toString());
        return map;
    }
}
