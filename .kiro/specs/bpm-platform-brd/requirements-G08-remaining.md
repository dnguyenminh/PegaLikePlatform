### Yêu Cầu G68: Rule-Ruleset-Name — Tập Luật (Ruleset)

**Rule Type:** `Rule-Ruleset-Name`
**Nhóm:** Organization — Rulesets
**Mục đích:** Định nghĩa một Ruleset — container logic chứa các rules. Rulesets có version và được stack trong Application.


![Dev Studio — Danh sách Ruleset instances](../../../screenshots/132-ruleset-instance-list.png)

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Ruleset |
| `type` | ENUM(`APPLICATION`, `FRAMEWORK`, `COMPONENT`) | Có | Loại |
| `description` | String | Không | Mô tả |

**Designer:** Form đơn giản: Name (Text), Type (Dropdown), Description (TextArea).

---

### Yêu Cầu G69: Rule-Ruleset-Version — Phiên Bản Tập Luật

**Rule Type:** `Rule-Ruleset-Version`
**Nhóm:** Organization — Rulesets
**Mục đích:** Định nghĩa một version cụ thể của Ruleset — quản lý lock/unlock, prerequisites.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `rulesetName` | String | Có | Tên Ruleset |
| `version` | String | Có | Version (VD: `01.01.01`) |
| `isLocked` | Boolean | Có | Đã lock (production) |
| `prerequisiteRulesets` | Array\<Object\> | Không | Rulesets phụ thuộc |

**Designer:** Tab Definition (ruleset, version, lock status), Tab Prerequisites (bảng dependent rulesets), Tab Rules (read-only list rules trong version này).

---

### Yêu Cầu G70: Rule-Admin-Product — Đóng Gói Triển Khai (RAP)

**Rule Type:** `Rule-Admin-Product`
**Nhóm:** Organization — Deployment
**Mục đích:** Đóng gói ứng dụng để triển khai — bao gồm applications, data types, access groups. Tương đương deployment artifact.


![Dev Studio — Danh sách Product instances](../../../screenshots/140-product-instance-list.png)




#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Product |
| `version` | String | Có | Version |
| `applications` | Array\<String\> | Có | Applications bao gồm |
| `includeDataTypes` | Array\<String\> | Không | Data types bao gồm |
| `includeOperators` | Boolean | Không | Bao gồm operators |
| `includeAccessGroups` | Boolean | Không | Bao gồm access groups |

**Designer:** Tab Definition (name, version), Tab Content (checkboxes: applications, data types, operators, access groups), Tab Export (nút "Generate RAP").

---

### Yêu Cầu G71: Rule-Admin-System-Settings — Dynamic System Settings (DSS)

**Rule Type:** `Rule-Admin-System-Settings`
**Nhóm:** Administration — System
**Mục đích:** Cấu hình hệ thống runtime — key-value pairs có thể thay đổi mà không cần restart. VD: MaxLoanLimit, EnableFeatureX.


![Dev Studio — Danh sách Dynamic System Settings instances](../../../screenshots/130-dynamic-system-settings-instance-list.png)


#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `rulesetName` | String | Có | Ruleset chứa setting |
| `settingPurpose` | String | Có | Tên setting (key) |
| `valueType` | ENUM(`STRING`, `INTEGER`, `DECIMAL`, `BOOLEAN`) | Có | Kiểu giá trị |
| `value` | String | Có | Giá trị |
| `description` | String | Không | Mô tả |

**Designer:** Form: Ruleset (Dropdown), Setting Purpose (Text), Value Type (Dropdown), Value (Text — validate theo type), Description (TextArea).

---

### Yêu Cầu G72: Rule-Admin-DB-Table — Database Table Mapping

**Rule Type:** `Rule-Admin-DB-Table`
**Nhóm:** Administration — Database
**Mục đích:** Mapping giữa Java Class và bảng database — chỉ định class nào lưu vào bảng nào, schema nào.


![Dev Studio — Danh sách Database Table instances](../../../screenshots/129-database-table-instance-list.png)

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `className` | String | Có | Java class |
| `database` | String | Có | Database name |
| `tableName` | String | Có | Table name |
| `schema` | String | Không | Schema (cho multi-tenant) |

**Designer:** Form: Class (ClassPicker), Database (Dropdown), Table Name (Text), Schema (Text).

---

### Yêu Cầu G73: Rule-Admin-AuthProfile — Authentication Profile

**Rule Type:** `Rule-Admin-AuthProfile`
**Nhóm:** Administration — Security
**Mục đích:** Cấu hình authentication cho connectors — OAuth2, Basic Auth, API Key, Certificate.


![Dev Studio — Danh sách Authentication Service instances](../../../screenshots/127-authentication-service-instance-list.png)

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Profile |
| `authProtocol` | ENUM(`OAuth2`, `Basic`, `APIKey`, `Certificate`, `NTLM`, `Kerberos`) | Có | Protocol |
| `grantType` | ENUM(`CLIENT_CREDENTIALS`, `AUTHORIZATION_CODE`, `PASSWORD`, `IMPLICIT`) | Không | OAuth2 grant type |
| `tokenEndpoint` | String | Không | Token endpoint (OAuth2) |
| `clientId` | String | Không | Client ID |
| `clientSecret` | String | Không | Client Secret (encrypted) |
| `username` | String | Không | Username (Basic) |
| `password` | String | Không | Password (encrypted) |
| `apiKey` | String | Không | API Key (encrypted) |
| `apiKeyHeader` | String | Không | Header name cho API Key |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Protocol selection
- Tab 2: **Credentials** — Dynamic form theo protocol
- Tab 3: **Test** — Test authentication

**Layout Chi Tiết:**

**Tab Definition:** `authProtocol` (Radio buttons — mỗi loại hiện form khác nhau).
**Tab Credentials (dynamic):**
- OAuth2: Grant Type, Token Endpoint, Client ID, Client Secret, Scopes
- Basic: Username, Password
- API Key: Key value, Header name
- Certificate: Upload cert file, password
**Tab Test:** Nút "Test Authentication" — hiển thị success/failure + token info.

---

### Yêu Cầu G74: Rule-Admin-Feature — Feature Toggle

**Rule Type:** `Rule-Admin-Feature`
**Nhóm:** Administration — Feature Flags
**Mục đích:** Bật/tắt tính năng runtime — không cần deploy lại. Hỗ trợ per-user evaluation.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Feature |
| `description` | String | Không | Mô tả |
| `status` | ENUM(`ON`, `OFF`) | Có | Trạng thái |
| `evaluatePerUser` | Boolean | Không | Đánh giá theo từng user |
| `condition` | String | Không | When rule (cho conditional toggle) |

**Designer:** Form: Name (Text), Description (TextArea), Status (Toggle ON/OFF), Evaluate Per User (Checkbox), Condition (WhenRulePicker — optional).

---

### Yêu Cầu G75: Rule-Async-JobScheduler — Scheduled Job

**Rule Type:** `Rule-Async-JobScheduler`
**Nhóm:** Background Processing
**Mục đích:** Định nghĩa job chạy định kỳ — cron schedule, activity thực thi, node classification.


![Dev Studio — Danh sách Job Scheduler instances](../../../screenshots/135-job-scheduler-instance-list.png)

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Job |
| `schedule.type` | ENUM(`CRON`, `INTERVAL`, `ONCE`) | Có | Loại schedule |
| `schedule.expression` | String | Có | Cron expression hoặc interval |
| `executionContext.accessGroup` | String | Không | Access Group cho job |
| `activity` | String | Có | Activity thực thi |
| `nodeClassification` | Array\<String\> | Không | Node types được phép chạy |
| `enabled` | Boolean | Có | Bật/tắt |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Schedule** — Cron/interval config
- Tab 2: **Execution** — Activity, access group
- Tab 3: **History** — Lịch sử chạy

**Layout Chi Tiết:**

**Tab Schedule:**
- `schedule.type` (Radio: Cron, Interval, Once)
- Cron: expression builder (visual — chọn minute/hour/day/month/weekday)
- Interval: number + unit (seconds/minutes/hours)
- Once: datetime picker
- `enabled` (Toggle)
- Next run preview

**Tab Execution:**
- `activity` (ActivityPicker)
- `executionContext.accessGroup` (Dropdown)
- `nodeClassification` (Multi-select: WebUser, BackgroundProcessing, Search)

**Tab History:**
- Bảng read-only: Run Time | Duration | Status | Error Message
- Pagination

---

### Yêu Cầu G76: Rule-Async-QueueProcessor — Queue Processor

**Rule Type:** `Rule-Async-QueueProcessor`
**Nhóm:** Background Processing
**Mục đích:** Xử lý hàng đợi bất đồng bộ — dequeue messages, process bằng Activity, retry on failure, dead letter queue.


![Dev Studio — Danh sách Queue Processor instances](../../../screenshots/133-queue-processor-instance-list.png)

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Queue Processor |
| `queueType` | ENUM(`STANDARD`, `PRIORITY`, `FIFO`) | Có | Loại queue |
| `maxRetries` | Integer | Không | Số lần retry tối đa |
| `delayBetweenRetries` | ENUM(`FIXED`, `EXPONENTIAL`, `LINEAR`) | Không | Retry strategy |
| `activity` | String | Có | Activity xử lý message |
| `dlqActivity` | String | Không | Activity cho dead letter queue |
| `concurrency` | Integer | Không | Số threads xử lý đồng thời |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Queue type, activity
- Tab 2: **Retry** — Retry policy
- Tab 3: **Monitoring** — Queue depth, processing rate

**Layout Chi Tiết:**

**Tab Definition:**
- `queueType` (Dropdown), `activity` (ActivityPicker), `concurrency` (Number)

**Tab Retry:**
- `maxRetries` (Number), `delayBetweenRetries` (Dropdown + config)
- `dlqActivity` (ActivityPicker — xử lý messages thất bại sau max retries)

**Tab Monitoring:**
- Real-time metrics: Queue depth, Processing rate, Error rate
- Chart: messages processed over time

---

### Yêu Cầu G77: Rule-Obj-FieldValue — Giá Trị Hiển Thị & Đa Ngôn Ngữ

**Rule Type:** `Rule-Obj-FieldValue`
**Nhóm:** UX & Localization
**Mục đích:** Định nghĩa giá trị hiển thị cho một field value — hỗ trợ đa ngôn ngữ (i18n). VD: status `Pending-Approval` hiển thị là "Đang chờ phê duyệt" cho locale vi_VN.




#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `appliesTo` | String | Có | Class áp dụng |
| `fieldName` | String | Có | Property name |
| `fieldValue` | String | Có | Giá trị gốc |
| `localizedValue` | String | Có | Giá trị hiển thị (localized) |
| `language` | String | Có | Locale (VD: `vi_VN`, `en_US`) |

**Designer:** Form: Class (ClassPicker), Field (PropertyPicker), Value (Text), Localized Value (Text), Language (Dropdown — danh sách locales).

---

### Yêu Cầu G78: Rule-HTML-Paragraph — Rich Text Block

**Rule Type:** `Rule-HTML-Paragraph`
**Nhóm:** UX & Content
**Mục đích:** Khối văn bản rich-text tái sử dụng — dùng cho terms & conditions, help text, disclaimers. Hỗ trợ HTML formatting.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Paragraph |
| `content` | String (HTML) | Có | Nội dung HTML |
| `category` | ENUM(`Legal`, `Help`, `Marketing`, `System`, `Custom`) | Không | Phân loại |

**Designer:** Tab Editor (Rich text editor — WYSIWYG), Tab Source (HTML code editor), Tab Preview.

---

### Yêu Cầu G79: Rule-Obj-Report-Definition — Báo Cáo

**Rule Type:** `Rule-Obj-Report-Definition`
**Nhóm:** Reporting & Analytics
**Mục đích:** Định nghĩa báo cáo — columns, filters, sorting, summaries, grouping. Dùng cho dashboards, worklist, analytics.

> **Tham khảo Pega — Report Definition Instance List & Designer:**

![Dev Studio — Danh sách Report Definition instances](../../../screenshots/42-report-definition-instance-list.png)

![Dev Studio — Report Definition Designer](../../../screenshots/43-report-definition-designer.png)

*Hình: Report Definition — Instance List & Designer*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Report |
| `appliesTo` | String | Có | Class nguồn dữ liệu |
| `columns` | Array\<Object\> | Có | Cột hiển thị |
| `columns[].property` | String | Có | Property |
| `columns[].heading` | String | Có | Tiêu đề cột |
| `columns[].sortable` | Boolean | Không | Cho phép sort |
| `summaries` | Array\<Object\> | Không | Tổng hợp |
| `summaries[].property` | String | Có | Property tổng hợp |
| `summaries[].function` | ENUM(`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`) | Có | Hàm tổng hợp |
| `filters.logicString` | String | Không | Logic filter |
| `filters.conditions` | Object | Không | Filter conditions |
| `sorting` | Array\<Object\> | Không | Sort order |
| `sorting[].property` | String | Có | Property sort |
| `sorting[].direction` | ENUM(`ASC`, `DESC`) | Có | Hướng sort |
| `groupBy` | Array\<String\> | Không | Group by properties |
| `maxRows` | Integer | Không | Giới hạn rows |
| `chartType` | ENUM(`TABLE`, `BAR`, `PIE`, `LINE`, `AREA`, `DONUT`) | Không | Loại biểu đồ |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Columns** — Chọn và cấu hình cột
- Tab 2: **Filters** — Điều kiện lọc
- Tab 3: **Sorting & Grouping** — Sắp xếp, nhóm
- Tab 4: **Summary** — Tổng hợp (COUNT, SUM, AVG)
- Tab 5: **Chart** — Biểu đồ
- Tab 6: **Preview** — Xem trước với dữ liệu thật

**Layout Chi Tiết:**

**Tab Columns:**
- Bảng: Property (PropertyPicker) | Heading | Width | Sortable | Format
- Nút "+ Add Column"
- Drag-and-drop sắp xếp thứ tự cột

**Tab Filters:**
- Logic string editor (VD: `A AND B`)
- Bảng conditions: ID | Property | Operator | Value
- Nút "+ Add Filter"

**Tab Sorting & Grouping:**
- Sort: bảng Property | Direction (ASC/DESC), drag-and-drop
- Group By: multi-select PropertyPicker

**Tab Summary:**
- Bảng: Property | Function (COUNT/SUM/AVG/MIN/MAX)
- Nút "+ Add Summary"

**Tab Chart:**
- Chart type selector (icons: Table, Bar, Pie, Line, Area, Donut)
- X-axis property, Y-axis property
- Chart preview

**Tab Preview:**
- Render report với dữ liệu thật
- Pagination, export (CSV, PDF)

---

### Yêu Cầu G80: Rule-Agentic-Copilot — AI Persona Definition

**Rule Type:** `Rule-Agentic-Copilot`
**Nhóm:** AI & Generative Features
**Mục đích:** Định nghĩa AI persona — cấu hình LLM provider, system prompt, available tools, tracing. Dùng cho AI-assisted case processing.






#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên AI Persona |
| `persona` | ENUM(`REVIEWER`, `ADVISOR`, `ASSISTANT`, `ANALYST`, `CUSTOM`) | Có | Loại persona |
| `llmProvider` | String | Có | LLM provider (VD: `Azure OpenAI GPT-4o`) |
| `temperature` | Decimal (0-2) | Không | Temperature |
| `maxTokens` | Integer | Không | Max output tokens |
| `systemPrompt` | String | Có | System prompt |
| `availableTools` | Array\<String\> | Không | Tools AI có thể gọi |
| `tracingEnabled` | Boolean | Không | Bật tracing/logging |
| `guardrails` | Object | Không | Safety guardrails |
| `guardrails.maxCallsPerMinute` | Integer | Không | Rate limit |
| `guardrails.blockedTopics` | Array\<String\> | Không | Topics bị chặn |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Persona** — Tên, loại, LLM config
- Tab 2: **System Prompt** — Prompt editor
- Tab 3: **Tools** — Available tools
- Tab 4: **Guardrails** — Safety config
- Tab 5: **Test** — Chat test

**Layout Chi Tiết:**

**Tab Persona:**
- `name` (Text), `persona` (Dropdown)
- `llmProvider` (Dropdown — danh sách providers đã cấu hình)
- `temperature` (Slider 0-2), `maxTokens` (Number)

**Tab System Prompt:**
- Large text editor với syntax highlighting
- Variable placeholders: `{{CaseData}}`, `{{CustomerInfo}}`
- Nút "Generate from Template" (pre-built prompts cho mỗi persona type)

**Tab Tools:**
- Checkbox list: danh sách Activities, Connectors, DataTransforms có thể gọi
- Mỗi tool: Name | Description | Requires Approval (checkbox)

**Tab Guardrails:**
- Rate limit (Number), Blocked topics (tag input)
- Content filter level (Dropdown: Low, Medium, High)

**Tab Test:**
- Chat interface: nhập message, xem AI response
- Context: chọn sample Case data
- Trace panel: hiển thị tool calls, reasoning

---

### Yêu Cầu G81: Rule-Decision-AdaptiveModel — Mô Hình AI Học Máy

**Rule Type:** `Rule-Decision-AdaptiveModel`
**Nhóm:** AI & Decision
**Mục đích:** Định nghĩa adaptive model — tự học từ dữ liệu outcomes. Dùng cho churn prediction, risk scoring, next-best-action.



#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Model |
| `contextClass` | String | Có | Class chứa dữ liệu |
| `predictors` | Array\<Object\> | Có | Predictors (features) |
| `predictors[].property` | String | Có | Property |
| `predictors[].type` | ENUM(`NUMERIC`, `SYMBOLIC`, `TEXT`) | Có | Kiểu predictor |
| `outcomes.positive` | Array\<String\> | Có | Positive outcomes |
| `outcomes.negative` | Array\<String\> | Có | Negative outcomes |
| `performanceMetric` | ENUM(`AUC`, `ACCURACY`, `F1`, `LIFT`) | Không | Metric đánh giá |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Context class, metric
- Tab 2: **Predictors** — Feature selection
- Tab 3: **Outcomes** — Positive/negative outcomes
- Tab 4: **Performance** — Model metrics, charts

**Layout Chi Tiết:**

**Tab Predictors:** Bảng: Property (PropertyPicker) | Type | Importance (auto-calculated). Nút "+ Add Predictor".
**Tab Outcomes:** Two lists: Positive outcomes (tag input), Negative outcomes (tag input).
**Tab Performance:** AUC chart, Confusion matrix, Feature importance bar chart. Nút "Retrain Model".

---

### Yêu Cầu G82: Rule-Decision-Strategy — Chiến Lược NBA (Next Best Action)

**Rule Type:** `Rule-Decision-Strategy`
**Nhóm:** AI & Decision
**Mục đích:** Định nghĩa chiến lược quyết định — pipeline gồm các nodes (data source, filter, prioritize, champion/challenger). Dùng cho marketing offers, case routing optimization.






#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Strategy |
| `appliesTo` | String | Có | Context class |
| `nodes` | Array\<Object\> | Có | Strategy nodes |
| `nodes[].id` | String | Có | Node ID |
| `nodes[].type` | ENUM(`PropositionData`, `Filter`, `Prioritization`, `AdaptiveModel`, `ScoreCard`, `ChampionChallenger`, `Group`, `SetProperty`) | Có | Loại node |
| `nodes[].config` | Object | Có | Node-specific config |
| `connections` | Array\<Object\> | Có | Node connections |
| `connections[].from` | String | Có | Source node |
| `connections[].to` | String | Có | Target node |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Canvas** — Visual strategy builder (kéo thả nodes)
- Tab 2: **Test** — Simulate với sample data

**Layout Chi Tiết:**

**Tab Canvas:**
- Visual flow editor (tương tự Flow designer)
- Node palette: PropositionData, Filter, Prioritization, AdaptiveModel, ScoreCard, ChampionChallenger
- Kéo thả nodes, kết nối bằng arrows
- Click node → properties panel bên phải
- Filter node: When rule picker
- Prioritization: expression editor (VD: `.Propensity * .Margin`)

**Tab Test:**
- Nhập customer context data
- Nút "Simulate"
- Hiển thị: ranked list of propositions/actions

---

### Yêu Cầu G83: Rule-RuleTest-Case — Unit Test Case

**Rule Type:** `Rule-RuleTest-Case`
**Nhóm:** Testing
**Mục đích:** Định nghĩa test case cho một rule — setup clipboard data, execute rule, assert kết quả. Tương đương unit test.

> **Tham khảo Pega — Test Suite Instance List:**

![Dev Studio — Danh sách Test Suite instances](../../../screenshots/173-test-suite-instance-list.png)

*Hình: Test Suite — Instance List*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Test Case |
| `targetRuleClass` | String | Có | Loại rule test (VD: `Rule-Obj-Activity`) |
| `targetRuleName` | String | Có | Tên rule cần test |
| `setup.clipboardPages` | Array\<Object\> | Không | Setup clipboard data |
| `setup.clipboardPages[].name` | String | Có | Page name |
| `setup.clipboardPages[].data` | Object | Có | JSON data |
| `assertions` | Array\<Object\> | Có | Assertions |
| `assertions[].type` | ENUM(`PROPERTY_EQUALS`, `PROPERTY_NOT_NULL`, `PROPERTY_NULL`, `PAGE_EXISTS`, `EXCEPTION_THROWN`) | Có | Loại assertion |
| `assertions[].property` | String | Không | Property path |
| `assertions[].expected` | Any | Không | Expected value |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Target** — Rule cần test
- Tab 2: **Setup** — Clipboard data setup
- Tab 3: **Assertions** — Expected results
- Tab 4: **Run** — Execute test, view results

**Layout Chi Tiết:**

**Tab Target:** `targetRuleClass` (Dropdown), `targetRuleName` (RulePicker).
**Tab Setup:** JSON editor cho mỗi clipboard page. Nút "+ Add Page".
**Tab Assertions:** Bảng: Type (Dropdown) | Property | Expected Value. Nút "+ Add Assertion".
**Tab Run:** Nút "Run Test". Results: Pass/Fail cho mỗi assertion. Stack trace nếu fail.

---

### Yêu Cầu G84: Rule-Admin-Patch — Hotfix Package

**Rule Type:** `Rule-Admin-Patch`
**Nhóm:** Administration — DevOps
**Mục đích:** Đóng gói hotfix — chứa danh sách rules cần patch. Dùng cho emergency fixes mà không cần full deployment.

> **Tham khảo Pega — Product Patch Instance List:**

![Dev Studio — Danh sách Product Patch instances](../../../screenshots/141-product-patch-instance-list.png)

*Hình: Product Patch — Instance List*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Patch |
| `description` | String | Có | Mô tả lỗi và fix |
| `includedRules` | Array\<Object\> | Có | Rules trong patch |
| `includedRules[].class` | String | Có | Rule class |
| `includedRules[].name` | String | Có | Rule name |

**Designer:** Tab Definition (name, description), Tab Rules (multi-select rule picker), Tab Apply (nút "Apply Patch" + rollback option).

---

### Yêu Cầu G85: Rule-Obj-SLADefinition — Định Nghĩa SLA

**Rule Type:** `Rule-Obj-SLADefinition`
**Nhóm:** Case Management — SLA
**Mục đích:** Định nghĩa Service Level Agreement — goal (mục tiêu), deadline (hạn chót), passed-deadline (quá hạn). Mỗi mức có action riêng (notify, escalate, increase urgency).

> **Tham khảo Pega — SLA Instance List & Designer:**

![Dev Studio — Danh sách SLA instances](../../../screenshots/36-sla-instance-list.png)

![Dev Studio — SLA Designer](../../../screenshots/37-sla-designer.png)

![Dev Studio — SLA Instance List (Extended)](../../../screenshots/G-EXT-045-sla-instance-list.png)

![Dev Studio — SLA Designer — General Tab](../../../screenshots/G-EXT-046-sla-designer-general-tab.png)

![Dev Studio — SLA Designer — History Tab](../../../screenshots/G-EXT-048-sla-designer-history-tab.png)

*Hình: SLA — Instance List & Designer Views*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên SLA |
| `appliesTo` | String | Có | Case Type áp dụng |
| `goal.days` | Integer | Không | Số ngày goal |
| `goal.hours` | Integer | Không | Số giờ goal |
| `goal.action` | String | Không | Activity khi đạt goal |
| `deadline.days` | Integer | Không | Số ngày deadline |
| `deadline.hours` | Integer | Không | Số giờ deadline |
| `deadline.action` | String | Không | Activity khi đạt deadline |
| `deadline.urgencyIncrease` | Integer | Không | Tăng urgency |
| `passedDeadline.repeats` | Boolean | Không | Lặp lại sau deadline |
| `passedDeadline.hoursInterval` | Integer | Không | Interval lặp (giờ) |
| `passedDeadline.action` | String | Không | Activity mỗi lần lặp |
| `passedDeadline.urgencyIncrease` | Integer | Không | Tăng urgency mỗi lần |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Goal** — Mục tiêu (yellow zone)
- Tab 2: **Deadline** — Hạn chót (red zone)
- Tab 3: **Passed Deadline** — Quá hạn (escalation)

**Layout Chi Tiết:**

**Tab Goal (Yellow):**
- Duration: Days (Number) + Hours (Number)
- Action: ActivityPicker
- Visual timeline indicator

**Tab Deadline (Red):**
- Duration: Days + Hours (phải > Goal)
- Action: ActivityPicker
- Urgency increase: Number

**Tab Passed Deadline:**
- Repeats (Checkbox)
- Interval: Hours (Number)
- Action: ActivityPicker
- Urgency increase per repeat: Number

**Visual:** Timeline bar hiển thị Goal → Deadline → Passed Deadline với color coding.

---

### Yêu Cầu G86: Rule-Obj-Ticket — Ticket (Flow Jump Point)

**Rule Type:** `Rule-Obj-Ticket`
**Nhóm:** Case Management — Flow Control
**Mục đích:** Định nghĩa điểm nhảy (jump point) trong Flow — cho phép nhảy đến một điểm cụ thể từ bất kỳ đâu. Dùng cho Withdraw, Cancel, Restart.

> **Tham khảo Pega — Ticket Instance List:**

![Dev Studio — Danh sách Ticket instances](../../../screenshots/259-ticket-instance-list.png)

*Hình: Ticket — Instance List*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Ticket (VD: `WithdrawCase`) |
| `description` | String | Không | Mô tả |

**Designer:** Form đơn giản: Name (Text), Description (TextArea). Ticket được reference trong Flow shapes.

---

### Yêu Cầu G87: Rule-Obj-AttachResource — Attachment Category

**Rule Type:** `Rule-Obj-AttachResource`
**Nhóm:** Case Management — Attachments
**Mục đích:** Định nghĩa loại attachment — category, required/optional, file type restrictions.

> **Tham khảo Pega — Attachment Category Instance List:**

![Dev Studio — Danh sách Attachment Category instances](../../../screenshots/252-attachment-category-instance-list.png)

*Hình: Attachment Category — Instance List*

#### Bảng Properties (JSONB Content Schema)

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Attachment Category |
| `attachmentCategory` | String | Có | Category (VD: `IdentityDocument`) |
| `required` | Boolean | Không | Bắt buộc đính kèm |
| `allowedFileTypes` | Array\<String\> | Không | File types cho phép (VD: `pdf`, `jpg`, `png`) |
| `maxFileSizeMB` | Integer | Không | Kích thước tối đa (MB) |

**Designer:** Form: Name (Text), Category (Text), Required (Checkbox), Allowed Types (tag input), Max Size (Number).

---

### Yêu Cầu G88: Rule-Obj-Folder — Case Folder

**Rule Type:** `Rule-Obj-Folder`
**Nhóm:** Case Management — Organization
**Mục đích:** Nhóm nhiều Cases liên quan vào một Folder — VD: tất cả Cases vay vốn của cùng một khách hàng.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Folder |
| `description` | String | Không | Mô tả |
| `groupByProperty` | String | Không | Property dùng để nhóm (VD: `.CustomerID`) |

**Designer:** Form: Name (Text), Description (TextArea), Group By (PropertyPicker).

---

### Yêu Cầu G89: Rule-Obj-Cover — Parent-Child Case Relationship

**Rule Type:** `Rule-Obj-Cover`
**Nhóm:** Case Management — Hierarchy
**Mục đích:** Định nghĩa quan hệ parent-child giữa Cases — parent Case chứa nhiều child Cases. VD: Loan Application (parent) → Background Check + Valuation (children).

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Cover |
| `childCaseTypes` | Array\<String\> | Có | Danh sách child Case Types |
| `autoCreateChildren` | Boolean | Không | Tự động tạo children khi parent created |
| `resolveParentWhen` | ENUM(`ALL_CHILDREN_RESOLVED`, `ANY_CHILD_RESOLVED`, `MANUAL`) | Không | Khi nào resolve parent |

**Designer:** Tab Definition (name), Tab Children (multi-select CaseTypePicker, auto-create toggle), Tab Resolution (resolve strategy).

---

### Yêu Cầu G90: Rule-Obj-WorkLink — Liên Kết Giữa Cases

**Rule Type:** `Rule-Obj-WorkLink`
**Nhóm:** Case Management — Relationships
**Mục đích:** Liên kết 2 Cases với nhau — VD: Case khiếu nại liên kết với Case khoản vay.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Link Type |
| `linkType` | ENUM(`RelatedTo`, `DependsOn`, `BlockedBy`, `DuplicateOf`, `ChildOf`) | Có | Loại liên kết |
| `description` | String | Không | Mô tả |

**Designer:** Form: Name (Text), Link Type (Dropdown), Description (TextArea).

---

### Yêu Cầu G91: Rule-Obj-ActivityType — Phân Loại Activity

**Rule Type:** `Rule-Obj-ActivityType`
**Nhóm:** Case Management — Metadata
**Mục đích:** Phân loại Activity — Utility, Connector, Framework. Dùng cho filtering và organization.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Activity Type |
| `description` | String | Không | Mô tả |

**Designer:** Form đơn giản: Name (Text), Description (TextArea).

---

### Yêu Cầu G92: Rule-Router-ToSkilledGroup — Routing Theo Kỹ Năng

**Rule Type:** `Rule-Router-ToSkilledGroup`
**Nhóm:** Routing
**Mục đích:** Route assignment đến nhóm có kỹ năng phù hợp — VD: route đến underwriter có skill "ForeignLanguage_EN".

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Router |
| `requiredSkills` | Array\<String\> | Có | Danh sách skills yêu cầu |
| `minimumSkillLevel` | Integer | Không | Mức skill tối thiểu |
| `fallbackWorkbasket` | String | Không | Workbasket dự phòng |

**Designer:** Tab Skills (multi-select SkillPicker, minimum level slider), Tab Fallback (WorkbasketPicker).

---

### Yêu Cầu G93: Rule-Obj-Workbasket — Hàng Đợi Công Việc

**Rule Type:** `Rule-Obj-Workbasket`
**Nhóm:** Routing — Work Organization
**Mục đích:** Định nghĩa hàng đợi công việc (work queue) — gán cho nhóm/phòng ban. Assignments được route vào workbasket, members lấy việc từ đây.

> **Tham khảo Pega — Work Queue Instance List:**

![Dev Studio — Danh sách Work Queue instances](../../../screenshots/251-work-queue-instance-list.png)

*Hình: Work Queue — Instance List*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Workbasket |
| `organization` | String | Có | Tổ chức |
| `division` | String | Không | Phòng ban |
| `unit` | String | Không | Đơn vị |
| `workGroup` | String | Không | Nhóm làm việc |
| `rolesAllowed` | Array\<String\> | Không | Roles được phép lấy việc |
| `contacts` | Array\<String\> | Không | Email liên hệ |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Tên, tổ chức
- Tab 2: **Members** — Roles, work group
- Tab 3: **Monitoring** — Queue depth, avg wait time

**Layout Chi Tiết:**

**Tab Definition:** Name (Text), Organization (OrgPicker), Division (Text), Unit (Text).
**Tab Members:** Work Group (Text), Roles Allowed (multi-select RolePicker), Contacts (email tag input).
**Tab Monitoring:** Real-time: Queue depth, Avg wait time, Oldest item age.

---

### Yêu Cầu G94: Rule-Obj-Skill — Kỹ Năng Operator

**Rule Type:** `Rule-Obj-Skill`
**Nhóm:** Routing — Skills
**Mục đích:** Định nghĩa kỹ năng — gán cho Operators với rating. Dùng cho skill-based routing.

> **Tham khảo Pega — Skill Instance List:**

![Dev Studio — Danh sách Skill instances](../../../screenshots/257-skill-instance-list.png)

*Hình: Skill — Instance List*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Skill |
| `description` | String | Không | Mô tả |
| `ratingScale.min` | Integer | Có | Rating tối thiểu |
| `ratingScale.max` | Integer | Có | Rating tối đa |

**Designer:** Form: Name (Text), Description (TextArea), Rating Scale: Min (Number) — Max (Number).

---

### Yêu Cầu G95: Rule-Obj-Corr — Correspondence (Email/Letter Template)

**Rule Type:** `Rule-Obj-Corr`
**Nhóm:** Messaging — Correspondence
**Mục đích:** Template email/thư tín — hỗ trợ merge fields từ Case data. Dùng cho notification, confirmation, marketing.

> **Tham khảo Pega — Correspondence Instance List & Designer:**

![Dev Studio — Danh sách Correspondence instances](../../../screenshots/G-EXT-037-correspondence-instance-list.png)

![Dev Studio — Correspondence Designer — Corr Tab](../../../screenshots/G-EXT-038-correspondence-designer-corr-tab.png)

![Dev Studio — Correspondence Designer — Prompts Tab](../../../screenshots/G-EXT-039-correspondence-designer-prompts-tab.png)

![Dev Studio — Correspondence Designer — Pages & Classes Tab](../../../screenshots/G-EXT-040-correspondence-designer-pages-classes-tab.png)

![Dev Studio — Correspondence Designer — Security Tab](../../../screenshots/G-EXT-041-correspondence-designer-security-tab.png)

![Dev Studio — Correspondence Designer — History Tab](../../../screenshots/G-EXT-042-correspondence-designer-history-tab.png)

*Hình: Correspondence — Instance List & Designer Tabs*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Correspondence |
| `channel` | ENUM(`Email`, `SMS`, `Letter`, `Push`) | Có | Kênh gửi |
| `subject` | String | Không | Tiêu đề (cho Email) |
| `body` | String (HTML) | Có | Nội dung (hỗ trợ merge fields `<<.PropertyName>>`) |
| `from` | String | Không | Sender |
| `cc` | Array\<String\> | Không | CC recipients |
| `attachments` | Array\<String\> | Không | Attachment rules |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Content** — Subject, body (rich text editor)
- Tab 2: **Recipients** — From, To, CC
- Tab 3: **Attachments** — File attachments
- Tab 4: **Preview** — Merge preview với sample data

**Layout Chi Tiết:**

**Tab Content:**
- `channel` (Dropdown)
- `subject` (Text — hỗ trợ merge fields `<<.X>>`)
- `body` (Rich text editor — WYSIWYG với merge field toolbar)
- Merge field picker: click property → insert `<<.PropertyName>>`

**Tab Recipients:**
- From (Text/PropertyPicker), To (PropertyPicker — email property), CC (multi-input)

**Tab Attachments:**
- Danh sách attachment rules, nút "+ Add Attachment"

**Tab Preview:**
- Chọn sample Case → render email với merged data
- Toggle: HTML / Plain text

---

### Yêu Cầu G96: Rule-File-Binary — Binary File Asset

**Rule Type:** `Rule-File-Binary`
**Nhóm:** File Assets
**Mục đích:** Lưu trữ file binary (hình ảnh, PDF, font) trong rule repository — dùng cho logo, icons, templates.

> **Tham khảo Pega — Binary File Instance List:**

![Dev Studio — Danh sách Binary File instances](../../../screenshots/160-binary-file-instance-list.png)

*Hình: Binary File — Instance List*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên file |
| `extension` | String | Có | File extension (VD: `png`, `pdf`) |
| `directory` | String | Không | Virtual directory |
| `contentBase64` | String | Có | File content (base64 encoded) |
| `mimeType` | String | Không | MIME type |

**Designer:** Tab Upload (drag-and-drop file upload, preview cho images), Tab Properties (name, directory, mime type).

---

### Yêu Cầu G97: Rule-File-Text — Text File Asset

**Rule Type:** `Rule-File-Text`
**Nhóm:** File Assets
**Mục đích:** Lưu trữ file text (JS, CSS, HTML, XML) trong rule repository — dùng cho custom scripts, stylesheets, templates.

> **Tham khảo Pega — Text File Instance List:**

![Dev Studio — Danh sách Text File instances](../../../screenshots/174-text-file-instance-list.png)

*Hình: Text File — Instance List*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên file |
| `extension` | String | Có | File extension (VD: `js`, `css`, `html`) |
| `content` | String | Có | File content (plain text) |

**Designer:** Code editor với syntax highlighting (auto-detect từ extension). Tab Properties (name, extension).

---

### Yêu Cầu G98: Rule-Obj-Validate — Validation Rule

**Rule Type:** `Rule-Obj-Validate`
**Nhóm:** Data Validation
**Mục đích:** Định nghĩa bộ validation rules cho một Class — kiểm tra required fields, format, business rules. Chạy trước khi save hoặc submit.

> **Tham khảo Pega — Validate Instance List & Designer:**

![Dev Studio — Danh sách Validate instances](../../../screenshots/G-EXT-049-validate-instance-list.png)

![Dev Studio — Validate Designer — Validate Tab](../../../screenshots/G-EXT-050-validate-designer-validate-tab.png)

![Dev Studio — Validate Designer — Input Tab](../../../screenshots/G-EXT-051-validate-designer-input-tab.png)

![Dev Studio — Validate Designer — Pages & Classes Tab](../../../screenshots/G-EXT-052-validate-designer-pages-classes-tab.png)

![Dev Studio — Validate Designer — History Tab](../../../screenshots/G-EXT-053-validate-designer-history-tab.png)

*Hình: Validate — Instance List & Designer Tabs*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Validate rule |
| `validations` | Array\<Object\> | Có | Danh sách validations |
| `validations[].property` | String | Có | Property cần validate |
| `validations[].required` | Boolean | Không | Bắt buộc |
| `validations[].format` | ENUM(`REGEX`, `EMAIL`, `PHONE`, `URL`, `DATE`, `CUSTOM`) | Không | Format check |
| `validations[].pattern` | String | Không | Regex pattern (cho REGEX) |
| `validations[].condition` | String | Không | When rule (cho CUSTOM) |
| `validations[].errorMessage` | String | Có | Error message key |
| `validations[].minValue` | Any | Không | Giá trị tối thiểu |
| `validations[].maxValue` | Any | Không | Giá trị tối đa |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Validations** — Bảng validation rules
- Tab 2: **Test** — Nhập data, chạy validate

**Layout Chi Tiết:**

**Tab Validations:**
- Bảng: Property (PropertyPicker) | Required | Format | Pattern/Condition | Error Message
- Nút "+ Add Validation"
- Mỗi row expandable: hiện thêm min/max, custom condition

**Tab Test:**
- JSON editor: nhập sample data
- Nút "Validate"
- Hiển thị: danh sách errors (property + message)

**Validation Rules:**
- Phải có ít nhất 1 validation
- Error message phải có giá trị
- Regex pattern phải hợp lệ

---

### Yêu Cầu G99: Rule-Obj-DataTransform (đã mô tả tại G13)

> Xem G13 cho đặc tả đầy đủ.

---

### Yêu Cầu G100: Rule-Decision-Scorecard — Bảng Chấm Điểm

**Rule Type:** `Rule-Decision-Scorecard`
**Nhóm:** AI & Decision
**Mục đích:** Bảng chấm điểm — mỗi property có ranges với scores, tổng score quyết định kết quả. Dùng cho credit scoring, eligibility check.



#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Scorecard |
| `properties` | Array\<Object\> | Có | Properties chấm điểm |
| `properties[].property` | String | Có | Property |
| `properties[].ranges` | Array\<Object\> | Có | Ranges và scores |
| `properties[].ranges[].condition` | String | Có | Condition (VD: `< 25`) |
| `properties[].ranges[].score` | Integer | Có | Score |
| `finalScoreCutoffs` | Array\<Object\> | Có | Cutoff thresholds |
| `finalScoreCutoffs[].condition` | String | Có | Condition trên tổng score |
| `finalScoreCutoffs[].result` | String | Có | Kết quả |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Scoring** — Properties và ranges
- Tab 2: **Cutoffs** — Final score thresholds
- Tab 3: **Test** — Nhập data, tính score

**Layout Chi Tiết:**

**Tab Scoring:** Accordion mỗi property → bảng ranges: Condition | Score. Nút "+ Add Property", "+ Add Range".
**Tab Cutoffs:** Bảng: Condition (VD: `< 50`) | Result (VD: `REJECT`). Ordered top-down.
**Tab Test:** Form nhập values → hiển thị per-property scores + total + result.

---

### Yêu Cầu G101: Rule-Decision-ContactPolicy — Chính Sách Liên Hệ

**Rule Type:** `Rule-Decision-ContactPolicy`
**Nhóm:** AI & Decision — NBA
**Mục đích:** Giới hạn số lần liên hệ khách hàng — VD: tối đa 2 email marketing/tuần.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Policy |
| `channel` | ENUM(`Email`, `SMS`, `Push`, `Call`, `All`) | Có | Kênh |
| `maxContacts` | Integer | Có | Số lần tối đa |
| `timePeriodDays` | Integer | Có | Trong khoảng thời gian (ngày) |

**Designer:** Form: Channel (Dropdown), Max Contacts (Number), Time Period (Number + "days").

---

### Yêu Cầu G102: Rule-Decision-PredictiveModel — PMML Model Import

**Rule Type:** `Rule-Decision-PredictiveModel`
**Nhóm:** AI & Decision
**Mục đích:** Import mô hình ML từ PMML/H2O — dùng cho prediction mà không cần retrain trong platform.



#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Model |
| `modelType` | ENUM(`PMML`, `H2O`, `ONNX`) | Có | Format |
| `modelFile` | String | Có | Model file reference |
| `outputProperty` | String | Có | Property nhận kết quả prediction |
| `inputMappings` | Array\<Object\> | Không | Input feature mappings |

**Designer:** Tab Upload (drag-and-drop model file), Tab Mappings (input features → properties), Tab Test (predict với sample data).

---

### Yêu Cầu G103: Rule-Decision-TextAnalyzer — NLP Text Analysis

**Rule Type:** `Rule-Decision-TextAnalyzer`
**Nhóm:** AI & Decision
**Mục đích:** Phân tích văn bản — sentiment analysis, entity extraction, topic classification.



#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Analyzer |
| `nlpProvider` | String | Có | NLP provider |
| `detectSentiment` | Boolean | Không | Phát hiện sentiment |
| `detectEntities` | Boolean | Không | Phát hiện entities |
| `detectTopics` | Boolean | Không | Phát hiện topics |
| `customDictionary` | String | Không | Custom dictionary reference |

**Designer:** Tab Definition (provider, features toggle), Tab Dictionary (custom terms), Tab Test (paste text, view analysis results).

---

### Yêu Cầu G104: Rule-Router-ToWorkbasket — Routing Đến Workbasket

**Rule Type:** `Rule-Router-ToWorkbasket`
**Nhóm:** Routing & Work Organization
**Mục đích:** Route assignment đến một Workbasket (hàng đợi nhóm) cụ thể.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `workbasket` | String | Có | Tên Workbasket đích |
| `fallbackWorkbasket` | String | Không | Workbasket dự phòng nếu đích không khả dụng |
| `priorityOverride` | Integer | Không | Ghi đè mức ưu tiên (1-100) |

#### Mô Tả Màn Hình Designer

**Layout:** Form đơn giản.
- `workbasket` (WorkbasketPicker — dropdown danh sách Workbasket đã đăng ký)
- `fallbackWorkbasket` (WorkbasketPicker — optional)
- `priorityOverride` (Number input — optional)

---

### Yêu Cầu G105: Rule-Router-ToWorklist — Routing Đến Worklist Cá Nhân

**Rule Type:** `Rule-Router-ToWorklist`
**Nhóm:** Routing & Work Organization
**Mục đích:** Route assignment đến Worklist của một Operator cụ thể.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `operatorId` | String | Có | Operator ID hoặc property reference (VD: `Param.CurrentOperator`) |
| `usePropertyRef` | Boolean | Không | `true` nếu `operatorId` là property reference |

#### Mô Tả Màn Hình Designer

**Layout:** Form đơn giản.
- Toggle: "Chọn Operator cố định" / "Dùng Property Reference"
- Nếu cố định: `operatorId` (OperatorPicker — dropdown)
- Nếu property ref: `operatorId` (PropertyPicker — chọn property chứa operator ID)

---

### Yêu Cầu G106: Rule-Router-ToReportingManager — Routing Đến Manager

**Rule Type:** `Rule-Router-ToReportingManager`
**Nhóm:** Routing & Work Organization
**Mục đích:** Route assignment đến reporting manager của operator hiện tại hoặc operator chỉ định.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `employeeOperatorId` | String | Có | Property reference chứa Operator ID (thường `Operator.ID`) |
| `managerLevel` | Integer | Không | Cấp manager (1 = trực tiếp, 2 = cấp trên nữa). Mặc định 1 |

#### Mô Tả Màn Hình Designer

**Layout:** Form đơn giản.
- `employeeOperatorId` (PropertyPicker — mặc định `Operator.ID`)
- `managerLevel` (Number input — mặc định 1)

---

### Yêu Cầu G107: Rule-Router-ToCaseWorker — Routing Đến Case Worker

**Rule Type:** `Rule-Router-ToCaseWorker`
**Nhóm:** Routing & Work Organization
**Mục đích:** Route assignment đến người đã từng làm việc trên Case (Creator, Previous Worker, hoặc worker tại Step cụ thể).

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `role` | ENUM(`Creator`, `PreviousWorker`, `SpecificStep`) | Có | Vai trò của worker cần route đến |
| `specificStepName` | String | Không | Tên Step cụ thể (bắt buộc khi `role` = `SpecificStep`) |

#### Mô Tả Màn Hình Designer

**Layout:** Form đơn giản.
- `role` (Dropdown: Creator / Previous Worker / Specific Step)
- `specificStepName` (Text input — hiển thị khi chọn `SpecificStep`, có autocomplete từ Flow steps)

---

### Yêu Cầu G108: Rule-Declare-Collection — Validation Collection

**Rule Type:** `Rule-Declare-Collection`
**Nhóm:** Advanced Logic & Declarative
**Mục đích:** Nhóm nhiều Validate rules thành một collection — chạy tuần tự, dừng khi gặp lỗi hoặc chạy hết.



#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `steps` | Array\<CollectionStep\> | Có | Danh sách Validate rules |
| `steps[].ruleType` | String | Có | Loại rule (thường `Rule-Obj-Validate`) |
| `steps[].name` | String | Có | Tên rule |
| `stopOnFirstError` | Boolean | Không | Dừng khi gặp lỗi đầu tiên. Mặc định `false` |

#### Mô Tả Màn Hình Designer

**Layout:** Form + Ordered List.
- `stopOnFirstError` (Checkbox)
- Section "Validation Steps": Ordered list — mỗi item là RuleReference picker (chỉ hiển thị `Rule-Obj-Validate`). Có nút "Add Step", drag-and-drop sắp xếp thứ tự. Nút "Remove" cho mỗi item.

---

### Yêu Cầu G109: Rule-Organization — Định Nghĩa Tổ Chức

**Rule Type:** `Rule-Organization`
**Nhóm:** Organization & Application
**Mục đích:** Định nghĩa tổ chức cấp cao nhất trong hệ thống phân cấp Organization → Division → Unit.





#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên tổ chức |
| `description` | String | Không | Mô tả |
| `associatedDomain` | String | Không | Domain liên kết (VD: `fecredit.com.vn`) |
| `defaultLocale` | String | Không | Locale mặc định (VD: `vi_VN`) |
| `defaultTimezone` | String | Không | Timezone (VD: `Asia/Ho_Chi_Minh`) |

#### Mô Tả Màn Hình Designer

**Layout:** Form đơn giản.
- Section "General": `name` (Text), `description` (TextArea)
- Section "Settings": `associatedDomain` (Text), `defaultLocale` (Dropdown), `defaultTimezone` (Dropdown)

---

### Yêu Cầu G110: Rule-OrgDivision — Phòng Ban

**Rule Type:** `Rule-OrgDivision`
**Nhóm:** Organization & Application
**Mục đích:** Định nghĩa phòng ban (Division) trong tổ chức.



#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên phòng ban |
| `organization` | String | Có | Tổ chức cha |
| `costCenter` | String | Không | Mã trung tâm chi phí |
| `description` | String | Không | Mô tả |

#### Mô Tả Màn Hình Designer

**Layout:** Form đơn giản.
- `organization` (OrgPicker — dropdown danh sách Organization)
- `name` (Text), `costCenter` (Text), `description` (TextArea)

---

### Yêu Cầu G111: Rule-OrgUnit — Đơn Vị

**Rule Type:** `Rule-OrgUnit`
**Nhóm:** Organization & Application
**Mục đích:** Định nghĩa đơn vị (Unit) trong phòng ban.



#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên đơn vị |
| `division` | String | Có | Phòng ban cha |
| `reportingManager` | String | Không | Operator ID của manager |
| `workGroup` | String | Không | Work group liên kết |

#### Mô Tả Màn Hình Designer

**Layout:** Form đơn giản.
- `division` (DivisionPicker — dropdown)
- `name` (Text), `reportingManager` (OperatorPicker), `workGroup` (Text)

---

### Yêu Cầu G112: Rule-Admin-Agent — Background Agent

**Rule Type:** `Rule-Admin-Agent`
**Nhóm:** System Administration
**Mục đích:** Định nghĩa background agent chạy định kỳ (legacy pattern — xem G75 JobScheduler cho phiên bản mới hơn).


![Dev Studio — Danh sách Agent Schedule instances](../../../screenshots/123-agent-schedule-instance-list.png)

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `rulesetName` | String | Có | Ruleset chứa agent |
| `intervalSeconds` | Integer | Có | Khoảng cách giữa các lần chạy (giây) |
| `activity` | String | Có | Activity reference để thực thi |
| `enabled` | Boolean | Có | Bật/tắt agent |
| `nodeClassification` | Array\<String\> | Không | Loại node được phép chạy |
| `maxConcurrent` | Integer | Không | Số instance chạy đồng thời tối đa |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — `rulesetName` (RulesetPicker), `activity` (ActivityPicker), `enabled` (Toggle)
- Tab 2: **Schedule** — `intervalSeconds` (Number + helper text "VD: 3600 = 1 giờ"), `maxConcurrent` (Number)
- Tab 3: **Node** — `nodeClassification` (Multi-select chips: WebUser, BackgroundProcessing, Search)

---

### Yêu Cầu G113: Rule-Admin-PurgeArchive — Purge & Archive

**Rule Type:** `Rule-Admin-PurgeArchive`
**Nhóm:** System Administration
**Mục đích:** Cấu hình purge/archive cho dữ liệu cũ — tự động di chuyển hoặc xóa records quá hạn.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `archiveAgeDays` | Integer | Có | Số ngày trước khi archive |
| `targetStorage` | ENUM(`S3_ARCHIVE`, `DB_ARCHIVE`, `DELETE`) | Có | Đích lưu trữ |
| `purgeCondition` | String | Không | When Rule reference — điều kiện bổ sung |
| `appliesTo` | String | Có | Class áp dụng (VD: `Work-Loan`) |
| `batchSize` | Integer | Không | Số records xử lý mỗi batch. Mặc định 500 |
| `schedule` | String | Không | CRON expression cho lịch chạy |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — `appliesTo` (ClassPicker), `archiveAgeDays` (Number), `targetStorage` (Dropdown)
- Tab 2: **Conditions** — `purgeCondition` (WhenRulePicker), Preview: hiển thị số records sẽ bị ảnh hưởng
- Tab 3: **Schedule** — `schedule` (CRON editor), `batchSize` (Number)

---

### Yêu Cầu G114: Rule-Admin-Email-Account — Email Account

**Rule Type:** `Rule-Admin-Email-Account`
**Nhóm:** System Administration
**Mục đích:** Cấu hình email account (SMTP gửi / IMAP nhận) cho hệ thống.





#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `smtpHost` | String | Có | SMTP server hostname |
| `smtpPort` | Integer | Có | SMTP port (25, 465, 587) |
| `useSSL` | Boolean | Có | Sử dụng SSL/TLS |
| `useTLS` | Boolean | Không | Sử dụng STARTTLS |
| `username` | String | Có | Username đăng nhập |
| `password` | String | Có | Password (encrypted) |
| `fromAddress` | String | Có | Địa chỉ gửi mặc định |
| `fromDisplayName` | String | Không | Tên hiển thị |
| `imapHost` | String | Không | IMAP server (cho nhận email) |
| `imapPort` | Integer | Không | IMAP port |
| `imapFolder` | String | Không | Folder theo dõi (mặc định `INBOX`) |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **SMTP (Gửi)** — `smtpHost` (Text), `smtpPort` (Number), `useSSL`/`useTLS` (Toggles), `username` (Text), `password` (Password input), `fromAddress` (Email input), `fromDisplayName` (Text)
- Tab 2: **IMAP (Nhận)** — `imapHost` (Text), `imapPort` (Number), `imapFolder` (Text)
- Tab 3: **Test** — Nút "Send Test Email" (nhập địa chỉ đích), kết quả: thành công/thất bại + log

---

### Yêu Cầu G115: Rule-Admin-Service-Package — Service Package

**Rule Type:** `Rule-Admin-Service-Package`
**Nhóm:** System Administration
**Mục đích:** Nhóm các Service rules (REST, SOAP, JMS...) thành package — quản lý authentication, versioning, và access control tập trung.






#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên package |
| `requiresAuthentication` | Boolean | Có | Yêu cầu xác thực |
| `accessGroup` | String | Không | Access Group cho unauthenticated requests |
| `version` | String | Không | Phiên bản package |
| `rateLimitPerMinute` | Integer | Không | Giới hạn request/phút |
| `corsAllowedOrigins` | Array\<String\> | Không | CORS allowed origins |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — `name` (Text), `version` (Text), `requiresAuthentication` (Toggle)
- Tab 2: **Security** — `accessGroup` (AccessGroupPicker), `rateLimitPerMinute` (Number), `corsAllowedOrigins` (Tag input — nhập nhiều origins)

---

### Yêu Cầu G116: Rule-UI-Portal — Định Nghĩa Portal

**Rule Type:** `Rule-UI-Portal`
**Nhóm:** Advanced UI
**Mục đích:** Định nghĩa Portal — màn hình chính cho một role (User Portal, Developer Studio, Admin Console).

> **Tham khảo Pega — Portal Instance List & Designer:**

![Dev Studio — Danh sách Portal instances](../../../screenshots/105-portal-instance-list.png)

![Dev Studio — Portal Designer Detail](../../../screenshots/106-portal-designer-detail.png)

*Hình: Portal — Instance List & Designer Detail*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Portal |
| `type` | ENUM(`USER`, `DEVELOPER`, `ADMIN`) | Có | Loại Portal |
| `role` | String | Không | Access Role mặc định |
| `harnessName` | String | Có | Harness rule chứa layout chính |
| `navigationRule` | String | Không | Navigation rule cho menu |
| `themeRef` | String | Không | Theme rule reference |
| `logoUrl` | String | Không | URL logo hiển thị |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — `name` (Text), `type` (Dropdown), `role` (AccessRolePicker)
- Tab 2: **Layout** — `harnessName` (HarnessPicker), `navigationRule` (NavigationPicker)
- Tab 3: **Branding** — `themeRef` (ThemePicker), `logoUrl` (File upload / URL input)
- Tab 4: **Preview** — Hiển thị preview Portal layout

---

### Yêu Cầu G117: Rule-UI-Component — Custom Component

**Rule Type:** `Rule-UI-Component`
**Nhóm:** Advanced UI
**Mục đích:** Đăng ký custom React/Web Component vào hệ thống — cho phép mở rộng UI bằng component tùy chỉnh.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên component |
| `framework` | ENUM(`REACT`, `WEB_COMPONENT`) | Có | Framework |
| `scriptFile` | String | Có | Đường dẫn file JS (Rule-File-Text reference) |
| `cssFile` | String | Không | Đường dẫn file CSS |
| `inputProps` | Array\<PropDef\> | Không | Danh sách input properties |
| `inputProps[].name` | String | Có | Tên prop |
| `inputProps[].type` | ENUM(`STRING`, `NUMBER`, `BOOLEAN`, `OBJECT`, `ARRAY`) | Có | Kiểu dữ liệu |
| `inputProps[].required` | Boolean | Không | Bắt buộc |
| `outputEvents` | Array\<String\> | Không | Danh sách events component phát ra |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — `name` (Text), `framework` (Dropdown), `scriptFile` (FilePicker), `cssFile` (FilePicker)
- Tab 2: **Properties** — Bảng `inputProps`: Name, Type (Dropdown), Required (Checkbox). Nút "Add Property"
- Tab 3: **Events** — Danh sách `outputEvents` (Tag input)
- Tab 4: **Preview** — Render component với sample props

---

### Yêu Cầu G118: Rule-UI-Control — Legacy UI Control

**Rule Type:** `Rule-UI-Control`
**Nhóm:** Advanced UI
**Mục đích:** Định nghĩa legacy UI control (HTML + JS) — dùng cho backward compatibility với controls không phải React.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên control |
| `htmlSource` | String | Có | HTML template source |
| `jsFunction` | String | Không | JavaScript function name |
| `cssClass` | String | Không | CSS class áp dụng |
| `supportedDataTypes` | Array\<String\> | Không | Kiểu dữ liệu hỗ trợ (TEXT, INTEGER, DATE...) |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **HTML** — `htmlSource` (CodeEditor — HTML syntax highlighting)
- Tab 2: **JavaScript** — `jsFunction` (CodeEditor — JS syntax highlighting)
- Tab 3: **Settings** — `cssClass` (Text), `supportedDataTypes` (Multi-select chips)
- Tab 4: **Preview** — Render control với sample data

---

### Yêu Cầu G119: Rule-Message — System Message

**Rule Type:** `Rule-Message`
**Nhóm:** UX & Localization
**Mục đích:** Định nghĩa system message / error message — hỗ trợ đa ngôn ngữ và placeholders.




#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Mã message (VD: `MSG_InvalidPhone`) |
| `category` | ENUM(`ERROR`, `WARNING`, `INFO`, `SUCCESS`) | Có | Loại message |
| `messageText` | String | Có | Nội dung (hỗ trợ placeholders `{1}`, `{2}`, `{3}`) |
| `localizations` | Map\<String, String\> | Không | Bản dịch theo locale (VD: `{"vi_VN": "Số điện thoại không hợp lệ"}`) |

#### Mô Tả Màn Hình Designer

**Layout:** Form đơn giản.
- `name` (Text — readonly sau khi tạo)
- `category` (Dropdown — color coded: ERROR=red, WARNING=orange, INFO=blue, SUCCESS=green)
- `messageText` (TextArea — với placeholder helper: nút chèn `{1}`, `{2}`)
- Section "Localizations": Bảng key-value — Locale (Dropdown), Message Text (TextArea). Nút "Add Language"

---

### Yêu Cầu G120: Rule-UITemplate — Layout Template

**Rule Type:** `Rule-UITemplate`
**Nhóm:** Advanced UI
**Mục đích:** Định nghĩa layout template cho forms — xác định regions (vùng) mà Section có thể đặt content vào.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên template |
| `regions` | Array\<Region\> | Có | Danh sách vùng |
| `regions[].name` | String | Có | Tên vùng (VD: `header`, `main`, `sidebar`) |
| `regions[].gridArea` | String | Có | CSS grid area name |
| `cssGridTemplate` | String | Có | CSS grid-template-areas (VD: `"header header" "main sidebar"`) |
| `cssGridColumns` | String | Không | CSS grid-template-columns (VD: `3fr 1fr`) |
| `cssGridRows` | String | Không | CSS grid-template-rows |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Visual Editor** — Grid editor kéo thả: hiển thị grid layout, kéo thả regions vào ô. Tự động sinh `cssGridTemplate`
- Tab 2: **Code** — Hiển thị CSS grid code (editable)
- Tab 3: **Preview** — Render template với placeholder content trong mỗi region

---

### Yêu Cầu G121: Rule-Deployment-Pipeline — CI/CD Pipeline

**Rule Type:** `Rule-Deployment-Pipeline`
**Nhóm:** DevOps & Agile Studio
**Mục đích:** Định nghĩa CI/CD pipeline — các stages triển khai từ DEV đến PROD.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên pipeline |
| `stages` | Array\<PipelineStage\> | Có | Danh sách stages |
| `stages[].name` | String | Có | Tên stage (VD: `DEV`, `QA`, `UAT`, `PROD`) |
| `stages[].autoPromote` | Boolean | Có | Tự động promote sang stage tiếp theo |
| `stages[].approvers` | Array\<String\> | Không | Danh sách approver (bắt buộc nếu `autoPromote` = false) |
| `stages[].preDeployActivity` | String | Không | Activity chạy trước deploy |
| `stages[].postDeployActivity` | String | Không | Activity chạy sau deploy |
| `notificationOnFailure` | String | Không | Email/Slack webhook khi fail |

#### Mô Tả Màn Hình Designer

**Layout:** Visual Pipeline Editor.
- Hiển thị stages dạng cột ngang (giống Kanban), mỗi cột là một stage
- Mỗi stage card: Name, Auto-promote toggle, Approvers list (nếu manual)
- Nút "Add Stage" ở cuối
- Drag-and-drop sắp xếp thứ tự stages
- Panel chi tiết khi click vào stage: pre/post deploy activities, notification config

---

### Yêu Cầu G122: Rule-Deployment-Profile — Deployment Profile

**Rule Type:** `Rule-Deployment-Profile`
**Nhóm:** DevOps & Agile Studio
**Mục đích:** Deployment profile — chỉ định repository, products, và cấu hình triển khai.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên profile |
| `repositoryId` | String | Có | Repository đích |
| `includedProducts` | Array\<String\> | Có | Danh sách Product (RAP) rules |
| `targetSystem` | String | Không | Target system reference |
| `deploymentMode` | ENUM(`FULL`, `INCREMENTAL`) | Không | Chế độ deploy |

#### Mô Tả Màn Hình Designer

**Layout:** Form.
- `name` (Text), `repositoryId` (Dropdown — danh sách repositories)
- `includedProducts` (Multi-select ProductPicker)
- `targetSystem` (SystemPicker), `deploymentMode` (Radio: Full / Incremental)

---

### Yêu Cầu G123: Rule-Admin-AgileStudio — Agile Project Config

**Rule Type:** `Rule-Admin-AgileStudio`
**Nhóm:** DevOps & Agile Studio
**Mục đích:** Cấu hình Agile project management — sprint duration, project prefix, backlog settings.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên project |
| `projectPrefix` | String | Có | Prefix cho stories/bugs (VD: `BPM`) |
| `sprintDurationWeeks` | Integer | Có | Thời lượng sprint (tuần) |
| `defaultPriority` | ENUM(`LOW`, `MEDIUM`, `HIGH`, `CRITICAL`) | Không | Mức ưu tiên mặc định |
| `boardColumns` | Array\<String\> | Không | Cột trên Kanban board |

#### Mô Tả Màn Hình Designer

**Layout:** Form.
- `name` (Text), `projectPrefix` (Text — uppercase only)
- `sprintDurationWeeks` (Number — 1-4), `defaultPriority` (Dropdown)
- `boardColumns` (Ordered tag input — mặc định: To Do, In Progress, Review, Done)

---

### Yêu Cầu G124: Rule-RuleTest-Suite — Test Suite

**Rule Type:** `Rule-RuleTest-Suite`
**Nhóm:** Testing & QA
**Mục đích:** Nhóm nhiều test cases thành suite — chạy batch và báo cáo kết quả tổng hợp.




#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên test suite |
| `testCases` | Array\<String\> | Có | Danh sách Rule-RuleTest-Case references |
| `runInParallel` | Boolean | Không | Chạy song song. Mặc định `false` |
| `stopOnFirstFailure` | Boolean | Không | Dừng khi gặp failure đầu tiên |
| `tags` | Array\<String\> | Không | Tags phân loại (VD: `smoke`, `regression`) |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Test Cases** — Multi-select TestCasePicker. Hiển thị danh sách với checkbox. Nút "Add Test Case"
- Tab 2: **Settings** — `runInParallel` (Toggle), `stopOnFirstFailure` (Toggle), `tags` (Tag input)
- Tab 3: **Run** — Nút "Run All". Progress bar. Results summary: Passed/Failed/Skipped counts. Chi tiết từng test case: status, duration, error message

---

### Yêu Cầu G125: Rule-Admin-Release — Release Management

**Rule Type:** `Rule-Admin-Release`
**Nhóm:** DevOps & Agile Studio
**Mục đích:** Quản lý release — target date, scope (epics/stories), và trạng thái release.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên release (VD: `Release 2.1`) |
| `targetDate` | Date | Có | Ngày target release |
| `scope` | Array\<String\> | Không | Danh sách epics/stories |
| `status` | ENUM(`PLANNING`, `IN_PROGRESS`, `TESTING`, `RELEASED`, `CANCELLED`) | Có | Trạng thái |
| `releaseNotes` | String | Không | Ghi chú release (Rich text) |
| `deploymentProfileRef` | String | Không | Deployment Profile reference |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — `name` (Text), `targetDate` (DatePicker), `status` (Dropdown — color coded)
- Tab 2: **Scope** — Multi-select story/epic picker. Hiển thị progress: % stories completed
- Tab 3: **Release Notes** — `releaseNotes` (Rich Text Editor)
- Tab 4: **Deploy** — `deploymentProfileRef` (ProfilePicker). Nút "Deploy to Next Stage"
