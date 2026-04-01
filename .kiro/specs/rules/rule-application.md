# rule-application — Application Definition

**Module:** `pega-core`
**Description:** App with ruleset stack and built-on hierarchy

---

## Cross-Rule Interactions

### Outbound (This Rule Calls)

- Ruleset (app rulesets)
- Access Group (default AG)

### Inbound (Called By)

- Organization (app registry)
- Rule Resolution (ruleset priority)

### E2E Test Coverage
- Per-spec tests: `features/cross-rule-per-spec/rule-application-cross-rule.feature`
