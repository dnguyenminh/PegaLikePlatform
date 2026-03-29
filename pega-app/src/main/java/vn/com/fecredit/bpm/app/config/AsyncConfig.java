package vn.com.fecredit.bpm.app.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.scheduling.annotation.EnableAsync;
import org.springframework.scheduling.concurrent.ThreadPoolTaskExecutor;

import java.util.concurrent.Executor;
import java.util.concurrent.Executors;

/**
 * Async configuration using Java 21 Virtual Threads.
 * All async event handlers and background tasks run on virtual threads.
 */
@Configuration
@EnableAsync
public class AsyncConfig {

    /**
     * Virtual thread executor for async event processing.
     * Uses Project Loom virtual threads for massive concurrency.
     */
    @Bean(name = "virtualThreadExecutor")
    public Executor virtualThreadExecutor() {
        return Executors.newVirtualThreadPerTaskExecutor();
    }
}