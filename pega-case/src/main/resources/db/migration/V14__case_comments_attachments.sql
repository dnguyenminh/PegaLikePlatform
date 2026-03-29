-- Task 42.3: Case Comments (Pulse) and Attachments tables

CREATE TABLE IF NOT EXISTS case_comments (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    case_id         VARCHAR(20) NOT NULL,
    parent_id       UUID REFERENCES case_comments(id),
    author_id       VARCHAR(100) NOT NULL,
    content         TEXT NOT NULL,
    post_type       VARCHAR(20) DEFAULT 'COMMENT',
    is_private      BOOLEAN NOT NULL DEFAULT FALSE,
    created_at      TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_case_comments_case ON case_comments(case_id);
CREATE INDEX IF NOT EXISTS idx_case_comments_parent ON case_comments(parent_id);

CREATE TABLE IF NOT EXISTS case_attachments (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    case_id         VARCHAR(20) NOT NULL,
    file_name       VARCHAR(500) NOT NULL,
    content_type    VARCHAR(100),
    file_size       BIGINT,
    storage_path    VARCHAR(1000),
    category        VARCHAR(50),
    uploaded_by     VARCHAR(100) NOT NULL,
    scan_status     VARCHAR(20) DEFAULT 'PENDING',
    created_at      TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_case_attachments_case ON case_attachments(case_id);
