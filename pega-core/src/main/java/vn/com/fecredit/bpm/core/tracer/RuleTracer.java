package vn.com.fecredit.bpm.core.tracer;

import java.time.Duration;
import java.time.Instant;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.atomic.AtomicLong;

/**
 * Pega-style Rule Tracer — traces every rule execution for debugging.
 *
 * <p>Like Pega Tracer, this records:
 * <ul>
 *   <li>Which rule was executed (type, name, appliesTo)</li>
 *   <li>How it was resolved (inheritance chain, circumstance)</li>
 *   <li>Inputs and outputs</li>
 *   <li>Execution time</li>
 *   <li>Nested call hierarchy (parent → child)</li>
 *   <li>Status (success/fail/skip)</li>
 * </ul>
 *
 * <p>Usage: Enable tracer per session via {@link #startSession}, then all
 * rule executions within that thread are recorded. View via REST API or Dev Studio.
 */
public class RuleTracer {

    private static final ThreadLocal<TracerSession> ACTIVE_SESSION = new ThreadLocal<>();
    private static final AtomicLong SESSION_COUNTER = new AtomicLong();

    /** All completed sessions — keyed by sessionId */
    private final Map<String, TracerSession> sessions = new ConcurrentHashMap<>();
    private static final int MAX_SESSIONS = 100;

    // ── Session lifecycle ──

    public TracerSession startSession(String operatorId, TracerConfig config) {
        var session = new TracerSession(
                "TRACE-" + SESSION_COUNTER.incrementAndGet(),
                operatorId, config, Instant.now());
        ACTIVE_SESSION.set(session);
        sessions.put(session.sessionId(), session);
        evictOldSessions();
        return session;
    }

    public void stopSession() {
        var session = ACTIVE_SESSION.get();
        if (session != null) {
            session.stop();
            ACTIVE_SESSION.remove();
        }
    }

    public static TracerSession currentSession() {
        return ACTIVE_SESSION.get();
    }

    public static boolean isTracing() {
        return ACTIVE_SESSION.get() != null;
    }

    // ── Record rule execution ──

    public static void traceRuleStart(String ruleType, String ruleName, String appliesTo,
                                       String callerRule, Map<String, Object> inputs) {
        var session = ACTIVE_SESSION.get();
        if (session == null) return;

        session.pushEntry(new TraceEntry(
                UUID.randomUUID().toString(),
                ruleType, ruleName, appliesTo,
                callerRule, session.currentDepth(),
                inputs, null,
                Instant.now(), null,
                TraceStatus.RUNNING, null, null));
    }

    public static void traceRuleEnd(String ruleName, Object output, TraceStatus status, String message) {
        var session = ACTIVE_SESSION.get();
        if (session == null) return;

        session.completeEntry(ruleName, output, status, message);
    }

    public static void traceRuleResolution(String ruleName, String ruleType,
                                            List<String> inheritanceChain, String resolvedClass) {
        var session = ACTIVE_SESSION.get();
        if (session == null) return;

        session.addResolutionInfo(ruleName, inheritanceChain, resolvedClass);
    }

    // ── Query ──

    public TracerSession getSession(String sessionId) {
        return sessions.get(sessionId);
    }

    public List<TracerSession> getRecentSessions(int limit) {
        return sessions.values().stream()
                .sorted(Comparator.comparing(TracerSession::startTime).reversed())
                .limit(limit)
                .toList();
    }

    private void evictOldSessions() {
        if (sessions.size() > MAX_SESSIONS) {
            sessions.entrySet().stream()
                    .sorted(Comparator.comparing(e -> e.getValue().startTime()))
                    .limit(sessions.size() - MAX_SESSIONS)
                    .map(Map.Entry::getKey)
                    .toList()
                    .forEach(sessions::remove);
        }
    }

    // ── Data classes ──

    public enum TraceStatus { RUNNING, SUCCESS, FAIL, SKIP }

    public record TracerConfig(
            Set<String> ruleTypes,      // filter: only trace these types (empty = all)
            boolean traceInputs,        // capture input data
            boolean traceOutputs,       // capture output data
            boolean traceResolution,    // capture rule resolution chain
            int maxDepth                // max nesting depth to trace
    ) {
        public static TracerConfig all() {
            return new TracerConfig(Set.of(), true, true, true, 20);
        }

        public static TracerConfig minimal() {
            return new TracerConfig(Set.of(), false, false, false, 10);
        }
    }

    public record TraceEntry(
            String entryId,
            String ruleType,
            String ruleName,
            String appliesTo,
            String callerRule,
            int depth,
            Map<String, Object> inputs,
            Object output,
            Instant startTime,
            Duration duration,
            TraceStatus status,
            String message,
            List<String> resolutionChain
    ) {
        public TraceEntry withCompletion(Object output, Duration duration,
                                          TraceStatus status, String message) {
            return new TraceEntry(entryId, ruleType, ruleName, appliesTo, callerRule,
                    depth, inputs, output, startTime, duration, status, message, resolutionChain);
        }

        public TraceEntry withResolution(List<String> chain) {
            return new TraceEntry(entryId, ruleType, ruleName, appliesTo, callerRule,
                    depth, inputs, output, startTime, duration, status, message, chain);
        }
    }

    public static class TracerSession {
        private final String sessionId;
        private final String operatorId;
        private final TracerConfig config;
        private final Instant startTime;
        private final List<TraceEntry> entries = new CopyOnWriteArrayList<>();
        private final Deque<String> callStack = new ArrayDeque<>();
        private volatile boolean active = true;

        TracerSession(String sessionId, String operatorId, TracerConfig config, Instant startTime) {
            this.sessionId = sessionId;
            this.operatorId = operatorId;
            this.config = config;
            this.startTime = startTime;
        }

        public String sessionId() { return sessionId; }
        public String operatorId() { return operatorId; }
        public TracerConfig config() { return config; }
        public Instant startTime() { return startTime; }
        public List<TraceEntry> entries() { return List.copyOf(entries); }
        public boolean isActive() { return active; }
        public int currentDepth() { return callStack.size(); }

        void pushEntry(TraceEntry entry) {
            if (!active) return;
            if (!config.ruleTypes().isEmpty() && !config.ruleTypes().contains(entry.ruleType())) return;
            if (callStack.size() >= config.maxDepth()) return;

            entries.add(entry);
            callStack.push(entry.ruleName());
        }

        void completeEntry(String ruleName, Object output, TraceStatus status, String message) {
            if (!callStack.isEmpty() && callStack.peek().equals(ruleName)) {
                callStack.pop();
            }
            // Find and update the entry
            for (int i = entries.size() - 1; i >= 0; i--) {
                var e = entries.get(i);
                if (e.ruleName().equals(ruleName) && e.status() == TraceStatus.RUNNING) {
                    entries.set(i, e.withCompletion(
                            config.traceOutputs() ? output : null,
                            Duration.between(e.startTime(), Instant.now()),
                            status, message));
                    break;
                }
            }
        }

        void addResolutionInfo(String ruleName, List<String> chain, String resolvedClass) {
            if (!config.traceResolution()) return;
            for (int i = entries.size() - 1; i >= 0; i--) {
                var e = entries.get(i);
                if (e.ruleName().equals(ruleName)) {
                    entries.set(i, e.withResolution(chain));
                    break;
                }
            }
        }

        void stop() { active = false; }
    }
}
