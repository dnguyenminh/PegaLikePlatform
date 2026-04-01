package vn.com.fecredit.bpm.app.command;

import org.springframework.web.bind.annotation.*;
import vn.com.fecredit.bpm.core.command.CommandTrace;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

@RestController
@RequestMapping("/api/v1/tracer")
public class CommandTraceController {

    private final Map<String, CommandTrace> traces = new ConcurrentHashMap<>();

    public void recordTrace(String caseId, CommandTrace trace) {
        traces.put(caseId, trace);
    }

    @GetMapping("/{caseId}")
    public List<CommandTrace.TraceEntry> getTrace(@PathVariable String caseId) {
        CommandTrace trace = traces.get(caseId);
        return trace != null ? trace.entries() : List.of();
    }

    @GetMapping
    public Map<String, Integer> listTraces() {
        Map<String, Integer> summary = new LinkedHashMap<>();
        traces.forEach((k, v) -> summary.put(k, v.entries().size()));
        return summary;
    }

    @DeleteMapping("/{caseId}")
    public void clearTrace(@PathVariable String caseId) {
        traces.remove(caseId);
    }
}
