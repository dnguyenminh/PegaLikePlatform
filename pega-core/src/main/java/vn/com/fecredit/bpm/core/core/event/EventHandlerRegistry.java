package vn.com.fecredit.bpm.core.core.event;

import org.springframework.stereotype.Component;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Registry for debugging/monitoring event handlers.
 */
@Component
public class EventHandlerRegistry {

    private final Map<String, List<String>> handlers = new ConcurrentHashMap<>();

    public void register(String eventType, String handlerName) {
        handlers.computeIfAbsent(eventType, k -> Collections.synchronizedList(new ArrayList<>()))
                .add(handlerName);
    }

    public List<String> getHandlers(String eventType) {
        return handlers.getOrDefault(eventType, List.of());
    }

    public Map<String, List<String>> getAllHandlers() {
        return Map.copyOf(handlers);
    }
}
