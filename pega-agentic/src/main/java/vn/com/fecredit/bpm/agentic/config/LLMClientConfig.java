package vn.com.fecredit.bpm.agentic.config;

import vn.com.fecredit.bpm.agentic.domain.LLMProvider;
import vn.com.fecredit.bpm.agentic.service.LLMClient;
import vn.com.fecredit.bpm.agentic.service.StubLLMClient;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/**
 * Registers stub {@link LLMClient} beans for all supported providers.
 * Replace individual beans with real implementations when API keys are configured.
 */
@Configuration
public class LLMClientConfig {

    @Bean
    LLMClient openaiClient() {
        return new StubLLMClient(LLMProvider.OPENAI);
    }

    @Bean
    LLMClient anthropicClient() {
        return new StubLLMClient(LLMProvider.ANTHROPIC);
    }

    @Bean
    LLMClient googleClient() {
        return new StubLLMClient(LLMProvider.GOOGLE);
    }

    @Bean
    LLMClient azureClient() {
        return new StubLLMClient(LLMProvider.AZURE);
    }

    @Bean
    LLMClient awsBedrockClient() {
        return new StubLLMClient(LLMProvider.AWS_BEDROCK);
    }
}
