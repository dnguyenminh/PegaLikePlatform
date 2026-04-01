# rule-access-deny-obj — Access Deny Rule

**Module:** `pega-security`
**Description:** Absolute deny for class/property access

---

## Cross-Rule Interactions

### Outbound (This Rule Calls)

- _(leaf rule — no outbound calls)_

### Inbound (Called By)

- Security Pipeline (step 4 RBAC — deny overrides allow)

### E2E Test Coverage
- Per-spec tests: `features/cross-rule-per-spec/rule-access-deny-obj-cross-rule.feature`
