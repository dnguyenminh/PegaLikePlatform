package vn.com.fecredit.bpm.agentic.domain;

/**
 * AI Copilot persona types — determines the behavior and tone of the copilot.
 * Stored in Rule-Agentic-Copilot JSONB content field {@code persona}.
 */
public enum CopilotPersona {
    /** Reviews case data, rules, and configurations for correctness. */
    REVIEWER,
    /** Assists operators with step-by-step guidance and suggestions. */
    ASSISTANT,
    /** Provides strategic advice on process optimization and best practices. */
    ADVISOR
}
