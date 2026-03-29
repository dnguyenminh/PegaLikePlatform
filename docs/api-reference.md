# API Reference — BPM Platform
# Tài Liệu REST API

> **Base URL:** `http://localhost:8080`  
> **Auth:** Bearer JWT token (header: `Authorization: Bearer <token>`)  
> **Content-Type:** `application/json`  
> **Error format:** RFC 7807 Problem Details

---

## Authentication / Xác Thực

### POST /api/auth/login

Đăng nhập và nhận JWT token.

**Request:**
```json
{
  "username": "john.doe",
  "password": "secret"
}
```

**Response 200:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiJ9...",
  "operatorId": "OP-001",
  "defaultPortal": "OPERATOR",
  "redirectTo": "/portal"
}
```

| Field | Type | Description |
|-------|------|-------------|
| `token` | string | Access token (expires 15 min) |
| `refreshToken` | string | Refresh token (expires 8 hours) |
| `operatorId` | string | Logged-in operator ID |
| `defaultPortal` | `"STUDIO"` \| `"OPERATOR"` | User's portal |
| `redirectTo` | `"/studio"` \| `"/portal"` | Client should navigate here |

**Response 401:** Invalid credentials

---

### POST /api/auth/refresh

Làm mới access token.

**Request:**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiJ9..."
}
```

**Response 200:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiJ9..."
}
```

---

### POST /api/auth/logout

**Request:** (no body, uses Bearer token)  
**Response 204:** No content

---

## UI Manifest / Module Registry

### GET /api/ui/manifest

Lấy danh sách tất cả UI modules đã đăng ký.

**Auth:** Not required  
**Response 200:**
```json
{
  "modules": [
    {
      "moduleId": "flow-designer",
      "displayName": "Flow Designer",
      "icon": "🔀",
      "order": 10,
      "portalType": "STUDIO",
      "assetPath": "/ui/modules/flow-designer/",
      "entryPoint": "flow-designer-module.js",
      "navItems": [
        { "label": "Flow Designer", "path": "/studio/flow-designer", "icon": "🔀" }
      ],
      "routes": [
        { "path": "/studio/flow-designer/*", "component": "FlowDesignerApp" }
      ]
    },
    {
      "moduleId": "case",
      "displayName": "Case Management",
      "icon": "💼",
      "order": 1,
      "portalType": "OPERATOR",
      "assetPath": "/ui/modules/case/",
      "entryPoint": "case-module.js",
      "navItems": [...],
      "routes": [...]
    }
  ],
  "allNavItems": [...]
}
```

---

## Case Management / Quản Lý Case

### POST /api/cases

Tạo Case mới.

**Auth:** Required (`PORTAL_OPERATOR` or `PORTAL_STUDIO`)

**Request:**
```json
{
  "caseTypeId": "LOAN-APPLICATION",
  "content": {
    "applicantName": "Nguyen Van A",
    "loanAmount": 50000000,
    "loanTerm": 24
  },
  "assignTo": "OP-001"
}
```

**Response 201:**
```json
{
  "caseId": "LOAN-APPLICATION-0001",
  "caseTypeId": "LOAN-APPLICATION",
  "status": "New",
  "content": { ... },
  "createdAt": "2026-03-21T10:00:00Z",
  "createdBy": "OP-001"
}
```

---

### GET /api/cases/{caseId}

Lấy thông tin Case.

**Response 200:**
```json
{
  "caseId": "LOAN-APPLICATION-0001",
  "caseTypeId": "LOAN-APPLICATION",
  "status": "Open",
  "currentStage": "Review",
  "currentStep": "Credit Check",
  "content": { ... },
  "assignments": [...],
  "createdAt": "2026-03-21T10:00:00Z",
  "updatedAt": "2026-03-21T11:30:00Z"
}
```

**Response 404:** Case not found

---

### PUT /api/cases/{caseId}/advance

Chuyển Case sang bước tiếp theo.

**Request:**
```json
{
  "action": "APPROVE",
  "content": {
    "reviewNote": "Documents verified",
    "approvedAmount": 45000000
  }
}
```

**Response 200:** Updated case object

---

### GET /api/cases/{caseId}/history

Lấy lịch sử thay đổi của Case (immutable audit trail).

**Response 200:**
```json
[
  {
    "historyId": "H-001",
    "caseId": "LOAN-APPLICATION-0001",
    "fromStatus": "New",
    "toStatus": "Open",
    "action": "START",
    "performedBy": "OP-001",
    "timestamp": "2026-03-21T10:00:00Z",
    "note": "Case created"
  }
]
```

---

### GET /api/worklist/{operatorId}

Lấy danh sách công việc của một operator.

**Query params:**
- `status` — filter by status (`New`, `Open`, `Pending`)
- `priority` — filter by priority (`HIGH`, `MEDIUM`, `LOW`)
- `page` — page number (default: 0)
- `size` — page size (default: 20)

**Response 200:**
```json
{
  "content": [
    {
      "assignmentId": "A-001",
      "caseId": "LOAN-APPLICATION-0001",
      "title": "Review loan application",
      "priority": "HIGH",
      "slaDeadline": "2026-03-21T18:00:00Z",
      "status": "Open"
    }
  ],
  "totalElements": 42,
  "totalPages": 3,
  "page": 0,
  "size": 20
}
```

---

## Workflow Engine / Điều Phối Quy Trình

### POST /api/flows

Tạo Flow Definition mới.

**Request:**
```json
{
  "flowName": "Loan Approval Flow",
  "caseTypeId": "LOAN-APPLICATION",
  "shapes": [
    { "shapeId": "S1", "type": "Start", "x": 100, "y": 100 },
    { "shapeId": "S2", "type": "Assignment", "label": "Review", "x": 300, "y": 100 },
    { "shapeId": "S3", "type": "Decision", "label": "Approved?", "x": 500, "y": 100 },
    { "shapeId": "S4", "type": "End", "x": 700, "y": 100 }
  ],
  "connectors": [
    { "from": "S1", "to": "S2" },
    { "from": "S2", "to": "S3" },
    { "from": "S3", "to": "S4", "condition": "approved == true" }
  ]
}
```

**Response 201:** Flow definition with `flowId`

---

### POST /api/flows/{flowId}/execute

Khởi chạy một Flow instance.

**Request:**
```json
{
  "caseId": "LOAN-APPLICATION-0001",
  "initialData": { "applicantId": "CUST-001" }
}
```

**Response 201:**
```json
{
  "instanceId": "FI-001",
  "flowId": "FLOW-001",
  "status": "Running",
  "currentShape": "S2",
  "startedAt": "2026-03-21T10:00:00Z"
}
```

---

### PUT /api/flow-instances/{instanceId}/advance

Chuyển Flow instance sang shape tiếp theo.

**Request:**
```json
{
  "action": "COMPLETE",
  "data": { "approved": true }
}
```

---

## Business Rules Engine / Đánh Giá Quy Tắc

### POST /api/rules/decision-tables/{tableId}/evaluate

Đánh giá Decision Table.

**Request:**
```json
{
  "inputs": {
    "age": 25,
    "income": 8000000,
    "creditScore": 750
  },
  "strategy": "FIRST_HIT"
}
```

**Response 200:**
```json
{
  "tableId": "DT-LOAN-ELIGIBILITY",
  "strategy": "FIRST_HIT",
  "matchedRows": [
    {
      "rowIndex": 2,
      "outputs": {
        "decision": "APPROVE",
        "interestRate": 8.5,
        "maxAmount": 100000000
      }
    }
  ],
  "evaluatedAt": "2026-03-21T10:00:00Z"
}
```

---

### POST /api/rules/data-transforms/{transformId}/execute

Thực thi Data Transform.

**Request:**
```json
{
  "sourceData": {
    "firstName": "Nguyen",
    "lastName": "Van A",
    "birthDate": "1990-01-15"
  }
}
```

**Response 200:**
```json
{
  "transformId": "DT-NORMALIZE-CUSTOMER",
  "result": {
    "fullName": "Nguyen Van A",
    "age": 36,
    "isAdult": true
  }
}
```

---

## Security / Bảo Mật

### GET /api/security/operators

Lấy danh sách operators. **Requires:** `PORTAL_STUDIO`

**Query params:** `page`, `size`, `search`

**Response 200:**
```json
{
  "content": [
    {
      "operatorId": "OP-001",
      "username": "john.doe",
      "fullName": "John Doe",
      "email": "john@example.com",
      "accessGroup": "LOAN_OFFICERS",
      "defaultPortal": "OPERATOR",
      "enabled": true
    }
  ],
  "totalElements": 150
}
```

---

### POST /api/security/operators

Tạo Operator mới. **Requires:** `PORTAL_STUDIO`

**Request:**
```json
{
  "username": "jane.smith",
  "password": "SecurePass123!",
  "fullName": "Jane Smith",
  "email": "jane@example.com",
  "accessGroupId": "AG-LOAN-OFFICERS"
}
```

---

### GET /api/security/access-groups

Lấy danh sách Access Groups.

**Response 200:**
```json
[
  {
    "groupId": "AG-LOAN-OFFICERS",
    "groupName": "Loan Officers",
    "defaultPortal": "OPERATOR",
    "roles": ["ROLE_CASE_WORKER", "ROLE_VIEWER"]
  },
  {
    "groupId": "AG-ARCHITECTS",
    "groupName": "System Architects",
    "defaultPortal": "STUDIO",
    "roles": ["ROLE_ARCHITECT", "ROLE_ADMIN"]
  }
]
```

---

## SLA Engine

### GET /api/sla/instances

Lấy danh sách SLA instances đang active.

**Query params:**
- `status` — `ON_TRACK`, `WARNING`, `BREACHED`
- `caseId` — filter by case

**Response 200:**
```json
[
  {
    "slaInstanceId": "SLA-001",
    "caseId": "LOAN-APPLICATION-0001",
    "slaDefinitionId": "SLA-LOAN-REVIEW",
    "goalDeadline": "2026-03-21T14:00:00Z",
    "hardDeadline": "2026-03-21T18:00:00Z",
    "status": "WARNING",
    "remainingMinutes": 45
  }
]
```

---

## Reporting / Báo Cáo

### POST /api/reports/{reportId}/execute

Chạy một Report Definition.

**Request:**
```json
{
  "parameters": {
    "startDate": "2026-03-01",
    "endDate": "2026-03-21",
    "caseType": "LOAN-APPLICATION"
  },
  "format": "JSON"
}
```

**Response 200:**
```json
{
  "reportId": "RPT-MONTHLY-LOANS",
  "executedAt": "2026-03-21T10:00:00Z",
  "rowCount": 342,
  "data": [...]
}
```

---

### GET /api/reports/{reportId}/export/pdf

Export báo cáo dạng PDF.

**Response 200:** `Content-Type: application/pdf`

---

## Integration Engine

### POST /api/integrations/connectors/{connectorId}/execute

Thực thi một Connector.

**Request:**
```json
{
  "operation": "GET_CUSTOMER",
  "inputs": {
    "customerId": "CUST-001"
  }
}
```

**Response 200:**
```json
{
  "connectorId": "CONN-CRM",
  "operation": "GET_CUSTOMER",
  "status": "SUCCESS",
  "outputs": {
    "customerId": "CUST-001",
    "creditScore": 750,
    "riskLevel": "LOW"
  },
  "executionTimeMs": 234
}
```

---

## Notifications

### GET /api/notifications/in-app

Lấy in-app notifications của user hiện tại.

**Query params:** `unreadOnly=true`, `page`, `size`

**Response 200:**
```json
{
  "content": [
    {
      "notificationId": "N-001",
      "title": "New Assignment",
      "message": "Case LOAN-0042 has been assigned to you",
      "type": "ASSIGNMENT",
      "read": false,
      "createdAt": "2026-03-21T09:30:00Z"
    }
  ],
  "unreadCount": 5
}
```

---

### PUT /api/notifications/in-app/{notificationId}/read

Đánh dấu notification đã đọc.

**Response 204:** No content

---

## Agentic AI

### POST /api/agentic/agents/{agentId}/execute

Kích hoạt AI Agent.

**Request:**
```json
{
  "caseId": "LOAN-APPLICATION-0001",
  "task": "Analyze credit risk and recommend decision",
  "context": {
    "applicantData": { ... }
  }
}
```

**Response 202:** Accepted (async execution)
```json
{
  "executionId": "EXEC-001",
  "agentId": "AGENT-CREDIT-RISK",
  "status": "RUNNING",
  "startedAt": "2026-03-21T10:00:00Z"
}
```

---

### GET /api/agentic/executions/{executionId}

Lấy kết quả thực thi Agent.

**Response 200:**
```json
{
  "executionId": "EXEC-001",
  "status": "COMPLETED",
  "result": {
    "recommendation": "APPROVE",
    "confidence": 0.87,
    "reasoning": "Credit score 750, stable income, low debt ratio",
    "suggestedRate": 8.5
  },
  "traceSteps": [...],
  "completedAt": "2026-03-21T10:00:45Z"
}
```

---

## Error Responses / Lỗi

Tất cả lỗi theo RFC 7807 Problem Details:

```json
{
  "type": "https://bpm.fecredit.com.vn/errors/not-found",
  "title": "Case Not Found",
  "status": 404,
  "detail": "Case with ID 'LOAN-9999' does not exist",
  "instance": "/api/cases/LOAN-9999",
  "timestamp": "2026-03-21T10:00:00Z"
}
```

| HTTP Status | Meaning |
|-------------|---------|
| 200 | OK |
| 201 | Created |
| 202 | Accepted (async) |
| 204 | No Content |
| 400 | Bad Request — validation error |
| 401 | Unauthorized — missing/invalid token |
| 403 | Forbidden — wrong portal or insufficient role |
| 404 | Not Found |
| 409 | Conflict — duplicate or state violation |
| 500 | Internal Server Error |

---

## Health & Monitoring

### GET /actuator/health

```json
{
  "status": "UP",
  "components": {
    "db": { "status": "UP" },
    "diskSpace": { "status": "UP" }
  }
}
```

### GET /actuator/metrics/{metricName}

Ví dụ: `GET /actuator/metrics/jvm.memory.used`

```json
{
  "name": "jvm.memory.used",
  "measurements": [{ "statistic": "VALUE", "value": 256000000 }]
}
```
