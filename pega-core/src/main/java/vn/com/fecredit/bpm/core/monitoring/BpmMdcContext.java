package vn.com.fecredit.bpm.core.monitoring;

import org.slf4j.MDC;

import java.util.UUID;
import java.util.concurrent.Callable;

/**
 * MDC context propagation using ScopedValue for Virtual Threads.
 * Propagates traceId, tenantId, operatorId.
 */
public final class BpmMdcContext {

    public static final ScopedValue<MdcSnapshot> CURRENT = ScopedValue.newInstance();

    public record MdcSnapshot(String traceId, String tenantId, String operatorId) {}

    private BpmMdcContext() {}

    public static MdcSnapshot capture() {
        return new MdcSnapshot(
                MDC.get("traceId"),
                MDC.get("tenantId"),
                MDC.get("operatorId")
        );
    }

    public static MdcSnapshot create(String tenantId, String operatorId) {
        return new MdcSnapshot(UUID.randomUUID().toString(), tenantId, operatorId);
    }

    public static void apply(MdcSnapshot snapshot) {
        if (snapshot == null) return;
        if (snapshot.traceId() != null) MDC.put("traceId", snapshot.traceId());
        if (snapshot.tenantId() != null) MDC.put("tenantId", snapshot.tenantId());
        if (snapshot.operatorId() != null) MDC.put("operatorId", snapshot.operatorId());
    }

    public static void clear() {
        MDC.remove("traceId");
        MDC.remove("tenantId");
        MDC.remove("operatorId");
    }

    public static <T> T runWithMdc(MdcSnapshot snapshot, Callable<T> task) throws Exception {
        apply(snapshot);
        try {
            return task.call();
        } finally {
            clear();
        }
    }
}
