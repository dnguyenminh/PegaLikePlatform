# Notification Service Conventions

Các quy tắc bắt buộc áp dụng khi làm việc với module `pega-notification`, dựa trên mô hình Correspondence/Notification của Pega Infinity '25. Kiro phải tuân thủ tuyệt đối khi sinh code.

## 1. Core Concepts

Notification Service quản lý việc gửi thông báo đến người dùng qua nhiều kênh. Được trigger bởi:
- Flow Engine (NotificationShape)
- SLA Engine (EscalationAction.NotifyAction)
- Case Engine (domain events)
- Manual trigger từ UI

## 2. Notification Template

```java
record NotificationTemplate(
    UUID id,
    String templateName,
    NotificationChannel channel,    // EMAIL, SMS, IN_APP, PUSH
    String subject,                 // nullable (không cần cho SMS/PUSH)
    String bodyTemplate,            // Mustache/FreeMarker template
    String recipientExpression,     // property path hoặc expression
    Map<String, String> variableBindings,  // template var → property path
    int version,
    String status                   // DRAFT, ACTIVE, DEPRECATED
) {}

enum NotificationChannel { EMAIL, SMS, IN_APP, PUSH }
```

## 3. Variable Resolution

Template variables được resolve từ case data:
- `{{.Customer.Name}}` → property path từ case_data
- `{{@system.currentDateTime}}` → system value
- `{{.CaseId}}` → case instance ID
- `{{.AssignedTo.FullName}}` → operator profile lookup

## 4. Notification Instance (Runtime)

```java
record NotificationInstance(
    UUID id,
    UUID templateId,
    String caseInstanceId,      // nullable
    String recipientId,         // operator ID hoặc external address
    String recipientAddress,    // email/phone resolved
    NotificationChannel channel,
    String resolvedSubject,
    String resolvedBody,
    DeliveryStatus status,      // PENDING, SENT, DELIVERED, FAILED, READ
    Instant createdAt,
    Instant sentAt,             // nullable
    String errorMessage         // nullable
) {}

enum DeliveryStatus { PENDING, SENT, DELIVERED, FAILED, READ }
```

## 5. In-App Notifications

Cho kênh `IN_APP`, notifications hiển thị trong UI:
- Bell icon trên header với badge count (unread).
- Dropdown panel hiển thị danh sách notifications (mới nhất trước).
- Click vào notification → navigate đến case tương ứng.
- Mark as read (đơn lẻ hoặc tất cả).

## 6. Data Persistence

| Entity | Storage | Mô tả |
|--------|---------|-------|
| `NotificationTemplate` | Table + JSONB | Metadata + `variableBindings` as JSONB |
| `NotificationInstance` | Table | Tất cả columns (cần query thường xuyên cho IN_APP) |

## 7. Events phát ra

| Event | Khi nào |
|-------|---------|
| `notification.created` | Notification mới được tạo |
| `notification.sent` | Gửi thành công |
| `notification.failed` | Gửi thất bại |
| `notification.read` | User đọc notification (IN_APP) |

## 8. Notification Admin UI

- **Template List:** Danh sách templates, filter theo channel/status.
- **Template Editor:** WYSIWYG editor cho body, variable picker từ Data Model.
- **Preview:** Render template với sample data.
- **Delivery Log:** Xem lịch sử gửi, status, error messages.
- **Correspondence Editor:** HTML template editor với fragment management.
- **Email Account Manager:** CRUD email accounts, test connection.

## 9. Correspondence Rule (HTML Email Templates)

Correspondence là rule type chuyên biệt cho email/document generation, phức tạp hơn NotificationTemplate. Tương đương Pega Correspondence rule.

### 9.1. Entity `CorrespondenceDefinition`

```java
record CorrespondenceDefinition(
    UUID id,
    String correspondenceName,
    String subject,                     // subject template với {{variables}}
    String htmlBodyTemplate,            // full HTML template
    List<CorrespondenceFragment> fragments, // reusable HTML fragments (header, footer, signature)
    String fromEmailAccountId,          // FK → EmailAccountDefinition
    String toExpression,                // property path → recipient(s)
    String ccExpression,                // nullable
    String bccExpression,               // nullable
    List<AttachmentConfig> attachments, // nullable — auto-attach documents
    Map<String, String> variableBindings,
    String rulesetName,
    int rulesetVersion,
    String status                       // DRAFT, ACTIVE, DEPRECATED
) {}

record CorrespondenceFragment(
    String fragmentId,
    String fragmentName,                // VD: "CompanyHeader", "LegalFooter", "Signature"
    String htmlContent                  // HTML snippet
) {}

record AttachmentConfig(
    String sourceType,                  // PROPERTY, GENERATED_PDF, STATIC_FILE
    String sourceExpression,            // property path hoặc correspondence ID (cho PDF)
    String fileName                     // tên file đính kèm
) {}
```

### 9.2. Quy tắc
- Correspondence dùng cho email phức tạp (HTML rich, nhiều fragments, attachments).
- NotificationTemplate dùng cho thông báo đơn giản (SMS, IN_APP, PUSH, email ngắn).
- `SendEmailShape` trong Flow tham chiếu `CorrespondenceDefinition`.
- `SendNotificationShape` trong Flow tham chiếu `NotificationTemplate`.
- Fragments cho phép reuse header/footer/signature across nhiều correspondence rules.

## 10. Email Account Configuration

```java
record EmailAccountDefinition(
    UUID id,
    String accountName,             // VD: "NoReply", "Support", "HR"
    String emailAddress,            // VD: "noreply@company.com"
    SmtpConfig smtpConfig,          // outbound
    ImapConfig imapConfig,          // nullable — inbound (cho Listener)
    boolean defaultAccount,         // true = dùng mặc định khi không chỉ định
    String status                   // ACTIVE, INACTIVE
) {}

record SmtpConfig(
    String host,
    int port,
    String username,
    String passwordRef,             // reference đến secret store
    boolean useTls,
    boolean useSsl
) {}

record ImapConfig(
    String host,
    int port,
    String username,
    String passwordRef,
    boolean useTls,
    String defaultFolder            // VD: "INBOX"
) {}
```

### 10.1. Data Persistence bổ sung

| Entity | Storage | Mô tả |
|--------|---------|-------|
| `CorrespondenceDefinition` | Table + JSONB | Metadata + `fragments`, `attachments`, `variableBindings` as JSONB |
| `EmailAccountDefinition` | Table + JSONB | Metadata + `smtpConfig`, `imapConfig` as JSONB. Passwords = references only |
