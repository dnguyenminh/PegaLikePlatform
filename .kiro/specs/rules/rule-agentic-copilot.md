# rule-agentic-copilot — Agentic Copilot

**Module:** `pega-agentic`
**Description:** AI agent with tools and LLM integration

---

## Cross-Rule Interactions

### Outbound (This Rule Calls)

- Activity (tool execution)
- DataPage (context loading)
- Connector (LLM call)

### Inbound (Called By)

- Flow (AgentShape)
- UI (Copilot panel)

### E2E Test Coverage
- Per-spec tests: `features/cross-rule-per-spec/rule-agentic-copilot-cross-rule.feature`
