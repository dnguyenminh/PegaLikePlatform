# rule-decision-strategy — Decision Strategy

**Module:** `pega-decision`
**Description:** NBA pipeline: Import→Filter→Score→Prioritize

---

## Cross-Rule Interactions

### Outbound (This Rule Calls)

- DataPage (import)
- DecisionTable (score)
- When Rule (filter)
- Adaptive Model (propensity)

### Inbound (Called By)

- Flow (DecisionShape)
- Activity
- Real-time API

### E2E Test Coverage
- Per-spec tests: `features/cross-rule-per-spec/rule-decision-strategy-cross-rule.feature`
