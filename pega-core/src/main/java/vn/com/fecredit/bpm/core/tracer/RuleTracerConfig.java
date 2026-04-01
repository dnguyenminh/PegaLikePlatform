package vn.com.fecredit.bpm.core.tracer;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class RuleTracerConfig {

    @Bean
    public RuleTracer ruleTracer() {
        return new RuleTracer();
    }
}
