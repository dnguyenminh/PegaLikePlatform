package vn.com.fecredit.bpm.security.config;

import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.context.annotation.Configuration;

/**
 * Security module configuration — enables JWT properties binding.
 * The actual SecurityFilterChain is defined in pega-app's SecurityConfig.
 */
@Configuration
@EnableConfigurationProperties(JwtProperties.class)
public class SecurityModuleConfig {
}
