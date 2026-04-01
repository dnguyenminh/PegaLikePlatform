# Rule-Obj-Assignment — Assignment Lifecycle & Routing

## Requirements

### Yêu Cầu A17: Nhóm 16 — Routing & Work Organization (2 Rule Types)

**User Story:** Là một Business Analyst, tôi muốn định nghĩa hàng đợi công việc và kỹ năng operator bằng metadata, để cấu hình phân công công việc tự động.

> **Tham khảo Pega — Constraints Instance List & Designer:**
![Constraints Designer — Hiển thị constraint conditions và actions](../../../screenshots/94-constraints-designer-detail.png)

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-Workbasket` — Hàng đợi công việc với organization, division, unit, workGroup, rolesAllowed list, và contacts.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-Skill` — Kỹ năng Operator với name, description, và ratingScale (min, max).

---

### Yêu Cầu A28: Nhóm 28 — Case Management Entities (7 Rule Types)

**User Story:** Là một Business Analyst, tôi muốn định nghĩa các thực thể hỗ trợ Case Management bằng metadata, để quản lý ticket, attachment, folder, và routing nâng cao.

> **Tham khảo Pega — Case Management Entities:**
![Case Type Workflow Designer — Giao diện thiết kế vòng đời Case với Stages, Processes, Steps](../../../screenshots/03-case-type-workflow-designer.png)
![Ticket Instance List — Danh sách các Ticket rules](../../../screenshots/259-ticket-instance-list.png)
![Work Parties Instance List — Danh sách các Work Parties rules](../../../screenshots/260-work-parties-instance-list.png)
![Skill Instance List — Danh sách các Skill rules](../../../screenshots/257-skill-instance-list.png)

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-Ticket` — Ticket dùng để nhảy đến điểm bất kỳ trong Flow khi nhận sự kiện.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-AttachResource` — Định nghĩa loại tài liệu đính kèm với attachmentCategory và required flag.
3. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-Folder` — Folder nhóm các Case liên quan của cùng một đối tượng.
4. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-Cover` — Parent Case chứa danh sách childCaseTypes.
5. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-WorkLink` — Liên kết giữa các Case với linkType (RelatedTo, DependsOn, DuplicateOf).
6. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-ActivityType` — Phân loại Activity (Utility, Connector, Router).
7. THE BPM_Platform SHALL hỗ trợ `Rule-Router-ToSkilledGroup` — Routing nâng cao dựa trên kỹ năng Operator với requiredSkills, minimumRating, và fallbackWorkbasket.

---

### Yêu Cầu D5: Bước 5 — Cấu Hình Steps và Assignments

**User Story:** Là một Business Analyst, tôi muốn cấu hình chi tiết cho mỗi Step trong Process, để xác định ai làm gì và hiển thị form nào.

> **Tham khảo Pega — Flow Action Instance List & Designer:**
![Flow Action Designer — Phần trên hiển thị: Rule name, Applies To, Section reference, pre-processing configuration](../../../screenshots/77-flow-action-designer-top.png)
![Flow Action Designer — Phần dưới hiển thị cấu hình Action Buttons và post-processing](../../../screenshots/78-flow-action-designer-bottom.png)

#### Tiêu Chí Chấp Nhận

1. WHEN cấu hình Assignment Shape, THE Flow_Designer SHALL yêu cầu: FlowAction (tham chiếu đến Rule-Obj-FlowAction), Router (Worklist hoặc Workbasket), và SLA (tùy chọn).
2. THE BPM_Platform SHALL hỗ trợ 4 loại Router: ToWorklist (gán cho cá nhân), ToWorkbasket (gán cho nhóm), ToSkilledGroup (gán theo kỹ năng), và RoundRobin (phân đều).
3. WHEN cấu hình FlowAction, THE BPM_Platform SHALL yêu cầu: Section hiển thị (UI form), pre-processing Data Transform, post-processing Data Transform/Activity, và Action Buttons.
4. THE BPM_Platform SHALL hỗ trợ cấu hình Step types: Collect Information (form nhập liệu), Approval (form phê duyệt với Approve/Reject), Send Notification (gửi email/SMS), Automation (chạy Activity tự động), Create Child Case (tạo Case con).

---

## Design

# Rule-Obj-Assignment — Assignment Lifecycle & Routing

> Extracted from design.md §2, conventions. Module: `pega-case`

## Rule Type
- Part of Case Management (no separate rule_type — managed by Flow Engine)

## Assignment Entity

```java
@Entity @Table(name = "assignments")
public class Assignment {
    @Id private UUID id;
    @Column(name = "case_id") private String caseId;
    @Column(name = "flow_name") private String flowName;
    @Column(name = "shape_id") private String shapeId;
    @Column(name = "assigned_to") private String assignedTo;
    @Column(name = "work_queue") private String workQueue;
    @Enumerated(EnumType.STRING) private AssignmentStatus status;
    @Column(name = "flow_action") private String flowAction;
    @Column(name = "created_at") private Instant createdAt;
    @Column(name = "completed_at") private Instant completedAt;
}
public enum AssignmentStatus { OPEN, IN_PROGRESS, COMPLETED, CANCELLED, DELEGATED }
```

## Routing Strategies

```java
public sealed interface RoutingStrategy permits
    DirectRouting, QueueRouting, RoundRobinRouting, SkillBasedRouting, RuleBasedRouting {
    record DirectRouting(String operatorId) implements RoutingStrategy {}
    record QueueRouting(String workQueueName) implements RoutingStrategy {}
    record RoundRobinRouting(String workQueueName) implements RoutingStrategy {}
    record SkillBasedRouting(String workQueueName, Map<String, String> requiredSkills) implements RoutingStrategy {}
    record RuleBasedRouting(String routingRuleId) implements RoutingStrategy {}
}
```

## Assignment Actions
- Claim: operator takes from queue to personal worklist
- Release: return to queue
- Delegate: transfer to another operator
- Transfer: move to different queue
- Complete: finish → advance flow

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/v1/assignments/{id}/complete` | Complete assignment |
| GET | `/api/v1/worklist` | Current operator's worklist |
| GET | `/api/v1/workbaskets/{name}` | Workbasket items |

## Database Schema

```sql
CREATE TABLE assignments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    case_id VARCHAR(20) NOT NULL REFERENCES case_instances(case_id),
    flow_name VARCHAR(255) NOT NULL,
    shape_id VARCHAR(100) NOT NULL,
    assigned_to VARCHAR(100),
    work_queue VARCHAR(100),
    status VARCHAR(20) NOT NULL DEFAULT 'OPEN',
    flow_action VARCHAR(255),
    sla_rule VARCHAR(255),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    completed_at TIMESTAMPTZ
);
```


---

## Cross-Rule Interactions

### Outbound
| Target | Mechanism |
|--------|-----------|
| **FlowAction** | Action buttons for user interaction |
| **Section/Harness** | Form view for assignment work |
| **SLA** | Deadline tracking attached to assignment |
| **Router** | Work distribution (Worklist/Workbasket/SkillBased/RoundRobin) |

### Inbound
| Caller | When |
|--------|------|
| **Flow** (AssignmentShape) | Assignment created when flow reaches AssignmentShape |
| **Worklist/Workbasket** | Work queue for operator claim/release |

### Assignment Actions
- Claim: operator takes from queue to personal worklist
- Release: return to queue
- Delegate: transfer to another operator
- Complete: finish work, advance flow

### E2E Coverage
- `features/case/assignment-routing.feature`
- `features/case/assignment-actions.feature`

### E2E Test Coverage
- Per-spec tests: `features/cross-rule-per-spec/rule-obj-assignment-cross-rule.feature`
