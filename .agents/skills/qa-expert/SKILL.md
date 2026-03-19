---
name: qa-expert
description: Expert skill for Quality Assurance, Testing Strategy, and SDET (Software Development Engineer in Test) practices.
---

# Quality Assurance Expert Skill

This skill provides comprehensive guidelines for ensuring the highest quality of the BPM platform through rigorous testing and quality gates.

## Testing Strategy & Frameworks

### 1. The Test Pyramid
- **Unit Tests (70%)**: Focus on individual methods and logic using JUnit 5 and Mockito. Fast, isolated, and frequent.
- **Integration Tests (20%)**: Focus on component interactions, database integration, and API endpoints using Spring Boot Test and Testcontainers.
- **E2E/Acceptance Tests (10%)**: Focus on end-user journeys and business requirements using Serenity BDD and Screenplay Pattern.

### 2. Test-Driven Development (TDD)
- **Red-Green-Refactor**: Write a failing test first, implement the minimum code to pass, then refactor.
- **Behavior-Driven Development (BDD)**: Use Gherkin (Given/When/Then) to define business requirements before implementation.

## Advanced Quality Techniques

### 3. Code Coverage & Quality Gates
- **JaCoCo**: Maintain a minimum of 80%+ line and branch coverage.
- **Mutation Testing (Pitest)**: Verify the strength of your tests by injecting faults into the code.
- **Static Analysis**: Use SonarQube/Checkstyle to enforce coding standards and identify potential bugs early.

### 4. Contract Testing
- **Consumer-Driven Contracts (Pact)**: Ensure that API providers and consumers stay in sync without needing full E2E environments.

### 5. Non-Functional Testing
- **Performance Testing**: Use JMeter or Gatling to simulate load and identify bottlenecks.
- **Security Testing**: Follow OWASP guidelines to prevent common vulnerabilities (SQLi, XSS, etc.).
- **SLA Monitoring**: Ensure that business processes meet defined Service Level Agreements.

## Best Practices for "Not Missing Test Cases"

- **Edge Case Analysis**: Always test nulls, empty strings, boundary values (0, max, min), and exception paths.
- **Requirement Traceability**: Link every test case to a specific requirement or Gherkin scenario.
- **Peer Review**: Ensure that test code is reviewed with the same rigor as production code.
- **Continuous Testing**: Run the full test suite in CI/CD on every commit.

## Knowledge References
- [JUnit 5 User Guide](https://junit.org/junit5/docs/current/user-guide/)
- [Serenity BDD Manual](https://serenity-bdd.github.io/the-serenity-book/latest/index.html)
- [Pact Foundation](https://docs.pact.io/)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
