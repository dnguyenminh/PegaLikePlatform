# Rule-Declare-Pages — Data Pages (Data Virtualization)

## Requirements

### Yêu Cầu A4: Nhóm 3 — Core Data Model (3 Rule Types)

**User Story:** Là một Data Architect, tôi muốn định nghĩa mô hình dữ liệu bằng metadata, để quản lý class hierarchy và property definitions một cách linh hoạt.

> **Tham khảo Pega — Class Instance List & Definition:**
![Class Definition — Tab General hiển thị: Class Name, Description, Class Type, Directed Inheritance, Pattern Inheritance](../../../screenshots/22-class-definition-general.png)

> **Tham khảo Pega — Property Instance List & Editor:**
![Property Editor — Rule "ReportingDeadline" hiển thị: Property Name, Applies To, Data Type, UI Control, Max Length, Default Value](../../../screenshots/24-property-editor.png)

> **Tham khảo Pega — Data Page Instance List & Designer:**
![Data Page Designer — Rule "D_ReportingPeriodList" hiển thị: Structure (Page/Page List), Object Class, Scope (Thread/Requestor/Node), Refresh Strategy, và Data Source configuration](../../../screenshots/26-data-page-designer.png)

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-Class` — Khai báo thực thể với className, classType (ABSTRACT, CONCRETE, DATA, CASE, EMBED, CODE), inheritsFrom, directedInheritance, keys, và description.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-Property` — Trường dữ liệu với propertyName, appliesTo, dataType (TEXT, INTEGER, DECIMAL, BOOLEAN, DATE, DATETIME, PAGE, PAGE_LIST, PAGE_GROUP, IDENTIFIER, PASSWORD, BINARY), uiControl, tableType, maxLength, và defaultValue.
3. THE BPM_Platform SHALL hỗ trợ `Rule-Declare-Pages` — Data Virtualization (Data Pages) với structure (PAGE, PAGE_LIST), objectClass, scope (THREAD, REQUESTOR, NODE), refreshStrategy, và dataSource (REST_CONNECTOR, ACTIVITY, REPORT_DEFINITION).

---

### Yêu Cầu D9: Bước 9 — Thiết Lập Integration Connectors

**User Story:** Là một Integration Developer, tôi muốn cấu hình kết nối tới hệ thống bên ngoài, để tích hợp dữ liệu và dịch vụ vào quy trình.

#### Tiêu Chí Chấp Nhận

1. THE Integration_Hub SHALL hỗ trợ tạo REST Connector với: URL, method, authentication profile, request/response mapping.
2. THE Integration_Hub SHALL hỗ trợ tạo SQL Connector với: database reference, SQL statements (browse, save, list, delete).
3. THE Integration_Hub SHALL hỗ trợ tạo Kafka Connector với: topic, cluster, key property, message data transform.
4. WHEN Connector được tạo, THE Integration_Hub SHALL yêu cầu test connection trước khi cho phép sử dụng trong Flow.
5. THE BPM_Platform SHALL hỗ trợ tạo Data Page (Rule-Declare-Pages) để cache dữ liệu từ Connector với refresh strategy (RELOAD_IF_OLDER_THAN, RELOAD_ONCE, MANUAL).

---

### Yêu Cầu G3: Rule-Declare-Pages — Data Page

**Rule Type:** `Rule-Declare-Pages`
**Nhóm:** Core Data Model
**Mục đích:** Định nghĩa Data Page — lớp truy cập dữ liệu có cache (Data Virtualization). Data Page tự động load dữ liệu từ nguồn (REST, SQL, Activity, Report) và cache theo chính sách cấu hình.

> **Tham khảo Pega — Data Page Instance List & Designer (tất cả tabs):**
![Data Page Designer — Tab Definition hiển thị: Structure (Page/Page List), Object Class, Scope, Data Source configuration](../../../screenshots/G-EXT-010-data-page-definition-tab.png)
![Data Page Designer — Tab Security hiển thị: Access control settings](../../../screenshots/G-EXT-012-data-page-security-tab.png)
![Data Page Designer — Tab Pages & Classes hiển thị: Data context configuration](../../../screenshots/G-EXT-014-data-page-pages-classes-tab.png)

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `pageStructure` | ENUM(`PAGE`, `PAGE_LIST`) | Có | Cấu trúc: single page hoặc list |
| `objectType` | String | Có | Class của data page (VD: `Data-Customer`) |
| `dataSource` | Object | Có | Nguồn dữ liệu |
| `dataSource.type` | ENUM(`CONNECTOR`, `DATA_TRANSFORM`, `ACTIVITY`, `REPORT_DEFINITION`, `LOOKUP`) | Có | Loại nguồn |
| `dataSource.ruleName` | String | Có | Tên rule nguồn (VD: connector name, activity name) |
| `dataSource.parameters` | Array\<Param\> | Không | Tham số truyền vào nguồn |
| `dataSource.parameters[].name` | String | Có | Tên tham số |
| `dataSource.parameters[].value` | String | Có | Giá trị hoặc property reference |
| `dataSource.parameters[].required` | Boolean | Có | Bắt buộc |
| `cachePolicy` | Object | Có | Chính sách cache |
| `cachePolicy.scope` | ENUM(`THREAD`, `REQUESTOR`, `NODE`, `CLUSTER`) | Có | Phạm vi cache |
| `cachePolicy.ttlSeconds` | Integer | Không | Thời gian sống (giây) |
| `cachePolicy.reloadOnAccess` | Boolean | Có | Tự động reload khi truy cập sau TTL |
| `cachePolicy.reloadOnSave` | Boolean | Có | Reload khi case save |
| `accessMode` | ENUM(`READ_ONLY`, `EDITABLE`) | Có | Chế độ truy cập |
| `refreshStrategy` | ENUM(`RELOAD_IF_OLDER`, `RELOAD_ONCE`, `NO_CACHE`) | Có | Chiến lược refresh |
| `parameters` | Array\<PageParam\> | Không | Tham số đầu vào của Data Page |
| `parameters[].name` | String | Có | Tên tham số |
| `parameters[].dataType` | String | Có | Kiểu dữ liệu |
| `parameters[].required` | Boolean | Có | Bắt buộc |
| `parameters[].defaultValue` | String | Không | Giá trị mặc định |
| `editDataTransform` | String | Không | Data Transform dùng khi save (cho EDITABLE mode) |
| `description` | String | Không | Mô tả |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Cấu trúc, object type, data source
- Tab 2: **Parameters** — Tham số đầu vào
- Tab 3: **Load Management** — Cache policy, refresh strategy
- Tab 4: **Test** — Test data page với tham số mẫu

**Layout Chi Tiết:**

**Tab Definition:**
- Section "Page Structure": `pageStructure` (Radio: Page / Page List), `objectType` (RuleReference picker — chỉ Data- classes)
- Section "Data Source": `dataSource.type` (Dropdown), `dataSource.ruleName` (RuleReference picker — filter theo type đã chọn)
- Section "Source Parameters": Bảng inline editable — Name, Value (PropertyPicker hoặc Text), Required
- Section "Edit Mode": `accessMode` (Radio: Read Only / Editable), `editDataTransform` (RuleReference picker — chỉ hiện khi Editable)

**Tab Parameters:**
- Bảng parameters: Name, Data Type (Dropdown), Required (Toggle), Default Value (Text)
- Nút "+ Add Parameter"
- Mỗi parameter có nút Delete

**Tab Load Management:**
- Section "Cache Scope": `cachePolicy.scope` (Dropdown với tooltip giải thích mỗi scope)
- Section "TTL": `cachePolicy.ttlSeconds` (Number input với slider), `cachePolicy.reloadOnAccess` (Toggle), `cachePolicy.reloadOnSave` (Toggle)
- Section "Refresh Strategy": `refreshStrategy` (Radio group)
- Diagram minh họa cache lifecycle bên phải

**Tab Test:**
- Form nhập tham số test
- Nút "Load Data" — gọi API test data page
- Panel kết quả hiển thị JSON response (JSON viewer collapsible)
- Hiển thị thời gian load, cache status

**Validation Rules:**
- `objectType` phải là class tồn tại và thuộc nhóm Data- hoặc Code-
- `dataSource.ruleName` phải tồn tại và match với `dataSource.type`
- `cachePolicy.ttlSeconds` ≥ 0 (0 = no cache)
- `editDataTransform` bắt buộc khi `accessMode` = EDITABLE

---

### O5: Rule-Declare-Pages — Data Page (Production-Ready)

**Rule Type:** `Rule-Declare-Pages`
**Nhóm:** Data Virtualization
**Pega Equivalent:** `Rule-Declare-Pages` (Records > Data Model > Data Page)
**API Endpoint:** `GET/POST/PUT/DELETE /api/rules/Rule-Declare-Pages/{id}`
**React Component:** `<DataPageDesigner />`
**Route:** `/studio/rule/Rule-Declare-Pages/{id}`

#### O5-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Declare-Pages",
  "pageStructure": "PAGE_LIST",
  "objectType": "Data-Customer",
  "description": "",
  "dataSource": {
    "type": "CONNECTOR",
    "ruleName": "GetCustomerListREST",
    "ruleClass": "Data-Customer",
    "parameters": [
      { "name": "Status", "value": ".pyStatusWork", "required": true, "dataType": "TEXT" }
    ],
    "postProcessDataTransform": null,
    "preProcessActivity": null
  },
  "cachePolicy": {
    "scope": "NODE",
    "ttlSeconds": 3600,
    "maxEntries": 10000,
    "reloadOnAccess": true,
    "reloadOnSave": false,
    "evictionPolicy": "LRU"
  },
  "accessMode": "READ_ONLY",
  "refreshStrategy": "RELOAD_IF_OLDER",
  "parameters": [
    { "name": "CustomerType", "dataType": "TEXT", "required": false, "defaultValue": "ALL" }
  ],
  "editDataTransform": null,
  "saveActivity": null,
  "security": {
    "accessWhenRule": null,
    "requireAuthentication": true
  },
  "monitoring": {
    "trackLoadTime": true,
    "alertOnSlowLoad": true,
    "slowLoadThresholdMs": 5000
  },
  "pxObjClass": "Rule-Declare-Pages"
}
```

**Bảng Properties Chi Tiết:**

| # | Property | Kiểu | Bắt Buộc | Mặc Định | Pega Field | Mô Tả |
|---|----------|------|----------|----------|------------|-------|
| 1 | `pageStructure` | ENUM(`PAGE`, `PAGE_LIST`) | Có | — | `pyPageStructure` | Single page hoặc list |
| 2 | `objectType` | String | Có | — | `pyObjectType` | Class (Data-/Code-) |
| 3 | `description` | String | Không | `""` | `pyDescription` | Mô tả |
| 4 | `dataSource.type` | ENUM(`CONNECTOR`, `DATA_TRANSFORM`, `ACTIVITY`, `REPORT_DEFINITION`, `LOOKUP`) | Có | — | `pySourceType` | Loại nguồn |
| 5 | `dataSource.ruleName` | String | Có | — | `pySourceName` | Tên rule nguồn |
| 6 | `dataSource.ruleClass` | String | Không | — | `pySourceClass` | Class của rule nguồn |
| 7 | `dataSource.parameters` | Array | Không | `[]` | — | Tham số truyền vào nguồn |
| 8 | `dataSource.postProcessDataTransform` | String | Không | `null` | — | Data Transform sau khi load |
| 9 | `dataSource.preProcessActivity` | String | Không | `null` | — | Activity trước khi load |
| 10 | `cachePolicy.scope` | ENUM(`THREAD`, `REQUESTOR`, `NODE`, `CLUSTER`) | Có | `NODE` | `pyCacheScope` | Phạm vi cache |
| 11 | `cachePolicy.ttlSeconds` | Integer | Không | `3600` | `pyTTL` | TTL (0 = no cache) |
| 12 | `cachePolicy.maxEntries` | Integer | Không | `10000` | — | Max entries trong cache |
| 13 | `cachePolicy.reloadOnAccess` | Boolean | Có | `true` | — | Reload khi truy cập sau TTL |
| 14 | `cachePolicy.reloadOnSave` | Boolean | Có | `false` | — | Reload khi case save |
| 15 | `cachePolicy.evictionPolicy` | ENUM(`LRU`, `LFU`, `FIFO`) | Không | `LRU` | — | Chính sách eviction |
| 16 | `accessMode` | ENUM(`READ_ONLY`, `EDITABLE`) | Có | `READ_ONLY` | `pyAccessMode` | Chế độ truy cập |
| 17 | `refreshStrategy` | ENUM(`RELOAD_IF_OLDER`, `RELOAD_ONCE`, `NO_CACHE`) | Có | `RELOAD_IF_OLDER` | — | Chiến lược refresh |
| 18 | `parameters` | Array | Không | `[]` | — | Tham số đầu vào Data Page |
| 19 | `editDataTransform` | String | Không | `null` | — | DT khi save (EDITABLE) |
| 20 | `saveActivity` | String | Không | `null` | — | Activity khi save |
| 21 | `security.accessWhenRule` | String | Không | `null` | — | When rule kiểm tra quyền |
| 22 | `security.requireAuthentication` | Boolean | Có | `true` | — | Yêu cầu đăng nhập |
| 23 | `monitoring.trackLoadTime` | Boolean | Có | `true` | — | Theo dõi thời gian load |
| 24 | `monitoring.alertOnSlowLoad` | Boolean | Có | `true` | — | Cảnh báo load chậm |
| 25 | `monitoring.slowLoadThresholdMs` | Integer | Không | `5000` | — | Ngưỡng cảnh báo (ms) |

#### O5-B: Designer Screen — Tab-by-Tab Layout

**Tổng quan:** 6 tabs.

**Tab 1: Definition**
- Section "Page Structure":
  - `pageStructure` (Radio với icon: 📄 Page / 📋 Page List)
  - `objectType` (ClassPicker — filter: Data-, Code- classes)
  - `description` (TextArea)
- Section "Data Source":
  - `dataSource.type` (Dropdown với icon: 🔌 Connector, 🔄 Data Transform, ⚙️ Activity, 📊 Report, 🔍 Lookup)
  - `dataSource.ruleName` (RuleReference picker — filter theo type đã chọn)
  - `dataSource.ruleClass` (ClassPicker — auto-fill từ rule)
  - Link "Open Source Rule" (new tab)
- Section "Source Parameters":
  - Bảng inline editable: Name, Value (PropertyPicker hoặc Text), Required (Toggle), Data Type
  - Nút "+ Add Parameter"
- Section "Processing":
  - `dataSource.preProcessActivity` (RuleReference → Activities)
  - `dataSource.postProcessDataTransform` (RuleReference → Data Transforms)
- Section "Edit Mode":
  - `accessMode` (Radio: 🔒 Read Only / ✏️ Editable)
  - Khi Editable: `editDataTransform` (RuleReference), `saveActivity` (RuleReference)

**Tab 2: Parameters**
- Bảng: Name, Data Type (Dropdown), Required (Toggle), Default Value (Text)
- Nút "+ Add Parameter"
- Info box: "Parameters cho phép truyền giá trị khi load Data Page. VD: D_CustomerList.pxResults sẽ filter theo CustomerType parameter"

**Tab 3: Load Management**
- Section "Cache Scope":
  - `cachePolicy.scope` (Dropdown với tooltip mỗi option):
    - THREAD: "Cache trong thread hiện tại — mất khi thread kết thúc"
    - REQUESTOR: "Cache trong session user — mất khi logout"
    - NODE: "Cache trên JVM node — chia sẻ giữa users trên cùng node"
    - CLUSTER: "Cache phân tán — chia sẻ giữa tất cả nodes"
- Section "TTL & Refresh":
  - `cachePolicy.ttlSeconds` (Number input + slider, label: "Time to Live")
  - Quick buttons: "1 min", "5 min", "1 hour", "1 day", "No cache"
  - `refreshStrategy` (Radio: Reload If Older / Reload Once / No Cache)
  - `cachePolicy.reloadOnAccess` (Toggle), `cachePolicy.reloadOnSave` (Toggle)
- Section "Capacity":
  - `cachePolicy.maxEntries` (Number), `cachePolicy.evictionPolicy` (Dropdown: LRU/LFU/FIFO)
- Section "Monitoring":
  - `monitoring.trackLoadTime` (Toggle), `monitoring.alertOnSlowLoad` (Toggle)
  - `monitoring.slowLoadThresholdMs` (Number, label: "Slow Load Threshold (ms)")
- Visual diagram bên phải: Cache lifecycle flow (Load → Cache → TTL Expire → Reload)

**Tab 4: Security**
- `security.requireAuthentication` (Toggle)
- `security.accessWhenRule` (RuleReference → When Rules)
- Info: "Nếu When Rule trả về false, Data Page trả về empty result"

**Tab 5: Test**
- Form nhập parameter values (dynamic theo parameters đã định nghĩa)
- Nút "Load Data" (primary)
- Result panel:
  - JSON viewer (collapsible tree) hiển thị response
  - Metadata bar: Load Time (ms), Cache Status (HIT/MISS), Record Count, Source Type
  - Nút "Refresh" (force reload), "Clear Cache"
- Error panel (nếu lỗi): Error message, Stack trace (collapsible)

**Tab 6: History** — Shared component

#### O5-C: Validation Rules

1. `objectType` phải là class tồn tại, thuộc nhóm Data- hoặc Code-
2. `dataSource.ruleName` phải tồn tại và match với `dataSource.type`
3. `cachePolicy.ttlSeconds` ≥ 0
4. `editDataTransform` bắt buộc khi `accessMode` = EDITABLE
5. `cachePolicy.maxEntries` > 0 khi scope ≠ THREAD
6. Parameters name phải unique

---

## Design

# Rule-Declare-Pages — Data Pages (Data Virtualization)

> Extracted from design.md §24. Module: `pega-data`

## Rule Type
- `rule_type`: `Rule-Declare-Pages`
- `applies_to`: any class

## Java Records (from conventions)

```java
public record DataPageDefinition(
    UUID id, String pageName,       // "D_CustomerList", "D_LookupCountry"
    String dataTypeName,
    PageStructure structure,        // SINGLE, LIST
    DataSourceConfig source,
    RefreshStrategy refresh,
    PageScope scope                 // THREAD, REQUESTOR, NODE
) {}

public enum PageStructure { SINGLE, LIST }
public enum PageScope { THREAD, REQUESTOR, NODE }

public sealed interface DataSourceConfig permits
    ConnectorSource, ActivitySource, ReportSource, LookupSource {
    record ConnectorSource(String connectorId, Map<String, String> params) implements DataSourceConfig {}
    record ActivitySource(String activityName, Map<String, String> params) implements DataSourceConfig {}
    record ReportSource(String reportId) implements DataSourceConfig {}
    record LookupSource(String tableName, Map<String, String> filterCriteria) implements DataSourceConfig {}
}

public sealed interface RefreshStrategy permits NoRefresh, TimedRefresh, OnInputChange {
    record NoRefresh() implements RefreshStrategy {}
    record TimedRefresh(int intervalSeconds) implements RefreshStrategy {}
    record OnInputChange(List<String> watchedProperties) implements RefreshStrategy {}
}
```

## Clipboard Integration
- `pyWorkPage` always contains current case data
- Data Pages (prefix `D_`) loaded lazy, cached per scope
- All property access in expressions resolves via Clipboard

## Designer Screen
- Page name input (D_ prefix enforced)
- Structure toggle (Single/List)
- Data source config (Connector/Activity/Report/Lookup)
- Refresh strategy config
- Scope selector
- Test panel: load data page, view results


---

## Cross-Rule Interactions

### Outbound (This Rule Calls)

| Target Rule | Source Type | Data Flow | Error Handling |
|-------------|-----------|-----------|----------------|
| **Connector REST/SQL** | sourceType=CONNECTOR | Connector executes, response mapped to DataPage structure (PAGE or PAGE_LIST). | Connector fails → DataPage returns empty. Warning logged. Fallback to cache if available. |
| **Activity** | sourceType=ACTIVITY | Activity executes with DataPage parameters. Activity populates clipboard page. | Activity FAIL → DataPage empty. |
| **Report Definition** | sourceType=REPORT | Report query executes against case_instances/assignments. Results as PAGE_LIST. | Report error → empty list. |
| **DataTransform** | post-load transform | After source loads data, DT enriches/transforms the page. | DT error → original data returned without enrichment. |

### Inbound (Called By)

| Caller | When | Context |
|--------|------|---------|
| **Section** (Dropdown) | Field renders with dataSource=D_xxx | DataPage loaded lazily when dropdown opens. Options populated from PAGE_LIST. |
| **Activity** (Page-Load) | Step executes Page-Load | DataPage loaded into clipboard. Scope determines cache behavior. |
| **Flow** (LoadDataPageShape) | Shape executes in flow | Explicit load during flow execution. |
| **Strategy** (DataImport) | Strategy evaluation starts | Candidate list loaded from DataPage for NBA scoring. |

### Cache Behavior

| Strategy | Behavior | Use Case |
|----------|----------|----------|
| RELOAD_ONCE | Load once per scope lifetime. Never refreshes. | Static reference data (countries, currencies). |
| RELOAD_ON_INTERVAL | Refresh after N seconds since last load. | Semi-static data (product catalog, exchange rates). |
| NO_CACHE | Always call source. No caching. | Real-time data (account balance, stock price). |

| Scope | Lifetime | Shared |
|-------|----------|--------|
| THREAD | Single request | No — each request loads fresh. |
| REQUESTOR | User session | Yes — shared across requests in same session. |
| NODE | Server JVM | Yes — shared across all users on same server. |

### Performance
- NODE scope + RELOAD_ONCE = hot cache for reference data (fastest)
- Parameterized DataPages cache per unique parameter combination
- GIN index on JSONB enables efficient DataPage query
- Lazy loading: DataPage not loaded until first access

### E2E Test Coverage
- `features/cross-rule/datapage-sources.feature` — 6 scenarios
- Per-spec tests: `features/cross-rule-per-spec/rule-declare-pages-cross-rule.feature`
