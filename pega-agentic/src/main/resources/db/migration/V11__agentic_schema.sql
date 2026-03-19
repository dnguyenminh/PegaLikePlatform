-- Table for AI Agent Definitions
CREATE TABLE ai_agents (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    purpose VARCHAR(100), -- CASE_WORKER, REVIEWER, ANALYST, ORCHESTRATOR
    role VARCHAR(255),
    expertise TEXT,
    communication_style VARCHAR(50), -- FORMAL, CASUAL, TECHNICAL
    system_prompt TEXT,
    gen_connect_id VARCHAR(100), -- Link to LLM configuration
    require_human_approval BOOLEAN DEFAULT TRUE,
    confidence_threshold DOUBLE PRECISION DEFAULT 0.7,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Table for Tool Definitions
CREATE TABLE agent_tools (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    tool_type VARCHAR(50), -- CASE_ACTION, DATA_LOOKUP, CONNECTOR_CALL, etc.
    implementation_ref TEXT, -- Reference to Java method, Activity, or Rule
    input_schema TEXT, -- JSON Schema for input parameters
    output_schema TEXT, -- JSON Schema for output
    risk_level VARCHAR(50), -- LOW, MEDIUM, HIGH, CRITICAL
    requires_confirmation BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Join table for Agent <-> Tools
CREATE TABLE agent_tool_mapping (
    agent_id BIGINT REFERENCES ai_agents(id),
    tool_id BIGINT REFERENCES agent_tools(id),
    PRIMARY KEY (agent_id, tool_id)
);

-- Table for Agent Execution Sessions
CREATE TABLE agent_executions (
    id BIGSERIAL PRIMARY KEY,
    agent_id BIGINT REFERENCES ai_agents(id),
    case_id VARCHAR(255),
    status VARCHAR(50), -- RUNNING, COMPLETED, PAUSED, FAILED
    start_time TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    end_time TIMESTAMP WITH TIME ZONE,
    tokens_used INTEGER DEFAULT 0,
    latency_ms BIGINT DEFAULT 0
);

-- Table for Granular Audit Traces (The Tracer)
CREATE TABLE agent_traces (
    id BIGSERIAL PRIMARY KEY,
    execution_id BIGINT REFERENCES agent_executions(id),
    agent_id BIGINT REFERENCES ai_agents(id),
    action VARCHAR(255),
    reasoning TEXT, -- The "Chain of Thought" or LLM reasoning
    tool_call TEXT, -- The specific tool invoked
    input_data TEXT, -- JSON input
    output_data TEXT, -- JSON output
    confidence DOUBLE PRECISION,
    human_approved BOOLEAN,
    operator_id VARCHAR(255), -- Operator who approved if HITL
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Insert some default common tools
INSERT INTO agent_tools (name, description, tool_type, implementation_ref, risk_level)
VALUES 
('GetCaseDetails', 'Retrieve all properties and history of a specific case', 'CASE_ACTION', 'com.antigravity.pega.service.CaseService.getCaseDetails', 'LOW'),
('AdvanceCase', 'Move a case to the next stage or step', 'WORKFLOW_ACTION', 'com.antigravity.pega.service.WorkflowEngine.advanceCase', 'MEDIUM'),
('EvaluateDecisionTable', 'Run a decision table rule with provided inputs', 'RULE_EVALUATION', 'com.antigravity.pega.service.RuleEngine.evaluateTable', 'LOW'),
('SendNotification', 'Send an email or message to a recipient', 'NOTIFICATION', 'com.antigravity.pega.service.NotificationService.sendNotification', 'LOW');
