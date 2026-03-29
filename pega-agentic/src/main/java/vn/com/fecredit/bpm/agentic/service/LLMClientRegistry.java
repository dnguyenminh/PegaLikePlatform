package vn.com.fecredit.bpm.agentic.service;

import vn.com.fecredit.bpm.agentic.domain.LLMProvider;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

/**
 * Registry that maps {@link LLMProvider} to the corresponding {@link LLMClient}.
 * On startup, all injected LLMClient beans are indexed by provider.
 * Falls back to a {@link StubLLMClient} when no real implementation is registered.
 */
@Component
@Slf4j
public class LLMClientRegistry {

    private final Map<LLMProvider, LLMClient> clients = new EnumMap<>(LLMProvider.class);

    public LLMClientRegistry(List<LLMClient> llmClients) {
        for (LLMClient client : llmClients) {
            clients.put(client.provider(), client);
            log.info("Registered LLMClient for provider: {}", client.provider());
        }
    }

    /**
     * Get the client for the given provider, falling back to a stub if none registered.
     */
    public LLMClient getClient(LLMProvider provider) {
        return Optional.ofNullable(clients.get(provider))
                .orElseGet(() -> {
                    log.warn("No LLMClient registered for {}. Using stub.", provider);
                    return new StubLLMClient(provider);
                });
    }
}
