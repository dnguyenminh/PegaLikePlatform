# Antigravity BPM Platform

An enterprise-grade, Pega-like BPM platform built with Java 21, Spring Boot, and Next.js.

## Modules

- `pega-core`: Base entities, security, and common utilities.
- `pega-case`: Case management engine, lifecycle, and operations.
- `pega-workflow`: BPMN-like process orchestration and stage-step execution.
- `pega-rule`: Universal Rule Resolution engine (Decision Tables, Trees, etc.).
- `pega-data`: Data pages and integration mapping.
- `pega-notification`: Multi-channel notification service (Email, SMS, In-App).
- `pega-agentic`: AI Agentic Engine, GenAI Blueprint, and Prediction Studio.
- `pega-reporting`: Business intelligence and SLA monitoring.
- `pega-app`: The main Spring Boot application container.

## Getting Started

### Prerequisites
- Java 21+
- Docker & Docker Compose
- Gradle 8+

### Setup
1. Clone the repository.
2. Start the database:
   ```bash
   docker-compose up -d db
   ```
3. Run the application:
   ```bash
   ./gradlew bootRun
   ```

### API Documentation
Once running, the Actuator health endpoints are available at:
- `http://localhost:8080/actuator/health`
- `http://localhost:8080/actuator/metrics`

## Agentic AI Capabilities
This platform features a Pega Infinity 25-inspired Agentic AI Engine:
- **GenAI Blueprint**: Generate entire apps from business descriptions.
- **Agentic Fabric**: Orchestrate AI agents with tool-calling capabilities.
- **Prediction Studio**: Adaptive and predictive ML models integrated into workflow.
