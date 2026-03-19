---
name: serenity-bdd
description: Senior expertise in Serenity BDD for building robust, maintainable, and scalable end-to-end automation frameworks using the Screenplay Pattern and Cucumber.
---

# Senior Serenity BDD Skill

This skill provides the architectural foundation and best practices for high-quality automated testing using Serenity BDD.

## Core Architectural Patterns

### 1. Screenplay Pattern (Solid Foundation)
Screenplay is the preferred pattern over Page Objects for complex enterprise applications.
- **Actors**: The core of the test. An Actor has **Abilities** (e.g., `BrowseTheWeb`, `CallAnApi`) and performs **Tasks**.
- **Tasks**: High-level business steps (e.g., `AddProductToCart`, `LoginToSystem`). They should be named in business terms.
- **Actions**: Low-level interactions (e.g., `Click`, `Enter`, `SelectFromOptions`).
- **Questions**: How the actor retrieves information from the system to verify state (e.g., `TheCurrentUrl`, `TheTextOf.element()`).

### 2. Cucumber & BDD Excellence
- **Declarative vs Imperative**: Scenarios must be declarative (Focus on *What*, not *How*).
- **Rule of Three**: Keep Scenario steps focused. If a scenario has more than 7-10 steps, it usually should be refactored into multiple scenarios or higher-level tasks.
- **Backgrounds**: Use for common setup within a feature file.
- **Tags**: Organize execution using `@smoke`, `@regression`, `@feature:login`.

## Advanced Testing Capabilities

### RESTful API Testing
- Leverage `serenity-rest-assured`.
- Actors use the `CallAnApi` ability.
- Tasks like `Send.a(PostRequest.to("/api/users").with(body))` ensure clean, readable API tests.
- Verify responses using `Ensure.that(lastResponse().statusCode(), is(200))`.

### UI Automation Best Practices
- **Waits**: Avoid hard-coded `Thread.sleep()`. Use Serenity's built-in `WaitUntil` or `Implicit` waits.
- **Target Locators**: Use robust CSS or XPath locators. Prefer IDs or data-attributes (e.g., `[data-testid='login-btn']`).
- **Responsive Testing**: Abilities to resize browsers for mobile/tablet validation.

## Reporting & Documentation
- **Living Documentation**: Serenity reports are the "Source of Truth" for business stakeholders.
- **Input Data Visibility (Full Context Rigor)**: A passing test is meaningless if the input data is hidden. 
  - **Mandatory**: Use Gherkin **DocStrings (`"""`)** to explicitly "introduce" all relevant data categories:
    - **Clipboard Pages**: Primary Page, Parameter Page, and Scope Pages (Thread/Operator/Node).
    - **Rule Definition**: The logic/configuration of the rule being tested.
  - **Reviewer Centric**: The report must provide enough context so a reviewer can manually verify the result using ONLY the data shown in the "When" section.
- **Descriptive Step Narratives**: Use steps that categorize data clearly (e.g., `When actor evaluates [rule] with the following context:`).
- **Screenshots**: Automatically captured on failure (and optionally on every step).
- **Custom Reports**: Use `@Step` and `@StepGroup` to make the report narrative clear.

## Clean Code & Tooling
- **SOLID in Automation**: Apply Interface Segregation for Abilities and SRP for Tasks.
- **Version Control**: Manage test code with the same rigor as production code (PRs, Code Reviews).
- **Data Management**: Use Data Page patterns or external JSON/CSV for large-scale data-driven tests.

## Knowledge References
- [Serenity BDD Official Docs](https://serenity-bdd.github.io/the-serenity-book/latest/index.html)
- [The Screenplay Pattern](https://serenity-bdd.github.io/the-serenity-book/latest/screenplay.html)
- [Cucumber BDD](https://cucumber.io/docs/bdd/)
