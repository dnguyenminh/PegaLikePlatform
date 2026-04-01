# rule-admin-feature — Feature Toggle

**Module:** `pega-core`
**Description:** Enable/disable features per tenant

---

## Cross-Rule Interactions

### Outbound (This Rule Calls)

- _(leaf rule — no outbound calls)_

### Inbound (Called By)

- API endpoints (feature gate)
- UI (conditional rendering)

### E2E Test Coverage
- Per-spec tests: `features/cross-rule-per-spec/rule-admin-feature-cross-rule.feature`
