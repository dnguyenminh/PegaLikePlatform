# rule-async-queueprocessor — Queue Processor

**Module:** `pega-core`
**Description:** Async queue with DLQ support

---

## Cross-Rule Interactions

### Outbound (This Rule Calls)

- Activity (item processing)

### Inbound (Called By)

- Case events (queue items)
- DLQ (failed items)

### E2E Test Coverage
- Per-spec tests: `features/cross-rule-per-spec/rule-async-queueprocessor-cross-rule.feature`
