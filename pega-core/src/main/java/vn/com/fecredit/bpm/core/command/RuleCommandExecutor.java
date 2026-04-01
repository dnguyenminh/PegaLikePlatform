package vn.com.fecredit.bpm.core.command;

import java.util.concurrent.CompletableFuture;

/**
 * Executor for RuleCommand — resolves rule, dispatches to service, traces execution.
 * Central entry point for all cross-rule invocations.
 */
public interface RuleCommandExecutor {

    /**
     * Execute a command synchronously.
     */
    CommandResult execute(RuleCommand command, ExecutionContext context);

    /**
     * Execute a command asynchronously on a Virtual Thread.
     */
    default CompletableFuture<CommandResult> executeAsync(RuleCommand command, ExecutionContext context) {
        return CompletableFuture.supplyAsync(() -> execute(command, context),
                Runnable::run);  // inline execution; override with virtual thread executor in impl
    }
}
