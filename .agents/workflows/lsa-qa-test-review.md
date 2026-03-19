---
description: Workflow for Pega LSA to review QA Expert test suites across any BPM module, ensuring Pega Infinity 25 alignment.
---

# LSA QA Test Review Workflow (Enterprise Version)

This workflow defines the mandatory review process by a Pega Lead System Architect (LSA) for test suites created by the QA Expert. It applies to all modules in the custom BPM platform.

## Step 1: QA Submission
The **QA Expert** must provide:
- A clear [walkthrough.md](file:///path/to/walkthrough.md) for the specific **[module-name]**.
- Evidence of successful core test execution (`BUILD SUCCESSFUL`).
- Summary of Happy and Unhappy path scenarios for the module's features.

## Step 2: Feature Mapping (LSA)
The **Pega LSA** maps the custom platform features in **[module-name]** to Pega Infinity 25 counterparts.

### Comprehensive Mapping Table:
| BPM Module | Pega Infinity 25 Equivalent | Key Focus Areas |
| :--- | :--- | :--- |
| `pega-app` | `Rule-Portal`, `Rule-WebApp` | Portal Navigation, Constellation UI, Mobile |
| `pega-case` | `Rule-Obj-Case`, `Rule-Obj-Stage` | Stages, Steps, Case Lifecycle management |
| `pega-core` | `Rule-Engine-`, `System-` | Rule resolution, Engine Utilities, Core Services |
| `pega-data` | `Rule-Obj-DataPage`, `Data-` | Scopes, Refresh Strategy, Clipboard operations |
| `pega-decision`| `Rule-Declare-DecisionTable`, `Decision-` | Decision Tables, Trees, Map Values |
| `pega-integration`| `Rule-Connect-REST`, `Rule-Service-` | API Contracts, Error Handling, Mapping |
| `pega-reporting`| `Rule-Obj-Report-Definition` | Filters, Joins, Aggregations, Performance |
| `pega-security`| `Rule-Access-Role-`, `Data-Admin-Operator-` | RBAC, ABAC, Security Policies |
| `pega-sla` | `Rule-Obj-ServiceLevel` | Goal/Deadline/Passed-Deadline logic |
| `pega-ui` | `Rule-HTML-Section`, `Rule-Obj-Property-View`| Dynamic views, UI Constellation compliance |
| `pega-workflow`| `Rule-Obj-Flow`, `Work-` | Process orchestration, Routing, Wait steps |

## Step 3: Gap Analysis (BA/LSA Expert)
The **LSA** and **BA Expert** perform a gap analysis against Infinity 25 standards for the target module:
- [ ] **Functional Parity**: Does the test cover the core Pega logic for this rule type?
- [ ] **Security**: Is access control verified for the specific module's operations?
- [ ] **Integration/Events**: Are external triggers and internal BPM events validated?
- [ ] **Agentic AI**: For relevant modules, is the Agentic Process Fabric or Generative AI Blueprint alignment tested?

## Step 4: Decision & Sign-off
- **Approve**: If coverage is >= 95% of equivalent Pega feature set and includes robust error handling.
- **Request Enhancement**: If critical Gaps are identified relative to Pega standards.

// turbo
3. Run the automated verification for the target module:
```powershell
./gradlew :[module-name]:test
```
