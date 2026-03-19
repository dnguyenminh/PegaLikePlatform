package com.antigravity.pega.core;

import com.antigravity.pega.repository.ClassRepository;
import com.antigravity.pega.service.RuleResolutionService;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/**
 * Provide a compatibility bean of type com.antigravity.pega.service.RuleResolutionService
 * so modules that autowire that type receive a concrete bean without causing a
 * naming conflict with the core.rule.RuleResolutionService.
 */
@Configuration
public class RuleResolutionServiceConfiguration {

    @Bean
    public RuleResolutionService compatibilityRuleResolutionService(ClassRepository classRepository) {
        return new RuleResolutionService(classRepository);
    }
}