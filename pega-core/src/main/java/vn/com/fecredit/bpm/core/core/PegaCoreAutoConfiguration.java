package vn.com.fecredit.bpm.core.core;

import vn.com.fecredit.bpm.core.core.event.EventBus;
import vn.com.fecredit.bpm.core.service.RuleResolutionService;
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
@ComponentScan(basePackages = "vn.com.fecredit.bpm.core")
public class PegaCoreAutoConfiguration {
    // All beans are discovered via @ComponentScan:
    //   - RuleResolutionService (@Service)
    //   - EventBus (@Component)
}
