# Data Model & Property System Conventions

Các quy tắc bắt buộc áp dụng khi làm việc với module `pega-data`, dựa trên mô hình Data Model của Pega Infinity '25. Kiro phải tuân thủ tuyệt đối khi sinh code.

## 1. Core Concepts

Pega Data Model quản lý cấu trúc dữ liệu nghiệp vụ. Mọi dữ liệu trong case đều được mô tả bởi **Data Type** và **Property** definitions, cho phép thay đổi schema mà không cần database migration.

## 2. Data Type Definition

### 2.1. Entity `DataTypeDefinition`
Mô tả cấu trúc một loại dữ liệu (tương đương Pega Data Type / Class).

```java
record DataTypeDefinition(
    UUID id,
    String typeName,            // VD: "Customer", "Address", "OrderItem"
    String namespace,           // VD: "MyApp-Data-Customer"
    DataTypeCategory category,  // CASE, DATA, WORK, SYSTEM
    UUID parentTypeId,          // FK → DataTypeDefinition cha (inheritance, nullable)
    List<PropertyDefinition> properties,
    DataStorageMode storageMode,
    String description,
    int version,
    String status               // DRAFT, ACTIVE, DEPRECATED
) {}

enum DataTypeCategory { CASE, DATA, WORK, SYSTEM }
enum DataStorageMode { EMBEDDED, SAVABLE, EXTERNAL }
```

### 2.2. Storage Modes

| Mode | Mô tả | Pega tương đương |
|------|-------|------------------|
| `EMBEDDED` | Lưu inline trong case_data JSONB (không có bảng riêng) | Embedded Data Page |
| `SAVABLE` | Có bảng riêng, tham chiếu bằng ID. Tồn tại độc lập với case | Savable Data Page |
| `EXTERNAL` | Dữ liệu từ hệ thống ngoài, chỉ cache tạm | External Data Source |

## 3. Property Definition

### 3.1. Property Types

```java
record PropertyDefinition(
    String propertyName,        // VD: "FirstName", "TotalAmount"
    String displayLabel,        // VD: "First Name", "Total Amount"
    PropertyType type,
    PropertyMode mode,          // SINGLE, LIST, GROUP, PAGE, PAGE_LIST
    boolean required,
    String defaultValue,        // nullable
    String referenceTypeId,     // FK → DataTypeDefinition (cho PAGE/PAGE_LIST)
    ValidationRule validation,  // nullable
    String description
) {}

enum PropertyType {
    TEXT, INTEGER, DECIMAL, BOOLEAN, DATE, DATETIME, TIME,
    PICKLIST, IDENTIFIER, PHONE, EMAIL, URL,
    TEXT_AREA, RICH_TEXT, ATTACHMENT,
    EMBEDDED_DATA, DATA_REFERENCE
}

enum PropertyMode {
    SINGLE,         // giá trị đơn: .Customer.Name
    LIST,           // danh sách giá trị đơn: .Tags(1), .Tags(2)
    GROUP,          // nhóm properties (embedded object): .Address.Street
    PAGE,           // tham chiếu đến 1 Data Type instance: .Customer (single page)
    PAGE_LIST       // danh sách Data Type instances: .OrderItems(1), .OrderItems(2)
}
```

### 3.2. Validation Rules

```java
sealed interface ValidationRule permits
    RequiredRule, RangeRule, PatternRule, LengthRule, CustomRule {

    record RequiredRule(String message) implements ValidationRule {}
    record RangeRule(String min, String max, String message) implements ValidationRule {}
    record PatternRule(String regex, String message) implements ValidationRule {}
    record LengthRule(int minLength, int maxLength, String message) implements ValidationRule {}
    record CustomRule(String whenRuleId, String message) implements ValidationRule {}
}
```

## 4. Data Transform

Chuyển đổi dữ liệu giữa các Data Types hoặc khởi tạo giá trị mặc định (tương đương Pega Data Transform rule).

```java
record DataTransformDefinition(
    UUID id,
    String transformName,
    String sourceTypeName,      // nullable (có thể không cần source)
    String targetTypeName,
    List<TransformAction> actions,
    int version,
    String status
) {}

sealed interface TransformAction permits
    SetAction, AppendAction, RemoveAction, ApplyTransformAction, ConditionalAction {

    record SetAction(
        String targetPath,      // VD: ".Customer.FullName"
        String sourceExpression // VD: ".FirstName + ' ' + .LastName" hoặc literal
    ) implements TransformAction {}

    record AppendAction(
        String targetListPath,  // VD: ".OrderItems"
        String sourceExpression
    ) implements TransformAction {}

    record RemoveAction(
        String targetPath
    ) implements TransformAction {}

    record ApplyTransformAction(
        String transformId      // FK → DataTransformDefinition khác (nested)
    ) implements TransformAction {}

    record ConditionalAction(
        String whenExpression,
        List<TransformAction> thenActions,
        List<TransformAction> elseActions   // nullable
    ) implements TransformAction {}
}
```

## 5. Data Page (Runtime Data Access)

Data Page là cơ chế cache và truy xuất dữ liệu tại runtime (tương đương Pega Data Page / D_ page).

```java
record DataPageDefinition(
    UUID id,
    String pageName,            // VD: "D_CustomerList", "D_LookupCountry"
    String dataTypeName,        // Data Type trả về
    PageStructure structure,    // SINGLE hoặc LIST
    DataSourceConfig source,    // cách lấy dữ liệu
    RefreshStrategy refresh,    // khi nào reload
    PageScope scope             // THREAD, REQUESTOR, NODE
) {}

enum PageStructure { SINGLE, LIST }
enum PageScope { THREAD, REQUESTOR, NODE }

sealed interface DataSourceConfig permits
    ConnectorSource, ActivitySource, ReportSource, LookupSource {

    record ConnectorSource(String connectorId, Map<String, String> params) implements DataSourceConfig {}
    record ActivitySource(String activityName, Map<String, String> params) implements DataSourceConfig {}
    record ReportSource(String reportId) implements DataSourceConfig {}
    record LookupSource(String tableName, Map<String, String> filterCriteria) implements DataSourceConfig {}
}

sealed interface RefreshStrategy permits NoRefresh, TimedRefresh, OnInputChange {
    record NoRefresh() implements RefreshStrategy {}
    record TimedRefresh(int intervalSeconds) implements RefreshStrategy {}
    record OnInputChange(List<String> watchedProperties) implements RefreshStrategy {}
}
```

## 6. Clipboard (Runtime Data Container)

Clipboard là bộ nhớ runtime chứa tất cả dữ liệu đang làm việc của một session (tương đương Pega Clipboard).

```java
record ClipboardPage(
    String pageName,            // VD: "pyWorkPage", "D_CustomerList"
    String dataTypeName,
    Map<String, Object> properties,     // flat key-value
    List<ClipboardPage> embeddedPages,  // nested pages
    PageStatus status           // VALID, INVALID, EMPTY
) {}
```

Quy tắc:
- `pyWorkPage` luôn chứa case data hiện tại.
- Data Pages (prefix `D_`) được load lazy và cache theo scope.
- Mọi property access trong expressions đều resolve qua Clipboard.

## 7. Data Persistence

| Entity | Storage | Mô tả |
|--------|---------|-------|
| `DataTypeDefinition` | Table + JSONB | Metadata columns + `properties` as JSONB |
| `DataTransformDefinition` | Table + JSONB | Metadata columns + `actions` as JSONB |
| `DataPageDefinition` | Table + JSONB | Metadata columns + `source`, `refresh` as JSONB |
| `DeclareTriggerDefinition` | Table + JSONB | Metadata + `actions` as JSONB |
| `DeclareIndexDefinition` | Table + JSONB | Metadata + `indexedProperties` as JSONB |
| Runtime Clipboard | In-memory | Chỉ tồn tại trong session, không persist |
| Savable Data instances | Separate tables | Mỗi SAVABLE DataType có bảng riêng |

## 7a. Declare Trigger

Declare Trigger tự động fire khi một data instance được save hoặc delete (tương đương Pega Declare Trigger rule). Dùng để đồng bộ dữ liệu, gọi integration, hoặc cập nhật related objects.

```java
record DeclareTriggerDefinition(
    UUID id,
    String triggerName,
    String rulesetName,
    int rulesetVersion,
    String targetClassName,         // class/data type mà trigger gắn vào
    TriggerEvent triggerEvent,      // SAVE, DELETE
    TriggerTiming timing,           // BEFORE, AFTER
    List<TriggerAction> actions,    // danh sách actions thực thi
    String whenCondition,           // nullable — When Rule ID (chỉ fire khi condition = true)
    String status                   // DRAFT, ACTIVE, DEPRECATED
) {}

enum TriggerEvent { SAVE, DELETE }
enum TriggerTiming { BEFORE, AFTER }

sealed interface TriggerAction permits
    RunActivityAction, RunDataTransformAction, SetPropertyAction {

    record RunActivityAction(String activityName, Map<String, String> params) implements TriggerAction {}
    record RunDataTransformAction(String dataTransformId) implements TriggerAction {}
    record SetPropertyAction(String propertyPath, String valueExpression) implements TriggerAction {}
}
```

Quy tắc:
- `BEFORE` triggers chạy **trước** khi commit — có thể modify data hoặc cancel operation.
- `AFTER` triggers chạy **sau** khi commit — dùng cho side effects (notification, sync).
- Triggers chạy trong cùng transaction với operation gốc (BEFORE) hoặc trong transaction riêng (AFTER).

## 7b. Declare Index

Declare Index tự động maintain index entries khi data thay đổi (tương đương Pega Declare Index rule). Dùng để tạo searchable index cho JSONB properties mà không cần exposed columns.

```java
record DeclareIndexDefinition(
    UUID id,
    String indexName,
    String rulesetName,
    int rulesetVersion,
    String targetClassName,         // class/data type được index
    List<IndexedProperty> indexedProperties,
    String whenCondition,           // nullable — chỉ index khi condition = true
    String status                   // DRAFT, ACTIVE, DEPRECATED
) {}

record IndexedProperty(
    String propertyPath,            // VD: ".Customer.Email"
    String indexKey,                 // key trong index table
    IndexType indexType             // EXACT, PREFIX, FULL_TEXT
) {}

enum IndexType { EXACT, PREFIX, FULL_TEXT }
```

Quy tắc:
- Khi instance được save → engine tự động cập nhật index entries.
- Khi instance bị delete → engine tự động xóa index entries.
- Index entries lưu trong bảng riêng `declare_index_entries` (key-value lookup).

### 7b.1. Events bổ sung

| Event | Khi nào |
|-------|---------|
| `data.trigger.fired` | Declare Trigger fire |
| `data.index.updated` | Declare Index cập nhật entries |

## 8. Events phát ra

| Event | Khi nào |
|-------|---------|
| `data.type.created` | DataType mới được tạo |
| `data.type.updated` | DataType được cập nhật |
| `data.transform.executed` | Data Transform chạy xong |
| `data.page.loaded` | Data Page được load/refresh |
| `data.property.changed` | Property value thay đổi (trigger Declare Expressions) |

## 9. Data Designer UI

### 9.1. Data Type Editor
- Hiển thị dạng **bảng properties**: Name, Type, Mode, Required, Default Value.
- Hỗ trợ nested types (click vào PAGE/PAGE_LIST property → mở Data Type con).
- Nút "Add Property", "Add Data Type".

### 9.2. Data Transform Editor
- Hiển thị dạng **danh sách actions** (step-by-step).
- Mỗi action hiển thị: Target ← Source/Expression.
- Hỗ trợ drag-drop sắp xếp, conditional blocks (if/else).

### 9.3. Data Page Editor
- Form cấu hình: Page Name, Data Type, Structure, Source, Refresh Strategy.
- Nút "Test" để preview data load.
