# Rule-Connect-SQL — SQL Connector

## Requirements

### Yêu Cầu A6: Nhóm 5 — Integration Connectors (2 Rule Types cốt lõi + 12 mở rộng)

**User Story:** Là một Integration Architect, tôi muốn định nghĩa kết nối tới hệ thống bên ngoài bằng metadata, để cấu hình tích hợp mà không cần viết code Java cho mỗi endpoint.

> **Tham khảo Pega — Connect REST Designer:**

> **Tham khảo Pega — Integration Connectors mở rộng:**
![Connect SAP Instance List — Danh sách các Connect SAP rules (BAPI call)](../../../screenshots/213-connect-sap-instance-list.png)
![Connect MQ Instance List — Danh sách các Connect MQ rules (IBM MQ)](../../../screenshots/211-connect-mq-instance-list.png)

> **Tham khảo Pega — Records Panel Integration Categories:**
![Dev Studio Records — Nhóm Integration Mapping và Resources mở rộng](../../../screenshots/117-records-integration-all-expanded-top.png)

> **Tham khảo Pega — Service REST Instance List & Designer:**
![Service REST Designer — Hiển thị: Service Package, Version, Method, Primary Page Class, Execution Activity](../../../screenshots/98-service-rest-designer-detail.png)

> **Tham khảo Pega — Map Value Instance List & Designer:**
![Map Value Designer — Ma trận quyết định 1D/2D với mapping values](../../../screenshots/96-map-value-designer-detail.png)

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Connect-REST` — Kết nối REST API với serviceURL, method (GET/POST/PUT/DELETE), authenticationProfile, request mapping (headers, bodyType, mapFrom), response mapping (mapTo, errorHandling với timeout và fallback).
2. THE BPM_Platform SHALL hỗ trợ `Rule-Service-REST` — Expose REST API ra bên ngoài với servicePackage, serviceVersion, serviceName, method, primaryPageClass, executionActivity, và requestHeaders mapping.
3. THE BPM_Platform SHALL hỗ trợ 12 loại Connector mở rộng: `Rule-Connect-SQL` (truy vấn DB ngoài), `Rule-Connect-SAP` (BAPI call), `Rule-Connect-File` (đọc/ghi file), `Rule-Connect-HTTP` (HTTP generic), `Rule-Connect-CMIS` (Content Management), `Rule-Connect-EJB` (Enterprise JavaBeans), `Rule-Connect-Java` (gọi Java class trực tiếp), `Rule-Connect-HBase`, `Rule-Connect-Cassandra`, `Rule-Connect-OData`, `Rule-Connect-JMS` (Java Message Service), `Rule-Connect-MQ` (IBM MQ), `Rule-Connect-dotNet` (gọi .NET assembly), `Rule-Connect-Kafka` (Kafka producer).
4. WHEN một Connector được thực thi, THE BPM_Platform SHALL áp dụng Resilience4j patterns: Circuit Breaker (failureRateThreshold 50%), Retry (maxAttempts 3), và TimeLimiter (timeout 10s) theo cấu hình của từng Connector.

---

### Yêu Cầu A15: Nhóm 14 — Integration Mapping & Databases (2 Rule Types)

**User Story:** Là một Integration Developer, tôi muốn định nghĩa mapping dữ liệu và truy vấn database ngoài bằng metadata, để tích hợp với hệ thống legacy.

> **Tham khảo Pega — Connect SQL & Parse XML:**
![Parse XML Instance List — Danh sách các Parse XML rules](../../../screenshots/222-parse-xml-instance-list.png)

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Connect-SQL` — Thao tác cơ sở dữ liệu ngoài với database reference, className, và sqlStatements (browse, save, list, delete) với parameter binding.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Parse-XML` — Trích xuất dữ liệu từ XML với rootElementName và mappings (xpath → mapTo property).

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

## Design

# Rule-Connect-SQL — SQL Connector

> Extracted from design.md §26 (G25). Module: `pega-integration`

## Rule Type
- `rule_type`: `Rule-Connect-SQL`
- `applies_to`: any class

## JSONB Content Schema

```java
public record SqlConnectorContent(
    String dataSourceName, String sqlTemplate, String parameterMapping,
    String resultMapping, int maxRows, int fetchSize
) {}
```

Inherits `BaseConnectorContent` fields (endpointUrl = JDBC URL, auth, resilience).

## Designer Screen
- Data source selector
- SQL template editor with parameter placeholders
- Parameter mapping (clipboard property → SQL param)
- Result mapping (SQL columns → clipboard properties)
- Max rows / fetch size config
- Test panel: execute query, view results


---

## Cross-Rule Interactions

### Outbound
| Target | Mechanism |
|--------|-----------|
| **Mapping** | resultMapping — map ResultSet columns to clipboard properties |

### Inbound
| Caller | When |
|--------|------|
| **Activity** (Connect-SQL step) | Execute parameterized SQL query |
| **DataPage** (sourceType=CONNECTOR) | Load data from database with caching |
| **Report Definition** | Query source for report execution |

### Error Handling
- SQL syntax error → ConnectorResponse with error, step FAIL
- Connection timeout → retry per config
- No results → empty PageList returned

### Performance
- HikariCP connection pooling (max 20 connections)
- Parameterized queries prevent SQL injection
- fetchSize limits memory for large result sets

### E2E Coverage
- `features/cross-rule/integration-chain.feature`

### E2E Test Coverage
- Per-spec tests: `features/cross-rule-per-spec/rule-connect-sql-cross-rule.feature`
