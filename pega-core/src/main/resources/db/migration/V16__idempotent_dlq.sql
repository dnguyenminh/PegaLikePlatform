-- Task 45: Idempotent Consumer + Dead Letter Queue tables

CREATE TABLE IF NOT EXISTS processed_events (
    event_id        VARCHAR(255) PRIMARY KEY,
    event_type      VARCHAR(100) NOT NULL,
    processed_at    TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS dead_letter_queue (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    event_type      VARCHAR(100) NOT NULL,
    payload         TEXT,
    error_message   TEXT,
    failed_at       TIMESTAMP NOT NULL DEFAULT NOW(),
    retry_count     INT DEFAULT 0,
    status          VARCHAR(20) DEFAULT 'PENDING'
);

CREATE INDEX IF NOT EXISTS idx_dlq_status ON dead_letter_queue(status);
