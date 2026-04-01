# Flow Designer Shape Properties Spec — Pega '25 Parity

> Sources: KB #2828 (Process Shapes), KB #2827 (Flow Actions), KB #2742 (Connecting Shapes)
> Cross-referenced with: workflow-conventions.md, PropertiesPanel.jsx, ShapePalette.jsx
> Author: BA/PO — verified against Pega '25 documentation

## Architecture: 3 Separate Entities

In Pega, the Flow Designer has 3 distinct configurable entities. Properties MUST be placed on the correct entity.

### Entity 1: Flow Action (Rule-Obj-FlowAction)

Flow Action is a **separate rule**, NOT a shape. It defines what happens when a user interacts with an Assignment. Two types:

- **Connector Action**: attached to a connector exiting an Assignment shape → completes assignment + advances flow
- **Local Action**: attached to an Assignment shape → updates data but does NOT advance flow (e.g. Save Draft, Add Note)

**Properties (all on Flow Action, NOT on shape or connector):**

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| `actionName` | text | ✅ | Display name (e.g. "Submit", "Approve", "Reject") |
| `actionType` | select: CONNECTOR / LOCAL | ✅ | Connector advances flow; Local does not |
| `viewId` | reference (View/Section) | optional | **Form displayed when user selects this action** |
| `preProcessing` | list of ProcessingStep | optional | Steps run BEFORE form displays (Data Transform, Activity, Automation) |
| `postProcessing` | list of ProcessingStep | optional | Steps run AFTER user submits (Data Transform, Activity, Automation, Save Data Page) |
| `validateRule` | reference (Validate rule) | optional | Validate form before submit |
| `validateForm` | boolean | optional | Enable/disable form validation |
| `actionButtons` | list of {label, style} | optional | Custom button labels + styles (PRIMARY, SECONDARY, DANGER, LINK) |
| `confirmMessage` | text | optional | Confirm dialog text before executing |
| `backToBackProcessing` | boolean | optional | Auto-advance to next assignment after completion |
| `style` | select: PRIMARY / SECONDARY / DANGER / LINK | optional | Button visual style |

### Entity 2: Connector (Edge between shapes)

Connectors link shapes. Connectors FROM Assignment shapes have special properties.

**Properties for connectors FROM Assignment/Assignment Service shapes:**

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| `flowActionId` | reference (Flow Action) | ✅ | Which Flow Action this connector triggers |
| `likelihood` | number (1-100) | optional | Expected % of times users choose this path (determines display order) |

**Properties for connectors FROM any other shape (Decision, etc.):**

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| `conditionType` | select: ALWAYS / ELSE / RESULT / WHEN / PERCENTAGE | ✅ | When to follow this connector |
| `resultValue` | text | conditional | Return value to match (when conditionType=RESULT) |
| `whenRule` | reference (When Rule) | conditional | When condition (when conditionType=WHEN) |
| `percentage` | number (1-100) | conditional | % of runs (when conditionType=PERCENTAGE, Decision Fork only) |

**Properties for ALL connectors:**

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| `label` | text | optional | Display text on arrow |
| `auditNote` | text | optional | Message for case audit trail |
| `setProperties` | reference (Data Transform) or property map | optional | Set properties when traversing connector |
| `order` | number | optional | Evaluation order (connectors evaluated in decreasing likelihood) |
| `isDefault` | boolean | optional | Default/otherwise branch |

### Entity 3: Shapes (Nodes on canvas)

Each shape has its own properties. **viewId does NOT belong here** — it belongs on Flow Action.

---

## Shape Properties by Category

### A. General Shapes

#### Start
- **Availability**: App Studio + Dev Studio
- **Properties**: None configurable (just marks the beginning)
- **Current status**: ✅ Exists, no properties needed

#### End
- **Availability**: App Studio + Dev Studio
- **Properties**:

| Property | Type | Required | Status | Description |
|----------|------|----------|--------|-------------|
| `status` | select | ✅ | 🆕 NEW | Resolved status: Resolved-Completed, Resolved-Rejected, Resolved-Withdrawn, custom |

#### Assignment
- **Availability**: App Studio + Dev Studio
- **Properties**:

| Property | Type | Required | Status | Description |
|----------|------|----------|--------|-------------|
| `assignTo` | text | optional | ✅ EXISTS | Operator ID or expression |
| `workQueue` | text | optional | 🆕 NEW | Work queue name |
| `routingStrategy` | select: WORKLIST / WORKBASKET / SKILL_BASED / BUSINESS_LOGIC / ROUND_ROBIN | optional | 🆕 NEW | How to route the assignment |
| `routingRuleId` | reference | conditional | 🆕 NEW | Routing rule (when strategy=BUSINESS_LOGIC) |
| `instructionText` | textarea | optional | 🆕 NEW | Guidance text for user |
| `localActions` | list of Flow Action refs | optional | 🆕 NEW | Local Actions (update data without advancing) |
| `slaRef` | reference (SLA rule) | optional | 🆕 NEW | SLA for this assignment |
| `transferOptions` | checkboxes | optional | 🆕 NEW | Allow transfer, delegate, release |
| `initialUrgency` | number | optional | 🆕 NEW | Override urgency for this assignment |

**NOTE**: `viewId` does NOT go here. It belongs on the Flow Action attached to the connector.

#### Decision
- **Availability**: App Studio + Dev Studio
- **Properties**:

| Property | Type | Required | Status | Description |
|----------|------|----------|--------|-------------|
| `decisionLogicType` | select: WHEN_RULE / EXPRESSION / DECISION_TABLE / DECISION_TREE | ✅ | 🆕 NEW | Type of decision logic |
| `whenRule` | reference | conditional | ✅ EXISTS (partial) | When Rule (when type=WHEN_RULE) |
| `expression` | text | conditional | 🆕 NEW | Inline expression (when type=EXPRESSION) |
| `decisionTableRef` | reference | conditional | 🆕 NEW | Decision Table (when type=DECISION_TABLE) |
| `decisionTreeRef` | reference | conditional | 🆕 NEW | Decision Tree (when type=DECISION_TREE) |

#### SubProcess
- **Availability**: App Studio + Dev Studio
- **Properties**:

| Property | Type | Required | Status | Description |
|----------|------|----------|--------|-------------|
| `subFlowName` | reference (Flow) | ✅ | ✅ EXISTS | Target flow to call |
| `executionMode` | select: SYNC / ASYNC | optional | 🆕 NEW | Synchronous or asynchronous |

#### Split Join (Dev Studio only)
- **Availability**: Dev Studio only
- **Properties**:

| Property | Type | Required | Status | Description |
|----------|------|----------|--------|-------------|
| `joinType` | select: AND / OR | ✅ | 🆕 NEW | AND=wait all, OR=wait any |

#### Split For Each (Dev Studio only)
- **Availability**: Dev Studio only
- **Properties**:

| Property | Type | Required | Status | Description |
|----------|------|----------|--------|-------------|
| `iteratorPropertyPath` | text | ✅ | 🆕 NEW | PAGE_LIST property to iterate |
| `subFlowId` | reference (Flow) | ✅ | 🆕 NEW | Flow to run for each item |

#### Utility (Dev Studio only)
- **Availability**: Dev Studio only
- **Properties**:

| Property | Type | Required | Status | Description |
|----------|------|----------|--------|-------------|
| `activityRef` | reference (Activity/Automation) | ✅ | 🆕 NEW | Activity or Automation to call |

#### Integrator (Dev Studio only)
- **Availability**: Dev Studio only
- **Properties**:

| Property | Type | Required | Status | Description |
|----------|------|----------|--------|-------------|
| `connectorActivity` | reference (Activity) | ✅ | ✅ EXISTS (partial) | Activity that calls connector |

#### Swimlane (Dev Studio only)
- **Availability**: Dev Studio only
- **Properties**:

| Property | Type | Required | Status | Description |
|----------|------|----------|--------|-------------|
| `swimlaneName` | text | ✅ | 🆕 NEW | Name |
| `roleName` | text | optional | 🆕 NEW | Role/team responsible |

#### Annotation
- **Availability**: App Studio + Dev Studio
- **Properties**:

| Property | Type | Required | Status | Description |
|----------|------|----------|--------|-------------|
| `annotationText` | textarea | ✅ | 🆕 NEW | Notes/comments text |

---

### B. Automation Shapes

#### Approval
- **Availability**: App Studio + Dev Studio
- **Properties**:

| Property | Type | Required | Status | Description |
|----------|------|----------|--------|-------------|
| `approver` | text | ✅ | ✅ EXISTS | Approver expression (operator, reporting structure, authority matrix) |
| `approvalMode` | select: SINGLE / ALL_MUST_APPROVE / MAJORITY / CASCADING / AUTHORITY_MATRIX | ✅ | PARTIAL (3→5) | Approval mode |
| `onRejectStage` | reference (Stage) | optional | 🆕 NEW | Stage to move to on rejection |
| `cascadingLevels` | number | conditional | 🆕 NEW | Reporting levels (when mode=CASCADING) |
| `authorityMatrixRef` | reference | conditional | 🆕 NEW | Authority matrix (when mode=AUTHORITY_MATRIX) |

#### Wait
- **Availability**: App Studio + Dev Studio
- **Properties**:

| Property | Type | Required | Status | Description |
|----------|------|----------|--------|-------------|
| `waitConditionType` | select: DURATION / DATETIME_PROPERTY / CASE_STATUS / EVENT | ✅ | 🆕 NEW | Type of wait condition |
| `durationValue` | number | conditional | ✅ EXISTS (partial) | Duration value (when type=DURATION) |
| `durationUnit` | select: MINUTES / HOURS / DAYS / BUSINESS_DAYS | conditional | 🆕 NEW | Duration unit |
| `dateTimeProperty` | text | conditional | 🆕 NEW | Property path (when type=DATETIME_PROPERTY) |
| `targetCaseId` | text | conditional | 🆕 NEW | Case ID expression (when type=CASE_STATUS) |
| `targetStatus` | text | conditional | 🆕 NEW | Status to wait for (when type=CASE_STATUS) |
| `eventName` | text | conditional | 🆕 NEW | Event name (when type=EVENT) |

#### Create Case
- **Availability**: App Studio + Dev Studio
- **Properties**:

| Property | Type | Required | Status | Description |
|----------|------|----------|--------|-------------|
| `caseType` | reference (Case Type) | ✅ | ✅ EXISTS | Case type to create |
| `caseRelation` | select: CHILD / TOP_LEVEL / SPIN_OFF | ✅ | ✅ EXISTS | Relationship type |
| `dataTransformId` | reference (Data Transform) | optional | 🆕 NEW | Initialize data for new case |
| `propagationMode` | select: NONE / PARENT_TO_CHILD / BIDIRECTIONAL | optional | 🆕 NEW | Data propagation mode |

#### Send Email
- **Availability**: App Studio + Dev Studio
- **Properties**:

| Property | Type | Required | Status | Description |
|----------|------|----------|--------|-------------|
| `correspondenceRef` | reference (Correspondence) | ✅ | ✅ EXISTS (as `correspondence`) | Correspondence rule |
| `toExpression` | text | ✅ | ✅ EXISTS (as `emailTo`) | Recipient expression |
| `ccExpression` | text | optional | 🆕 NEW | CC recipients |
| `bccExpression` | text | optional | 🆕 NEW | BCC recipients |

#### Run Data Transform
- **Availability**: App Studio + Dev Studio
- **Properties**:

| Property | Type | Required | Status | Description |
|----------|------|----------|--------|-------------|
| `dataTransformRef` | reference (Data Transform) | ✅ | ✅ EXISTS (as `dataTransform`) | Data Transform to run |
| `targetPage` | text | optional | 🆕 NEW | Target clipboard page |
| `sourcePage` | text | optional | 🆕 NEW | Source clipboard page |

#### Agent
- **Availability**: App Studio + Dev Studio
- **Properties**:

| Property | Type | Required | Status | Description |
|----------|------|----------|--------|-------------|
| `agentRule` | reference (Agent) | ✅ | ✅ EXISTS | Agent rule to run |
| `requireHumanReview` | boolean | optional | 🆕 NEW | Human-in-the-loop review |

#### GenAI Connect
- **Availability**: App Studio + Dev Studio
- **Properties**:

| Property | Type | Required | Status | Description |
|----------|------|----------|--------|-------------|
| `genaiRule` | reference (GenAI Connect) | ✅ | ✅ EXISTS | GenAI Connect rule |

#### Other Automation Shapes (minimal config, mostly single reference field)

| Shape | Key Property | Status |
|-------|-------------|--------|
| Send Notification | `notificationRule` | ✅ EXISTS |
| Change to Stage | `targetStage` | ✅ EXISTS |
| Change to Next Stage | (none) | ✅ EXISTS |
| Change to Previous Stage | (none) | ✅ EXISTS |
| Post to Pulse | `pulseMessage` | ✅ EXISTS |
| Attach Content | `attachCategory` | ✅ EXISTS |
| Create PDF | `pdfSection` (sectionRef) | ✅ EXISTS |
| Generate Document | `docTemplate` (templateRef) | ✅ EXISTS |
| Search Duplicates | `matchCriteria` | ✅ EXISTS |
| Update Case | `targetCase`, `updateProperty` | ✅ EXISTS |
| Push Notification | `pushTemplate` | ✅ EXISTS |
| Load Data Page | `dataPage` | ✅ EXISTS |
| Save Data Page | `dataPage` | ✅ EXISTS |
| Run in Background | `bgActivity` | ✅ EXISTS |
| Questionnaire | `questionnaire` | ✅ EXISTS |

---

### C. Conversation Shapes

#### Ask a Question
- **Properties**:

| Property | Type | Required | Status | Description |
|----------|------|----------|--------|-------------|
| `questionText` | textarea | ✅ | ✅ EXISTS | Question to display |
| `questionType` | select: TEXT / SINGLE_CHOICE / MULTI_CHOICE / DATE / NUMBER / BOOLEAN | optional | 🆕 NEW | Response format |
| `choices` | list of text | conditional | 🆕 NEW | Options (when type=SINGLE_CHOICE/MULTI_CHOICE) |
| `responsePropertyPath` | text | optional | 🆕 NEW | Property to store answer |
| `smartValidation` | boolean | optional | 🆕 NEW | Validate response format |

#### Send a Message
- **Properties**:

| Property | Type | Required | Status | Description |
|----------|------|----------|--------|-------------|
| `messageText` | textarea | ✅ | ✅ EXISTS | Message to display |

#### Conversation Flow
- **Properties**:

| Property | Type | Required | Status | Description |
|----------|------|----------|--------|-------------|
| `convProcess` | reference (Flow) | ✅ | ✅ EXISTS | Conversation process to start |

#### Custom Event
- **Properties**:

| Property | Type | Required | Status | Description |
|----------|------|----------|--------|-------------|
| `eventName` | text | ✅ | 🆕 NEW | Custom event name |
| `eventData` | key-value map | optional | 🆕 NEW | Data to send with event |

---

### D. System Shapes (Dev Studio only, not in current palette)

#### Ticket
| Property | Type | Description |
|----------|------|-------------|
| `ticketName` | text | Named checkpoint — flow can jump here |

#### Persist Case
| Property | Type | Description |
|----------|------|-------------|
| (none) | — | Force save case data at this point |

#### Assignment Service (Dev Studio only)
| Property | Type | Description |
|----------|------|-------------|
| `activityRef` | reference | Activity connecting to external system |

---

## Summary: What's NEW vs EXISTS

| Category | Total Properties | Existing | New |
|----------|-----------------|----------|-----|
| Flow Action entity | 11 | 0 | 11 (entire entity is new) |
| Connector (from Assignment) | 2 | 0 | 2 |
| Connector (general) | 6 | 3 | 3 |
| Assignment shape | 9 | 1 | 8 |
| End shape | 1 | 0 | 1 |
| Decision shape | 5 | 1 | 4 |
| Approval shape | 5 | 2 | 3 |
| Wait shape | 7 | 1 | 6 |
| Create Case shape | 4 | 2 | 2 |
| Other shapes | ~30 | ~25 | ~5 |
| **TOTAL** | **~80** | **~35** | **~45** |

## Implementation Priority

1. **Phase 0**: Flow Action entity + Connector upgrade (architectural foundation)
2. **Phase 1**: Assignment, End, Decision (most-used shapes)
3. **Phase 2**: Approval, Wait, Create Case, SubProcess
4. **Phase 3**: Remaining shapes + new palette entries (Annotation, Swimlane, Ticket, PersistCase)
