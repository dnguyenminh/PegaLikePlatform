# Rule-Obj-Mapping — Integration Mapping & Parsing

## Requirements

### Yêu Cầu A15: Nhóm 14 — Integration Mapping & Databases (2 Rule Types)

**User Story:** Là một Integration Developer, tôi muốn định nghĩa mapping dữ liệu và truy vấn database ngoài bằng metadata, để tích hợp với hệ thống legacy.

> **Tham khảo Pega — Connect SQL & Parse XML:**
![Parse XML Instance List — Danh sách các Parse XML rules](../../../screenshots/222-parse-xml-instance-list.png)

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Connect-SQL` — Thao tác cơ sở dữ liệu ngoài với database reference, className, và sqlStatements (browse, save, list, delete) với parameter binding.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Parse-XML` — Trích xuất dữ liệu từ XML với rootElementName và mappings (xpath → mapTo property).

---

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

### Yêu Cầu A26: Nhóm 25-26 — Integration Mapping & Parsing (6 Rule Types)

**User Story:** Là một Integration Developer, tôi muốn định nghĩa mapping và parsing cho nhiều định dạng dữ liệu, để chuyển đổi dữ liệu giữa hệ thống nội bộ và bên ngoài.

> **Tham khảo Pega — Mapping & Parsing Rules:**
![Parse Delimited Instance List — Danh sách các Parse Delimited rules](../../../screenshots/219-parse-delimited-instance-list.png)
![Parse XML Instance List — Danh sách các Parse XML rules](../../../screenshots/222-parse-xml-instance-list.png)

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ 3 loại Map: `Rule-Map-Structured` (fixed-length record), `Rule-Map-XML` (XML generation), `Rule-Map-JSON` (JSON serialization với mappingDirection: CLIPBOARD_TO_JSON hoặc JSON_TO_CLIPBOARD).
2. THE BPM_Platform SHALL hỗ trợ 3 loại Parse: `Rule-Parse-Structured` (fixed-length parsing), `Rule-Parse-JSON` (JSON deserialization), `Rule-Parse-Excel` (Excel import với templateFile và mappingRow).
3. FOR ALL Rule-Map-JSON và Rule-Parse-JSON, serialize rồi deserialize SHALL tạo ra dữ liệu tương đương trên Clipboard (round-trip property).

---

## Design

# Rule-Obj-Mapping — Integration Mapping & Parsing Rules

> Extracted from design.md §30 (A26). Module: `pega-integration`

## Rule Types (6 mapping + 4 parsing)
- `Rule-Map-Structured` — Fixed-length record mapping
- `Rule-Map-XML` — XML ↔ Clipboard mapping
- `Rule-Map-JSON` — JSON ↔ Clipboard mapping
- `Rule-Parse-Structured` — Fixed-length record parsing
- `Rule-Parse-Delimited` — CSV/delimited file parsing
- `Rule-Parse-JSON` — JSON parsing
- `Rule-Parse-Excel` — Excel file parsing

## JSONB Content Schemas

```java
public record MapStructuredContent(String recordFormat, int recordLength, List<FixedFieldDef> fields) {}
public record FixedFieldDef(int startPos, int length, String mapToProperty, String dataType) {}

public record MapXmlContent(String rootElement, String namespace,
    List<XmlFieldMapping> mappings, String direction) {}
// direction: CLIPBOARD_TO_XML, XML_TO_CLIPBOARD
public record XmlFieldMapping(String xpath, String mapToProperty) {}

public record MapJsonContent(String mappingDirection, List<JsonFieldMapping> mappings) {}
public record JsonFieldMapping(String jsonPath, String clipboardProperty) {}

public record ParseDelimitedContent(String delimiter, String escapeCharacter, String quoteCharacter,
    List<FieldMapping> fields, boolean hasHeaderRow) {}
public record FieldMapping(int index, String mapToProperty, String dataType) {}

public record ParseStructuredContent(String recordFormat, int recordLength, List<FixedFieldDef> parseFields) {}
public record ParseJsonContent(String rootPath, List<JsonFieldMapping> mappings) {}

public record ParseExcelContent(String templateFile, int headerRow, int dataStartRow,
    List<ExcelColumnMapping> columns) {}
public record ExcelColumnMapping(int columnIndex, String columnName, String mapToProperty, String dataType) {}
```

## Designer Screen
- Mapping editor: source ↔ target field mapping (drag-drop)
- Parse config: delimiter, encoding, header row
- Preview: sample input → parsed output


---

## Cross-Rule Interactions

### Outbound
- _(leaf rule — transforms data format only)_

### Inbound
| Caller | When |
|--------|------|
| **Connector** | Request/response mapping (JSON, XML, CSV, Excel) |
| **DataPage** | Post-load mapping |
| **Activity** | Parse step (Parse-JSON, Parse-XML, Parse-Delimited) |

### Mapping Types
- Map-JSON / Parse-JSON: clipboard ↔ JSON
- Map-XML / Parse-XML: clipboard ↔ XML (XPath)
- Parse-Delimited: CSV with field mapping
- Parse-Excel: spreadsheet with column mapping
- Map-Structured: fixed-length record format

### Error Handling
- Parse error → MappingException, partial data may be written
- Missing field → null value mapped
- Type mismatch → conversion attempted, error logged

### E2E Coverage
- `features/cross-rule/integration-chain.feature`

### E2E Test Coverage
- Per-spec tests: `features/cross-rule-per-spec/rule-obj-mapping-cross-rule.feature`
