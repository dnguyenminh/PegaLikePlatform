package vn.com.fecredit.bpm.core.command;

import java.time.Duration;
import java.time.Instant;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/**
 * Immutable trace of command execution chain.
 * Records every cross-rule invocation for debugging and Tracer UI.
 */
public final class CommandTrace {

    private final List<TraceEntry> entries = Collections.synchronizedList(new ArrayList<>());

    public void add(String commandType, String targetRule, String callerRule,
                    Instant startTime, Duration duration, String status) {
        entries.add(new TraceEntry(commandType, targetRule, callerRule, startTime, duration, status));
    }

    public List<TraceEntry> entries() { return Collections.unmodifiableList(entries); }

    public record TraceEntry(
            String commandType,
            String targetRule,
            String callerRule,
            Instant startTime,
            Duration duration,
            String status
    ) {}
}
