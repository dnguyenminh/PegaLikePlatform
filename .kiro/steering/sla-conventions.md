# SLA Engine Conventions

Các quy tắc bắt buộc áp dụng khi làm việc với module `pega-sla`, dựa trên mô hình Service Level Agreement của Pega Infinity '25. Kiro phải tuân thủ tuyệt đối khi sinh code.

## 1. Core Concepts

SLA trong Pega quản lý thời hạn xử lý case/assignment qua 3 mốc thời gian:
- **Goal**: Thời hạn mong muốn (khuyến khích hoàn thành trước).
- **Deadline**: Thời hạn bắt buộc (phải hoàn thành trước).
- **Passed Deadline**: Quá hạn — trigger escalation actions.

## 2. SLA Definition Schema

```java
record SlaDefinition(
    UUID id,
    String slaName,
    SlaTarget target,           // CASE, STAGE, ASSIGNMENT
    String targetId,            // FK → CaseTypeDefinition, Stage name, hoặc FlowDefinition
    SlaInterval goal,           // nullable
    SlaInterval deadline,       // nullable
    SlaInterval passedDeadline, // nullable
    int limitPassedDeadlineEvents, // số lần lặp passed deadline (0 = unlimited, VD: 6)
    AssignmentReady assignmentReady, // khi nào assignment sẵn sàng xử lý
    UrgencyConfig urgency,
    List<EscalationAction> onGoalExceeded,
    List<EscalationAction> onDeadlineExceeded,
    List<EscalationAction> onPassedDeadline,
    int version,
    String status               // DRAFT, ACTIVE, DEPRECATED
) {}

enum SlaTarget { CASE, STAGE, ASSIGNMENT }

record SlaInterval(
    int value,
    IntervalUnit unit           // MINUTES, HOURS, DAYS, BUSINESS_DAYS
) {}

enum IntervalUnit { MINUTES, HOURS, DAYS, BUSINESS_DAYS }

sealed interface AssignmentReady permits Immediately, PropertyBased, IntervalBased {
    record Immediately() implements AssignmentReady {}
    record PropertyBased(String dateTimePropertyPath) implements AssignmentReady {}
    record IntervalBased(SlaInterval delayInterval) implements AssignmentReady {}
}
```

### 2.1. Repeating Passed Deadline
Pega cho phép Passed Deadline interval **lặp lại nhiều lần** sau khi deadline đã qua:
- `limitPassedDeadlineEvents = 0` → lặp vô hạn cho đến khi assignment/case hoàn thành.
- `limitPassedDeadlineEvents = N` → lặp tối đa N lần.
- Mỗi lần lặp → tăng urgency thêm `deadlineUrgencyIncrement` và chạy `onPassedDeadline` actions.
- Dùng cho escalation nhiều cấp: lần 1 → notify manager, lần 2 → notify director, lần 3 → notify VP.

### 2.2. Assignment Ready
Xác định thời điểm assignment sẵn sàng để operator bắt đầu xử lý:
- `Immediately` — assignment xuất hiện trên worklist/workbasket ngay khi tạo (mặc định).
- `PropertyBased` — dùng giá trị DateTime property để xác định thời điểm bắt đầu.
- `IntervalBased` — delay một khoảng thời gian sau khi assignment được tạo.
```

## 3. Urgency Calculation

```java
record UrgencyConfig(
    int initialUrgency,         // VD: 10
    int goalUrgencyIncrement,   // VD: +10 khi goal exceeded
    int deadlineUrgencyIncrement, // VD: +20 khi deadline exceeded
    int maxUrgency              // VD: 100
) {}
```

Urgency tăng dần theo thời gian:
- Khi tạo: `initialUrgency`
- Khi vượt Goal: `+= goalUrgencyIncrement`
- Khi vượt Deadline: `+= deadlineUrgencyIncrement`
- Không vượt quá `maxUrgency`

Urgency được ghi vào `CaseInstance.urgency` (exposed column) để sort worklist.

## 4. Escalation Actions

```java
sealed interface EscalationAction permits
    NotifyAction, ReassignAction, ChangeUrgencyAction, RunActivityAction {

    record NotifyAction(
        String templateId,          // FK → NotificationTemplate
        String recipientExpression  // VD: ".AssignedTo", ".Manager"
    ) implements EscalationAction {}

    record ReassignAction(
        String targetOperatorExpression,    // VD: ".AssignedTo.Manager"
        String targetWorkQueue              // nullable — chuyển sang queue khác
    ) implements EscalationAction {}

    record ChangeUrgencyAction(
        int newUrgency
    ) implements EscalationAction {}

    record RunActivityAction(
        String activityName,
        Map<String, String> parameters
    ) implements EscalationAction {}
}
```

## 5. SLA Instance (Runtime)

```java
record SlaInstance(
    UUID id,
    UUID slaDefinitionId,
    String caseInstanceId,
    String assignmentId,        // nullable (nếu SLA gắn case/stage)
    Instant startedAt,
    Instant goalAt,             // nullable
    Instant deadlineAt,         // nullable
    Instant passedDeadlineAt,   // nullable
    SlaStatus status            // ACTIVE, GOAL_EXCEEDED, DEADLINE_EXCEEDED, PASSED, COMPLETED
) {}

enum SlaStatus { ACTIVE, GOAL_EXCEEDED, DEADLINE_EXCEEDED, PASSED, COMPLETED }
```

## 6. Business Calendar

```java
record BusinessCalendar(
    UUID id,
    String calendarName,
    List<DayOfWeek> workingDays,        // VD: [MON, TUE, WED, THU, FRI]
    LocalTime workStartTime,            // VD: 08:00
    LocalTime workEndTime,              // VD: 17:00
    List<LocalDate> holidays            // danh sách ngày nghỉ
) {}
```

Khi `IntervalUnit = BUSINESS_DAYS`, SLA engine phải tính theo Business Calendar (bỏ qua weekends và holidays).

## 7. SLA Scheduler

- Dùng **scheduled job** (Spring `@Scheduled` hoặc Quartz) chạy mỗi phút để kiểm tra SLA instances.
- Khi phát hiện vượt mốc → thực thi `EscalationAction` tương ứng và publish event.

## 8. Data Persistence

| Entity | Storage | Mô tả |
|--------|---------|-------|
| `SlaDefinition` | Table + JSONB | Metadata + `goal`, `deadline`, `escalation_actions` as JSONB |
| `SlaInstance` | Table | Tất cả columns (cần query thường xuyên) |
| `BusinessCalendar` | Table + JSONB | Metadata + `holidays` as JSONB |

## 9. Events phát ra

| Event | Khi nào |
|-------|---------|
| `sla.started` | SLA instance bắt đầu tính |
| `sla.goal.exceeded` | Vượt Goal |
| `sla.deadline.exceeded` | Vượt Deadline |
| `sla.passed.deadline` | Quá Passed Deadline |
| `sla.completed` | Case/Assignment hoàn thành, SLA dừng |

## 10. SLA Designer UI

- Form cấu hình: Goal, Deadline, Passed Deadline (value + unit).
- Urgency slider: Initial, Goal increment, Deadline increment, Max.
- Escalation actions: Danh sách actions cho mỗi mốc (drag-drop).
- Business Calendar picker: Chọn calendar áp dụng.
- Preview timeline: Hiển thị trực quan timeline SLA với các mốc.
