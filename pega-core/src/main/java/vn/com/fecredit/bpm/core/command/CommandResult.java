package vn.com.fecredit.bpm.core.command;

import java.time.Duration;

/**
 * Result of command execution — either Success or Failure.
 */
public sealed interface CommandResult permits CommandResult.Success, CommandResult.Failure {

    record Success(Object returnValue, Duration executionTime) implements CommandResult {}

    record Failure(String errorCode, String message, boolean retriable, Duration executionTime)
            implements CommandResult {}

    default boolean isSuccess() { return this instanceof Success; }
}
