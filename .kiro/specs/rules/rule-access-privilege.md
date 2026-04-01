# rule-access-privilege — Privilege Token

**Module:** `pega-security`
**Description:** Fine-grained permission token

---

## Cross-Rule Interactions

### Outbound (This Rule Calls)

- _(leaf rule — no outbound calls)_

### Inbound (Called By)

- Access Role (privilege grant)
- FlowAction (privilege check)

### E2E Test Coverage
- Per-spec tests: `features/cross-rule-per-spec/rule-access-privilege-cross-rule.feature`
