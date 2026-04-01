# Rule-Obj-Correspondence — Notification & Email Templates

## Requirements

### Yêu Cầu A19: Nhóm 18 — Integration Messaging (3 Rule Types)

**User Story:** Là một Integration Developer, tôi muốn định nghĩa parsing CSV, Kafka messaging, và email template bằng metadata, để xử lý dữ liệu đa dạng từ nhiều nguồn.

> **Tham khảo Pega — Correspondence Instance List & Designer:**
![Correspondence Designer — Hiển thị channel (Email, SMS, Push), subject với property interpolation, và body HTML editor](../../../screenshots/82-correspondence-designer-detail.png)

> **Tham khảo Pega — Service Email Instance List & Designer:**
![Service Email Designer — Hiển thị email service configuration](../../../screenshots/100-service-email-designer-detail.png)

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Parse-Delimited` — Trích xuất file CSV với delimiter, escapeCharacter, và fields mapping (index → mapTo property).
2. THE BPM_Platform SHALL hỗ trợ `Rule-Connect-Kafka` — Kafka producer với topicName, cluster, keyProperty, messageDataTransform, và retryPolicy (maxRetries, backoffMs).
3. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-Corr` — Email/Thư tín Template với channel (Email, SMS, Push), subject (hỗ trợ property interpolation <<.property>>), và body (HTML với property interpolation).

---

### O15: Rule-Obj-Corr — Correspondence (Production-Ready)

**Rule Type:** `Rule-Obj-Corr`
**Nhóm:** Process
**Pega Equivalent:** `Rule-Obj-Corr` (Records > Process > Correspondence)
**React Component:** `<CorrespondenceDesigner />`
**Route:** `/studio/rule/Rule-Obj-Corr/{id}`

#### O15-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Obj-Corr",
  "description": "",
  "correspondenceType": "EMAIL",
  "channel": "EMAIL",
  "subject": "Case <<.pyID>> - <<.pyLabel>>: Action Required",
  "bodyTemplate": "<html><body><p>Dear <<.CustomerName>>,</p><p>Your case <<.pyID>> requires attention.</p><p>Status: <<.pyStatusWork>></p><<pega:fragment name='StandardFooter' />></body></html>",
  "bodyFormat": "HTML",
  "fromAddress": {
    "type": "PROPERTY",
    "value": ".pyFromAddress",
    "literal": null
  },
  "toAddresses": [
    {
      "id": "to-1",
      "type": "PROPERTY",
      "value": ".pyToAddress",
      "literal": null,
      "recipientType": "TO"
    }
  ],
  "ccAddresses": [],
  "bccAddresses": [],
  "replyToAddress": null,
  "attachments": [
    {
      "id": "att-1",
      "attachmentType": "CASE_ATTACHMENT",
      "category": "Correspondence",
      "fileName": null,
      "fileProperty": null,
      "generatePDF": false,
      "pdfSectionName": null
    }
  ],
  "fragments": [
    {
      "id": "frag-1",
      "name": "StandardFooter",
      "fragmentRef": "StandardEmailFooter",
      "fragmentClass": ""
    }
  ],
  "mergeFields": [
    {
      "placeholder": "<<.CustomerName>>",
      "property": ".CustomerName",
      "defaultValue": "Valued Customer",
      "format": null
    },
    {
      "placeholder": "<<.pyID>>",
      "property": ".pyID",
      "defaultValue": "",
      "format": null
    }
  ],
  "emailSettings": {
    "priority": "NORMAL",
    "requestReadReceipt": false,
    "requestDeliveryReceipt": false,
    "emailAccountRef": "DefaultEmailAccount"
  },
  "pxObjClass": "Rule-Obj-Corr"
}
```

**Bảng Properties Chi Tiết:**

| # | Property | Kiểu | Bắt Buộc | Mặc Định | Pega Field | Mô Tả |
|---|----------|------|----------|----------|------------|-------|
| 1 | `correspondenceType` | ENUM(`EMAIL`, `LETTER`, `SMS`, `PUSH_NOTIFICATION`) | Có | `EMAIL` | `pyCorrespondenceType` | Loại correspondence |
| 2 | `channel` | ENUM(`EMAIL`, `LETTER`, `SMS`, `PUSH`) | Có | `EMAIL` | `pyChannel` | Kênh gửi |
| 3 | `subject` | String | Có* | — | `pySubject` | Tiêu đề (chỉ EMAIL) |
| 4 | `bodyTemplate` | String (HTML/Text) | Có | — | `pyBody` | Nội dung template |
| 5 | `bodyFormat` | ENUM(`HTML`, `PLAIN_TEXT`) | Có | `HTML` | `pyBodyFormat` | Định dạng nội dung |
| 6 | `fromAddress.type` | ENUM(`PROPERTY`, `LITERAL`, `DATA_PAGE`) | Có | `PROPERTY` | — | Cách lấy địa chỉ gửi |
| 7 | `fromAddress.value` | String | Có | `.pyFromAddress` | `pyFromAddress` | Giá trị địa chỉ gửi |
| 8 | `toAddresses` | Array\<RecipientAddress\> | Có | — | `pyToAddresses` | Danh sách người nhận |
| 9 | `toAddresses[].recipientType` | ENUM(`TO`, `CC`, `BCC`) | Có | `TO` | — | Loại người nhận |
| 10 | `ccAddresses` | Array\<RecipientAddress\> | Không | `[]` | `pyCCAddresses` | Danh sách CC |
| 11 | `bccAddresses` | Array\<RecipientAddress\> | Không | `[]` | `pyBCCAddresses` | Danh sách BCC |
| 12 | `attachments` | Array\<Attachment\> | Không | `[]` | — | File đính kèm |
| 13 | `attachments[].attachmentType` | ENUM(`CASE_ATTACHMENT`, `GENERATED_PDF`, `STATIC_FILE`, `PROPERTY`) | Có | — | — | Loại đính kèm |
| 14 | `fragments` | Array\<Fragment\> | Không | `[]` | — | Các fragment tái sử dụng |
| 15 | `mergeFields` | Array\<MergeField\> | Không | `[]` | — | Trường merge vào template |
| 16 | `emailSettings.priority` | ENUM(`HIGH`, `NORMAL`, `LOW`) | Có | `NORMAL` | `pyPriority` | Độ ưu tiên email |
| 17 | `emailSettings.requestReadReceipt` | Boolean | Có | `false` | — | Yêu cầu xác nhận đọc |
| 18 | `emailSettings.emailAccountRef` | String | Không | `"DefaultEmailAccount"` | `pyEmailAccount` | Tài khoản email gửi |

#### O15-B: Designer Screen — Tab-by-Tab Layout

**Tổng quan:** 6 tabs. Giao diện chính là Rich Text Editor với merge field support.

**Tab 1: Message (giao diện chính — Email Composer)**

*Toolbar:*
- `correspondenceType` (Dropdown: 📧 Email / 📄 Letter / 📱 SMS / 🔔 Push)
- `channel` (Auto-set theo correspondenceType)
- `bodyFormat` (Radio: HTML / Plain Text)

*Address Section (nền `#E3F2FD`):*
- **From:** Type (Dropdown: Property / Literal / Data Page) + Value (PropertyPicker hoặc Text input)
- **To:** Bảng recipients — Type, Value, "+ Add Recipient" button
- **CC:** Bảng recipients (collapsible)
- **BCC:** Bảng recipients (collapsible)
- **Reply-To:** Type + Value (optional)

*Subject Line:*
- Text input với "Insert Merge Field" button (dropdown danh sách properties)
- Preview: hiển thị subject đã resolve merge fields

*Body Editor:*
- **Rich Text Editor (TinyMCE/CKEditor):**
  - Standard formatting toolbar (Bold, Italic, Underline, Lists, Tables, Links, Images)
  - "Insert Merge Field" button → dropdown chọn property → chèn `<<.PropertyName>>`
  - "Insert Fragment" button → RuleReference picker → chèn `<<pega:fragment name='...' />`
  - Source code view toggle (HTML)
- **Preview panel (split view):** Hiển thị email đã render với sample data

**Tab 2: Attachments**
- Bảng: Attachment Type (Dropdown), Category, File Name/Property, Generate PDF (toggle), PDF Section
- "+ Add Attachment" button
- Preview: danh sách files sẽ đính kèm

**Tab 3: Merge Fields**
- Bảng: Placeholder, Property (PropertyPicker), Default Value, Format
- "Auto-detect from Body" button — scan body template và tự tạo entries
- "+ Add Merge Field" button

**Tab 4: Settings**
- Email Priority (Dropdown: High / Normal / Low)
- Request Read Receipt (Toggle)
- Request Delivery Receipt (Toggle)
- Email Account (RuleReference picker)

**Tab 5: History** — Shared component
**Tab 6: Usage** — Shared component

#### O15-C: Validation Rules

1. Phải có ít nhất 1 recipient trong toAddresses
2. subject bắt buộc khi correspondenceType = EMAIL
3. bodyTemplate không được rỗng
4. Tất cả merge field placeholders trong body phải có entry tương ứng trong mergeFields
5. Fragment references phải tồn tại
6. Email account reference phải tồn tại
7. Attachment: GENERATED_PDF phải có pdfSectionName
8. Attachment: PROPERTY phải có fileProperty
9. fromAddress.value bắt buộc
10. HTML body phải valid HTML (không có unclosed tags)

---

---

## Design

# Rule-Obj-Correspondence — Notification & Correspondence

> Extracted from design.md §26 (O15). Module: `pega-notification`

## Rule Types
- `Rule-Obj-Correspondence` — Rich email/document templates
- `Rule-Obj-NotificationTemplate` — Simple notifications (SMS, IN_APP, PUSH)

## JSONB Content Schema

```java
public record CorrespondenceContent(
    String correspondenceType, String subject, String bodyTemplate,
    String fromAddress, List<String> toAddresses, List<String> ccAddresses,
    List<String> attachmentRules, Map<String,String> variables,
    String whenCondition, String locale
) {}
// correspondenceType: EMAIL, SMS, PUSH, IN_APP

public record CorrespondenceTemplateContent(
    String templateType, String subject, String bodyHtml,
    List<String> variables, String locale
) {}
```

## Notification Template (from conventions)

```java
public record NotificationTemplate(
    UUID id, String templateName, NotificationChannel channel,
    String subject, String bodyTemplate, String recipientExpression,
    Map<String, String> variableBindings, int version, String status
) {}
public enum NotificationChannel { EMAIL, SMS, IN_APP, PUSH }
```

## Variable Resolution
- `{{.Customer.Name}}` → property path from case_data
- `{{@system.currentDateTime}}` → system value
- `{{.CaseId}}` → case instance ID

## Designer Screen
- Template list: filter by channel/status
- WYSIWYG editor for body
- Variable picker from Data Model
- Preview with sample data
- Delivery log viewer
- Correspondence editor: HTML template + fragment management
- Email account manager

## Related Properties
- Property 27: Notification Template Render Idempotence
- Property 28: Notification Retry Bound


---

## Cross-Rule Interactions

### Outbound
| Target | Mechanism |
|--------|-----------|
| **DataTransform** | Prepare template variables from case data before rendering |
| **DataPage** | Recipient lookup (e.g., D_ManagerEmail for escalation) |

### Inbound
| Caller | When |
|--------|------|
| **Flow** (SendEmailShape) | Send email during flow execution |
| **Activity** (Send step) | Explicit email send in automation |
| **SLA Escalation** (NotifyAction) | Send notification when SLA exceeded |
| **Declare Trigger** | Send notification on case save/status change |

### Template Resolution
- `<<.PropertyName>>` → resolved from case clipboard
- Fragments (header/footer/signature) reused across templates
- Attachments: PROPERTY (from case), GENERATED_PDF, STATIC_FILE

### Error Handling
- Template variable not found → empty string in output
- Email send fails → retry 3x with exponential backoff → status FAILED
- Recipient not found → notification skipped, warning logged

### E2E Coverage
- `features/cross-rule/integration-chain.feature`
- `features/cross-rule/case-lifecycle-full.feature`

### E2E Test Coverage
- Per-spec tests: `features/cross-rule-per-spec/rule-obj-correspondence-cross-rule.feature`
