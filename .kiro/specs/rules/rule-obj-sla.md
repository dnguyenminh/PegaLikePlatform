# Rule-Obj-SLA — SLA Definition

## Requirements

### Yêu Cầu A14: Nhóm 13 — Core Case Management (2 Rule Types)

**User Story:** Là một Business Analyst, tôi muốn định nghĩa cấu trúc vòng đời Case và SLA bằng metadata, để quản lý quy trình xử lý công việc từ đầu đến cuối.

> **Tham khảo Pega — Case Type Instance List & Workflow Designer:**
![Case Type Workflow Designer — Giao diện thiết kế vòng đời Case với Stages pipeline, Processes, và Steps](../../../screenshots/03-case-type-workflow-designer.png)

> **Tham khảo Pega — SLA Instance List & Designer:**
![SLA Designer — Rule "pyCaseTypeDefault" hiển thị: Goal (days/hours + action), Deadline (days/hours + action + urgency increase), Passed Deadline (repeats, interval, action, urgency increase). Ba mức escalation: Goal → Deadline → Passed Deadline](../../../screenshots/37-sla-designer.png)

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-CaseType` — Cấu trúc vòng đời Case với name, stages (id, name, processes list với flowRule reference), và caseStatusMap. Mỗi Stage chứa Processes, mỗi Process tham chiếu đến một Flow Rule.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-SLADefinition` — Khung thỏa thuận dịch vụ với appliesTo, goal (days, hours, action), deadline (days, hours, action, urgencyIncrease), và passedDeadline (repeats, hoursInterval, action, urgencyIncrease).

---

### Yêu Cầu C11: SLA Designer

**User Story:** Là một Business Analyst, tôi muốn có màn hình thiết kế SLA trực quan, để cấu hình Goal, Deadline, và Passed-Deadline với timeline visual.

#### Tiêu Chí Chấp Nhận

1. THE SLA_Designer SHALL hiển thị timeline visual với 3 mốc: Goal (màu vàng), Deadline (màu cam), Passed-Deadline (màu đỏ).
2. THE SLA_Designer SHALL cho phép cấu hình cho mỗi mốc: days, hours, action (Activity/Notification), urgencyIncrease.
3. THE SLA_Designer SHALL cho phép cấu hình Passed-Deadline repeats (lặp lại sau mỗi N giờ).
4. THE SLA_Designer SHALL hỗ trợ chọn Service Calendar (lịch làm việc) để tính SLA theo giờ hành chính.
5. THE SLA_Designer SHALL lưu thành JSON payload tương thích với `Rule-Obj-SLADefinition` schema.

---

### Yêu Cầu D8: Bước 8 — Cấu Hình SLA và Escalation

**User Story:** Là một Business Analyst, tôi muốn cấu hình SLA cho mỗi Assignment, để đảm bảo công việc được xử lý đúng thời hạn.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ gán SLA cho Assignment Shape trong Flow với 3 mốc: Goal, Deadline, Passed-Deadline.
2. WHEN Goal time đạt, THE SLA_Engine SHALL thực thi action được cấu hình (ví dụ: gửi notification cho Manager) và tăng Urgency theo `urgencyIncrementGoal`.
3. WHEN Deadline time đạt, THE SLA_Engine SHALL thực thi escalation action (ví dụ: chuyển Assignment cho Director) và tăng Urgency theo `urgencyIncrementDeadline`.
4. WHEN Passed-Deadline, THE SLA_Engine SHALL lặp lại action theo interval được cấu hình (ví dụ: mỗi 24 giờ gửi notification) và tăng Urgency theo `urgencyIncrementPassed`.
5. THE SLA_Engine SHALL tính thời gian SLA theo Service Calendar (chỉ tính giờ hành chính, trừ ngày nghỉ).
6. WHEN Case chuyển sang trạng thái `Pending`, THE SLA_Engine SHALL tạm dừng (pause) SLA timer và lưu `pausedAt` timestamp.
7. THE BPM_Platform SHALL triển khai **Urgency Model** theo Pega '25 (doc #5864):
   - Urgency là giá trị số từ 0 đến 100, biểu thị mức độ quan trọng của Case/Assignment
   - **Case Urgency** (`pxUrgencyWork`): tính bằng Declare Expression, kết hợp initial urgency + SLA increments + manual adjustments
   - **Assignment Urgency** (`pxUrgencyAssign`): tính dựa trên Case Urgency + assignment-specific adjustments
   - Giá trị Urgency mặc định khi tạo Case: 10
   - Urgency càng cao → Assignment hiển thị càng trên đầu Worklist
8. THE SLA_Engine SHALL hỗ trợ cấu hình Urgency increment cho mỗi mốc SLA:
   - `urgencyIncrementGoal` — Tăng khi đạt Goal (mặc định: +5)
   - `urgencyIncrementDeadline` — Tăng khi đạt Deadline (mặc định: +10)
   - `urgencyIncrementPassed` — Tăng khi quá Deadline (mặc định: +20)
9. THE BPM_Platform SHALL hỗ trợ SLA cho nhiều cấp: Case-level SLA, Stage-level SLA, Process-level SLA, và Step-level SLA. SLA cấp thấp hơn override cấp cao hơn.
10. THE BPM_Platform SHALL hỗ trợ `pyUrgencyWorkAdjust` property để manual adjust Case Urgency tại runtime (VD: VIP customer → +20 urgency).

---

### O14: Rule-Obj-ServiceLevelAgreement — SLA (Production-Ready)

**Rule Type:** `Rule-Obj-ServiceLevelAgreement`
**Nhóm:** Process
**Pega Equivalent:** `Rule-Obj-ServiceLevelAgreement` (Records > Process > Service Level Agreement)
**React Component:** `<SLADesigner />`
**Route:** `/studio/rule/Rule-Obj-ServiceLevelAgreement/{id}`

#### O14-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Obj-ServiceLevelAgreement",
  "description": "",
  "slaType": "ASSIGNMENT",
  "calculationMode": "INTERVAL",
  "goal": {
    "enabled": true,
    "interval": {
      "days": 0,
      "hours": 4,
      "minutes": 0
    },
    "dateTimeProperty": null,
    "businessCalendar": "DefaultCalendar",
    "useBusinessDays": true,
    "actions": [
      {
        "id": "goal-action-1",
        "actionType": "NOTIFY",
        "notificationTemplate": "SLAGoalWarning",
        "recipientType": "ASSIGNEE",
        "recipient": null,
        "escalateTo": null,
        "changePriority": null,
        "runActivity": null,
        "runDataTransform": null,
        "order": 1
      }
    ]
  },
  "deadline": {
    "enabled": true,
    "interval": {
      "days": 1,
      "hours": 0,
      "minutes": 0
    },
    "dateTimeProperty": null,
    "businessCalendar": "DefaultCalendar",
    "useBusinessDays": true,
    "repeatEnabled": false,
    "repeatInterval": null,
    "repeatMaxCount": 3,
    "actions": [
      {
        "id": "deadline-action-1",
        "actionType": "ESCALATE",
        "notificationTemplate": "SLADeadlineEscalation",
        "recipientType": "MANAGER",
        "recipient": null,
        "escalateTo": "ManagerWorkbasket",
        "changePriority": "URGENT",
        "runActivity": null,
        "runDataTransform": null,
        "order": 1
      }
    ]
  },
  "passedDeadline": {
    "enabled": true,
    "interval": {
      "days": 2,
      "hours": 0,
      "minutes": 0
    },
    "dateTimeProperty": null,
    "businessCalendar": "DefaultCalendar",
    "useBusinessDays": true,
    "actions": [
      {
        "id": "passed-action-1",
        "actionType": "RESOLVE",
        "notificationTemplate": "SLAPassedDeadline",
        "recipientType": "OWNER",
        "recipient": null,
        "escalateTo": null,
        "changePriority": null,
        "runActivity": "AutoResolveTimeout",
        "runDataTransform": null,
        "order": 1
      }
    ]
  },
  "urgencyConfig": {
    "initialUrgency": 10,
    "goalUrgencyIncrement": 10,
    "deadlineUrgencyIncrement": 15,
    "passedDeadlineUrgencyIncrement": 20
  },
  "pxObjClass": "Rule-Obj-ServiceLevelAgreement"
}
```

**Bảng Properties Chi Tiết:**

| # | Property | Kiểu | Bắt Buộc | Mặc Định | Pega Field | Mô Tả |
|---|----------|------|----------|----------|------------|-------|
| 1 | `slaType` | ENUM(`ASSIGNMENT`, `CASE`, `STAGE`, `STEP`) | Có | `ASSIGNMENT` | `pySLAType` | Áp dụng cho đối tượng nào |
| 2 | `calculationMode` | ENUM(`INTERVAL`, `DATETIME_PROPERTY`) | Có | `INTERVAL` | `pyCalcMode` | Tính theo khoảng thời gian hay property |
| 3 | `goal.enabled` | Boolean | Có | `true` | — | Bật mốc Goal |
| 4 | `goal.interval` | Object{days,hours,minutes} | Có* | — | `pyGoalInterval` | Khoảng thời gian Goal |
| 5 | `goal.dateTimeProperty` | String | Có* | `null` | `pyGoalDateTime` | Property chứa thời điểm Goal |
| 6 | `goal.businessCalendar` | String | Không | `"DefaultCalendar"` | `pyCalendar` | Lịch làm việc |
| 7 | `goal.useBusinessDays` | Boolean | Có | `true` | — | Tính theo ngày làm việc |
| 8 | `goal.actions` | Array\<SLAAction\> | Không | `[]` | — | Hành động khi đạt Goal |
| 9 | `deadline.enabled` | Boolean | Có | `true` | — | Bật mốc Deadline |
| 10 | `deadline.interval` | Object{days,hours,minutes} | Có* | — | `pyDeadlineInterval` | Khoảng thời gian Deadline |
| 11 | `deadline.repeatEnabled` | Boolean | Có | `false` | — | Lặp lại deadline |
| 12 | `deadline.repeatInterval` | Object{days,hours,minutes} | Không | `null` | — | Khoảng lặp |
| 13 | `deadline.repeatMaxCount` | Integer | Không | `3` | — | Số lần lặp tối đa |
| 14 | `passedDeadline.enabled` | Boolean | Có | `true` | — | Bật mốc Passed Deadline |
| 15 | `passedDeadline.interval` | Object{days,hours,minutes} | Có* | — | `pyPassedInterval` | Khoảng thời gian Passed Deadline |
| 16 | `actions[].actionType` | ENUM(`NOTIFY`, `ESCALATE`, `REASSIGN`, `CHANGE_PRIORITY`, `RUN_ACTIVITY`, `RUN_DATA_TRANSFORM`, `RESOLVE`) | Có | — | — | Loại hành động |
| 17 | `urgencyConfig.initialUrgency` | Integer (0-100) | Có | `10` | `pyUrgencyInitial` | Urgency ban đầu |
| 18 | `urgencyConfig.goalUrgencyIncrement` | Integer | Có | `10` | — | Tăng urgency khi Goal |
| 19 | `urgencyConfig.deadlineUrgencyIncrement` | Integer | Có | `15` | — | Tăng urgency khi Deadline |

#### O14-B: Designer Screen — Tab-by-Tab Layout

**Tổng quan:** 5 tabs. Giao diện chính là visual timeline editor.

**Tab 1: SLA Definition (giao diện chính — Visual Timeline)**

*Toolbar:*
- `slaType` (Dropdown: 📋 Assignment / 📁 Case / 🏷️ Stage / 👣 Step)
- `calculationMode` (Radio: ⏱️ Interval / 📅 DateTime Property)

*Visual Timeline (horizontal):*
- **Timeline bar (nền gradient: xanh → vàng → đỏ):**
  - Start marker (▶️, bên trái)
  - Goal marker (🟡, vị trí tỷ lệ): kéo để điều chỉnh
  - Deadline marker (🟠, vị trí tỷ lệ): kéo để điều chỉnh
  - Passed Deadline marker (🔴, vị trí tỷ lệ): kéo để điều chỉnh
  - Mỗi marker có tooltip hiển thị thời gian
- **Dưới timeline — 3 panels ngang:**
  - **Goal Panel (nền `#FFF9C4` vàng nhạt):**
    - Enable toggle
    - Interval inputs: Days (number), Hours (number), Minutes (number)
    - HOẶC DateTime Property (PropertyPicker) — khi calculationMode = DATETIME_PROPERTY
    - Business Calendar (RuleReference picker)
    - Use Business Days (toggle)
    - Actions list (expandable):
      - Mỗi action: Type (dropdown), Notification Template, Recipient Type, Escalate To, Change Priority
      - "+ Add Action" button
  - **Deadline Panel (nền `#FFE0B2` cam nhạt):**
    - Tương tự Goal Panel
    - Thêm: Repeat toggle, Repeat Interval, Max Repeat Count
  - **Passed Deadline Panel (nền `#FFCDD2` đỏ nhạt):**
    - Tương tự Goal Panel

**Tab 2: Urgency**
- `initialUrgency` (Slider 0-100 + number input)
- `goalUrgencyIncrement` (Number input)
- `deadlineUrgencyIncrement` (Number input)
- `passedDeadlineUrgencyIncrement` (Number input)
- **Visual urgency chart:** Bar chart hiển thị urgency tại mỗi mốc

**Tab 3: Calendar**
- Business Calendar picker (RuleReference)
- Preview: hiển thị working hours, holidays
- Override calendar per milestone (Goal/Deadline/Passed Deadline)

**Tab 4: History** — Shared component
**Tab 5: Usage** — Shared component

#### O14-C: Validation Rules

1. Ít nhất 1 milestone phải enabled (Goal, Deadline, hoặc Passed Deadline)
2. Thứ tự thời gian: Goal < Deadline < Passed Deadline
3. INTERVAL mode: interval phải > 0
4. DATETIME_PROPERTY mode: dateTimeProperty phải tồn tại
5. Repeat interval phải > 0 nếu repeatEnabled = true
6. repeatMaxCount phải ≥ 1
7. Actions: actionType bắt buộc
8. Notification template references phải tồn tại
9. Urgency values phải trong khoảng 0-100
10. Business Calendar reference phải tồn tại

---

## Design

# Rule-Obj-SLA — SLA Definition

> Extracted from design.md §7. Module: `pega-sla`

## Rule Type
- `rule_type`: `Rule-Obj-SLA`
- `applies_to`: `Work-*` classes

## Java Records (from conventions)

```java
public record SlaDefinition(
    UUID id, String slaName, SlaTarget target, String targetId,
    SlaInterval goal, SlaInterval deadline, SlaInterval passedDeadline,
    int limitPassedDeadlineEvents,
    AssignmentReady assignmentReady,
    UrgencyConfig urgency,
    List<EscalationAction> onGoalExceeded,
    List<EscalationAction> onDeadlineExceeded,
    List<EscalationAction> onPassedDeadline,
    int version, String status
) {}

public enum SlaTarget { CASE, STAGE, ASSIGNMENT }
public record SlaInterval(int value, IntervalUnit unit) {}
public enum IntervalUnit { MINUTES, HOURS, DAYS, BUSINESS_DAYS }

public record UrgencyConfig(int initialUrgency, int goalUrgencyIncrement,
    int deadlineUrgencyIncrement, int maxUrgency) {}

public sealed interface EscalationAction permits
    NotifyAction, ReassignAction, ChangeUrgencyAction, RunActivityAction {
    record NotifyAction(String templateId, String recipientExpression) implements EscalationAction {}
    record ReassignAction(String targetOperatorExpression, String targetWorkQueue) implements EscalationAction {}
    record ChangeUrgencyAction(int newUrgency) implements EscalationAction {}
    record RunActivityAction(String activityName, Map<String, String> parameters) implements EscalationAction {}
}

public sealed interface AssignmentReady permits Immediately, PropertyBased, IntervalBased {
    record Immediately() implements AssignmentReady {}
    record PropertyBased(String dateTimePropertyPath) implements AssignmentReady {}
    record IntervalBased(SlaInterval delayInterval) implements AssignmentReady {}
}
```

## SLA Instance (Runtime)

```java
public record SlaInstance(UUID id, UUID slaDefinitionId, String caseInstanceId,
    String assignmentId, Instant startedAt, Instant goalAt, Instant deadlineAt,
    Instant passedDeadlineAt, SlaStatus status) {}
public enum SlaStatus { ACTIVE, GOAL_EXCEEDED, DEADLINE_EXCEEDED, PASSED, COMPLETED }
```

## Database Schema

```sql
CREATE TABLE sla_instances (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    assignment_id UUID NOT NULL REFERENCES assignments(id),
    sla_rule_name VARCHAR(255) NOT NULL,
    goal_at TIMESTAMPTZ, deadline_at TIMESTAMPTZ,
    status VARCHAR(20) DEFAULT 'ACTIVE',
    paused_at TIMESTAMPTZ, elapsed_ms BIGINT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/v1/sla/dashboard` | SLA compliance dashboard |

## Service Interface

```java
public interface SLAService {
    SLAInstance attachSLA(UUID assignmentId, String slaRuleName);
    void pauseSLA(UUID assignmentId);
    void resumeSLA(UUID assignmentId);
    void checkAndEscalate();  // scheduled job
}
```

## Designer Screen
- Goal/Deadline/Passed Deadline config (value + unit)
- Urgency slider: initial, goal increment, deadline increment, max
- Escalation actions per milestone (drag-drop)
- Business Calendar picker
- Preview timeline visualization

## Related Properties
- Property 18: SLA Pause/Resume Elapsed Time


---

## Cross-Rule Interactions

### Outbound
| Target | Mechanism |
|--------|-----------|
| **Activity** | Escalation RunActivity action on goal/deadline exceeded |
| **Correspondence** | Escalation NotifyAction — send email/SMS |
| **Service Calendar** | Business hours calculation for BUSINESS_DAYS interval |

### Inbound
| Caller | When |
|--------|------|
| **Flow** (AssignmentShape slaRef) | SLA attached to assignment |
| **CaseType** | Case-level or Stage-level SLA |

### Escalation Chain
```
Goal exceeded → urgency += goalIncrement, run onGoalExceeded actions
Deadline exceeded → urgency += deadlineIncrement, run onDeadlineExceeded actions
Passed deadline → repeats every interval, run onPassedDeadline actions (max N times)
```

### Pause/Resume
- Case status Pending-* → SLA paused (elapsed_ms frozen)
- Case resumes → SLA resumed (elapsed_ms continues from frozen point)

### Error Handling
- SLA rule not found → assignment continues without SLA (graceful degradation)
- Escalation Activity fails → error logged, SLA continues tracking
- Service Calendar not configured → fallback to 24/7

### E2E Coverage
- `features/cross-rule/flow-orchestration.feature`
- `features/cross-rule/case-lifecycle-full.feature`
- `features/cross-rule/integration-chain.feature`

### E2E Test Coverage
- Per-spec tests: `features/cross-rule-per-spec/rule-obj-sla-cross-rule.feature`
