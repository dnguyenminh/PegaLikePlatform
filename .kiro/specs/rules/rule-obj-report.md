# Rule-Obj-Report — Report Definition & Dashboard

## Requirements

### Yêu Cầu A9: Nhóm 8 — Reporting & Analytics (1 Rule Type)

**User Story:** Là một Business Analyst, tôi muốn định nghĩa báo cáo bằng metadata, để tạo report mà không cần viết SQL thủ công.

> **Tham khảo Pega — Report Definition Instance List & Designer:**
![Report Definition Designer — Rule "pyDefaultSummaryReport" hiển thị Query tab với: Edit columns, Edit filters, Sorting, Max rows](../../../screenshots/43-report-definition-designer.png)

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-Report-Definition` — Định nghĩa báo cáo với appliesTo, columns (property, heading), summaries (property, function: COUNT/SUM/AVG/MIN/MAX), filters (logicString, conditions), sorting (property, direction), và maxRows.

---

### Yêu Cầu C10: Report Designer

**User Story:** Là một Business Analyst, tôi muốn có màn hình thiết kế báo cáo trực quan, để tạo report bằng cách chọn columns, filters, và summaries mà không cần viết SQL.

#### Tiêu Chí Chấp Nhận

1. THE Report_Designer SHALL có 4 tab: Columns (chọn property hiển thị), Filters (điều kiện lọc), Sorting (sắp xếp), và Preview (xem trước kết quả).
2. WHEN tab Columns được chọn, THE Report_Designer SHALL hiển thị danh sách properties của class với checkbox để chọn, heading text, và summary function (COUNT, SUM, AVG, MIN, MAX).
3. WHEN tab Filters được chọn, THE Report_Designer SHALL hiển thị filter builder với logic string (A AND B OR C) và conditions (property, operator, value).
4. THE Report_Designer SHALL hỗ trợ preview với dữ liệu thực từ database (giới hạn 100 rows).
5. THE Report_Designer SHALL lưu thành JSON payload tương thích với `Rule-Obj-Report-Definition` schema.

---

## Design

# Rule-Obj-Report — Report Definition & Dashboard

> Extracted from design.md §4 (reporting). Module: `pega-reporting`

## Rule Type
- `rule_type`: `Rule-Obj-Report`
- `applies_to`: `Work-*` or `Assign-*` classes

## Java Records (from conventions)

```java
public record ReportDefinition(
    UUID id, String reportName, String description,
    ReportCategory category, String targetCaseTypeId,
    String appliesTo, QueryMode queryMode,
    List<ReportColumn> columns, List<ReportFilter> filters,
    List<ReportSort> sortBy, List<ReportGroupBy> groupBy,
    List<ReportAggregate> aggregates,
    int pageSize, int version, String status
) {}

public enum ReportCategory { CASE, ASSIGNMENT, AUDIT, CUSTOM }
public enum QueryMode { OPTIMIZED, STANDARD }

public record ReportColumn(String columnId, String propertyPath, String label,
    ColumnType columnType, String expression, int width, boolean visible) {}
public record ReportFilter(String propertyPath, ComparisonOperator operator,
    String defaultValue, boolean userEditable) {}
```

## Query Modes

| Mode | Description | Performance |
|------|-------------|-------------|
| OPTIMIZED | Only exposed columns (status, assigned_to, etc.) | Fast, uses indexes |
| STANDARD | Can query JSONB properties | Slower, needs GIN index |

## Built-in Reports
- My Worklist, My Workbaskets, Open Cases
- SLA Dashboard, Case Throughput, Assignment Turnaround

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/v1/reports/{name}/execute` | Execute report |

## Export Formats
- CSV (sync ≤10K rows, async >10K)
- PDF (wkhtmltopdf / Flying Saucer)
- Excel (Apache POI)

## Designer Screen
- Report Builder: drag-drop columns from Data Model
- Filter builder: property, operator, value
- Preview with live data
- Dashboard Designer: grid layout, widget config, chart types


---

## Cross-Rule Interactions

### Outbound
| Target | Mechanism |
|--------|-----------|
| **Property** | Query columns reference case/assignment properties |
| **Class** | appliesTo determines data source table |

### Inbound
| Caller | When |
|--------|------|
| **DataPage** (sourceType=REPORT) | Report as data source for DataPage |
| **Dashboard** | Widget data source |
| **Activity** | Report execution step |

### Query Modes
- OPTIMIZED: only exposed columns (status, assigned_to, urgency) — uses indexes
- STANDARD: JSONB properties via `case_data->>'path'` — needs GIN index

### Error Handling
- Invalid column reference → query error, empty result
- JSONB path not found → null value in result

### E2E Coverage
- `features/cross-rule/datapage-sources.feature`

### E2E Test Coverage
- Per-spec tests: `features/cross-rule-per-spec/rule-obj-report-cross-rule.feature`
