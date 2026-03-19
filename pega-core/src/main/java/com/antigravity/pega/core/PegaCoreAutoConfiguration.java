package com.antigravity.pega.core;

import com.antigravity.pega.core.event.EventBus;
import com.antigravity.pega.core.rule.RuleResolutionService;
import org.springframework.boot.autoconfigure.AutoConfiguration;
import org.springframework.context.annotation.ComponentScan;

/**
 * Spring Boot Auto-Configuration for pega-core.
 *
 * Registers all @Service and @Component beans in the core package so that
 * dependent modules (pega-case, pega-workflow, etc.) get them automatically
 * without explicit @Import.
 *
 * Registered via META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports
 */
@AutoConfiguration
@ComponentScan(basePackages = "com.antigravity.pega.core")
public class PegaCoreAutoConfiguration {
    // All beans are discovered via @ComponentScan:
    //   - RuleResolutionService (@Service)
    //   - EventBus (@Component)
}
