# Reporting & BI Conventions

Các quy tắc bắt buộc áp dụng khi làm việc với module `pega-reporting`, dựa trên mô hình Reporting của Pega Infinity '25. Kiro phải tuân thủ tuyệt đối khi sinh code.

## 1. Core Concepts

Pega Reporting cung cấp khả năng truy vấn, tổng hợp và hiển thị dữ liệu case/assignment dưới dạng báo cáo và dashboard. Có 2 loại chính:
- **Report Definition**: Truy vấn dữ liệu từ case instances, assignments, audit history.
- **Dashboard**: Tổng hợp nhiều widgets (charts, tables, KPIs) trên một màn hình.

## 2. Report Definition Schema

```java
record ReportDefinition(
    UUID id,
    String reportName,
    String description,
    ReportCategory category,        // CASE, ASSIGNMENT, AUDIT, CUSTOM
    String targetCaseTypeId,        // nullable — filter theo case type
    List<ReportColumn> columns,
    List<ReportFilter> filters,
    List<ReportSort> sortBy,
    List<ReportGroupBy> groupBy,
    List<ReportAggregate> aggregates,
    int pageSize,                   // default 20
    int version,
    String status                   // DRAFT, ACTIVE, DEPRECATED
) {}

enum ReportCategory { CASE, ASSIGNMENT, AUDIT, CUSTOM }
```

### 2.1. Report Columns

```java
record ReportColumn(
    String columnId,
    String propertyPath,        // VD: ".Customer.Name", "@case.status", "@case.created_at"
    String label,
    ColumnType columnType,      // PROPERTY, COMPUTED, AGGREGATE
    String expression,          // nullable — cho COMPUTED columns
    int width,                  // percentage
    boolean visible             // có hiển thị hay chỉ dùng cho filter/sort
) {}

enum ColumnType { PROPERTY, COMPUTED, AGGREGATE }
```

### 2.2. Filters & Sorting

```java
record ReportFilter(
    String propertyPath,
    ComparisonOperator operator,    // reuse từ pega-decision
    String defaultValue,            // nullable
    boolean userEditable            // user có thể thay đổi filter khi xem report
) {}

record ReportSort(
    String propertyPath,
    SortDirection direction
) {}

record ReportGroupBy(
    String propertyPath,
    GroupFunction function          // NONE, DATE_YEAR, DATE_MONTH, DATE_WEEK, DATE_DAY
) {}

record ReportAggregate(
    String columnId,
    AggregateFunction function      // COUNT, SUM, AVG, MIN, MAX
) {}

enum SortDirection { ASC, DESC }
enum GroupFunction { NONE, DATE_YEAR, DATE_MONTH, DATE_WEEK, DATE_DAY }
enum AggregateFunction { COUNT, SUM, AVG, MIN, MAX }
```

## 3. Dashboard Definition

```java
record DashboardDefinition(
    UUID id,
    String dashboardName,
    String description,
    List<DashboardWidget> widgets,
    DashboardLayout layout,         // GRID hoặc FREEFORM
    List<String> roleAccess,        // roles được xem dashboard
    int version,
    String status
) {}

record DashboardWidget(
    String widgetId,
    String title,
    WidgetType widgetType,
    String reportId,                // FK → ReportDefinition
    WidgetConfig config,
    GridPosition position           // vị trí trên grid
) {}

enum WidgetType { TABLE, BAR_CHART, LINE_CHART, PIE_CHART, DONUT_CHART, KPI_CARD, HEATMAP }

record WidgetConfig(
    String xAxis,                   // propertyPath cho trục X (charts)
    String yAxis,                   // propertyPath cho trục Y (charts)
    String colorBy,                 // propertyPath để phân màu (nullable)
    int maxItems,                   // giới hạn items hiển thị
    String drillDownReportId        // nullable — click vào widget → mở report chi tiết
) {}

record GridPosition(
    int row, int col,
    int rowSpan, int colSpan        // kích thước widget trên grid
) {}

enum DashboardLayout { GRID, FREEFORM }
```

## 4. Built-in Reports (Mặc định)

Platform phải cung cấp sẵn các report sau:

| Report | Mô tả |
|--------|-------|
| My Worklist | Assignments gán cho user hiện tại |
| My Workbaskets | Assignments trong work queues của user |
| Open Cases | Tất cả cases đang mở (filter theo case type) |
| SLA Dashboard | Cases sắp/đã vượt deadline |
| Case Throughput | Số cases resolved theo thời gian |
| Assignment Turnaround | Thời gian trung bình xử lý assignment |

## 5. Query Engine

### 5.1. Class-Based Query Model
Pega reports luôn query dựa trên **class** (Data Type / Case Type). Mỗi report có `appliesTo` class xác định nguồn dữ liệu:
- `Work-` classes → query bảng `case_instances` (cases đang chạy/đã resolved).
- `Assign-` classes → query bảng `assignments`.
- `History-` classes → query bảng `case_history`.
- `Data-` classes → query bảng riêng của SAVABLE Data Types.

```java
record ReportDefinition(
    // ... existing fields ...
    String appliesTo,               // class name — xác định bảng/nguồn query
    QueryMode queryMode             // OPTIMIZED, STANDARD
) {}

enum QueryMode { OPTIMIZED, STANDARD }
```

### 5.2. Optimized vs Standard Queries

| Mode | Mô tả | Khi nào dùng |
|------|-------|-------------|
| `OPTIMIZED` | Chỉ query trên **exposed columns** (status, assigned_to, work_queue, urgency, current_stage, created_at, updated_at). Nhanh, dùng index. | Worklist, Workbasket, Dashboard, high-volume reports |
| `STANDARD` | Có thể query cả **JSONB properties** trong `case_data` bằng PostgreSQL JSONB operators (`->`, `->>`, `@>`). Chậm hơn, cần GIN index. | Ad-hoc reports, search by business data |

Quy tắc:
- **Mặc định dùng OPTIMIZED** — chỉ cho phép filter/sort trên exposed columns.
- **STANDARD mode** yêu cầu: property phải có GIN index hoặc Declare Index entry.
- Report Builder UI hiển thị warning khi user chọn JSONB property trong OPTIMIZED mode.
- Với STANDARD queries, engine sinh PostgreSQL JSONB path expressions: `case_data->>'Customer'->>'Name'`.

Report queries chạy trên **exposed columns** của `case_instances` và `assignments` tables (KHÔNG query trực tiếp JSONB cho performance trong OPTIMIZED mode):
- `status`, `assigned_to`, `work_queue`, `urgency`, `current_stage`, `created_at`, `updated_at`
- Với JSONB properties (STANDARD mode), chỉ hỗ trợ query nếu đã được index (GIN index trên `case_data`).

## 6. Data Persistence

| Entity | Storage | Mô tả |
|--------|---------|-------|
| `ReportDefinition` | Table + JSONB | Metadata + `columns`, `filters`, `aggregates` as JSONB |
| `DashboardDefinition` | Table + JSONB | Metadata + `widgets` as JSONB |

## 7. Events phát ra

| Event | Khi nào |
|-------|---------|
| `report.executed` | Report được chạy |
| `report.exported` | Report được export (CSV/PDF) |
| `dashboard.viewed` | Dashboard được mở |

## 8. Reporting UI

### 8.1. Report Viewer
- Hiển thị dạng **data table** với pagination, sort, filter.
- Toolbar: Export CSV, Export PDF, Refresh, Edit Filters.
- Click vào row → navigate đến Case detail.

### 8.2. Report Builder
- Drag-drop columns từ Data Model.
- Filter builder: chọn property, operator, value.
- Preview kết quả realtime.

### 8.3. Dashboard Designer
- Grid layout editor: kéo thả widgets, resize.
- Widget config panel: chọn report, chart type, axes.
- Preview mode với live data.

## 9. Report Export

### 9.1. Export Formats

```java
sealed interface ExportConfig permits CsvExport, PdfExport, ExcelExport {

    record CsvExport(
        String delimiter,           // default ","
        String encoding,            // default "UTF-8"
        boolean includeHeaders      // default true
    ) implements ExportConfig {}

    record PdfExport(
        String orientation,         // PORTRAIT, LANDSCAPE
        String paperSize,           // A4, LETTER
        boolean includePageNumbers,
        String headerTemplate,      // nullable — HTML header
        String footerTemplate       // nullable — HTML footer
    ) implements ExportConfig {}

    record ExcelExport(
        String sheetName,           // default = report name
        boolean includeFilters,     // include filter summary row
        boolean autoSizeColumns     // auto-fit column widths
    ) implements ExportConfig {}
}
```

### 9.2. Quy tắc
- Export chạy **async** cho reports lớn (> 10,000 rows) — tạo background job, notify khi hoàn thành.
- Export nhỏ (≤ 10,000 rows) chạy **sync** — trả file trực tiếp trong response.
- Mỗi export tạo audit entry (`report.exported` event).
- PDF export dùng HTML template rendering → PDF conversion (wkhtmltopdf hoặc Flying Saucer).
- Excel export dùng Apache POI hoặc tương đương.
