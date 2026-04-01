# rule-obj-sladefinition — SLA Definition

**Module:** `pega-sla`
**Description:** Service Level Agreement with Goal/Deadline/Passed

---

## Cross-Rule Interactions

### Outbound (This Rule Calls)

- Activity (escalation)
- Correspondence (notify)
- Service Calendar

### Inbound (Called By)

- Flow (AssignmentShape)
- CaseType (case/stage SLA)

### E2E Test Coverage
- Per-spec tests: `features/cross-rule-per-spec/rule-obj-sladefinition-cross-rule.feature`
