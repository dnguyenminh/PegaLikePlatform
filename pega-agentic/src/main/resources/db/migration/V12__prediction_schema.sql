-- Table for Predictive and Adaptive Models
CREATE TABLE ml_models (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    model_type VARCHAR(50), -- ADAPTIVE, PREDICTIVE, TEXT_ANALYTICS
    target_outcome VARCHAR(255), -- What it predicts (e.g., 'LoanApproved', 'Churn')
    status VARCHAR(50), -- ACTIVE, SHADOW, RETIRED
    context_class VARCHAR(255), -- Data class for features
    learning_rate DOUBLE PRECISION DEFAULT 0.1,
    exploration_rate DOUBLE PRECISION DEFAULT 0.05,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Table for Model Versions
CREATE TABLE ml_model_versions (
    id BIGSERIAL PRIMARY KEY,
    model_id BIGINT REFERENCES ml_models(id),
    version_number INTEGER NOT NULL,
    performance_score DOUBLE PRECISION DEFAULT 0.0, -- AUC or F1
    artifact_path TEXT, -- Where the model file is stored
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Table for Prediction History and Feedback
CREATE TABLE ml_prediction_results (
    id BIGSERIAL PRIMARY KEY,
    model_id BIGINT REFERENCES ml_models(id),
    case_id VARCHAR(255),
    input_features TEXT, -- JSON snapshot of inputs
    predicted_value TEXT,
    propensity DOUBLE PRECISION, -- Probability
    actual_outcome TEXT, -- For feedback loop
    feedback_received_at TIMESTAMP WITH TIME ZONE,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
