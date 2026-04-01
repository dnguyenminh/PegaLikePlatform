# Rule-Connect-Kafka — Kafka Connector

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

# Rule-Connect-Kafka — Kafka Connector

> Extracted from design.md §26 (G27). Module: `pega-integration`

## Rule Type
- `rule_type`: `Rule-Connect-Kafka`
- `applies_to`: any class

## JSONB Content Schema

```java
public record KafkaConnectorContent(
    String topic, String keyExpression, String valueSerializer,
    String consumerGroup, String offsetReset
) {}
```

Inherits `BaseConnectorContent` fields (endpointUrl = bootstrap servers).

## Designer Screen
- Topic name input
- Key expression editor
- Serializer selector (JSON, Avro, Protobuf)
- Consumer group config
- Offset reset policy (EARLIEST, LATEST)
- Test panel: produce/consume test messages


---

## Cross-Rule Interactions

### Outbound
- _(Kafka connector publishes messages, no outbound rule calls)_

### Inbound
| Caller | When |
|--------|------|
| **Activity** (Connect-Kafka step) | Publish message to topic |
| **Declare Trigger** | Event publish on case save/delete |
| **Outbox** (Transactional Outbox) | Reliable event delivery |

### Error Handling
- Broker unavailable → retry with backoff, then DLQ
- Serialization error → message rejected, error logged
- Topic not found → connector FAIL

### Performance
- Async publish (fire-and-forget or ack-wait)
- Batch publishing for high throughput
- Key-based partitioning for ordering

### E2E Coverage
- `features/cross-rule/integration-chain.feature`

### E2E Test Coverage
- Per-spec tests: `features/cross-rule-per-spec/rule-connect-kafka-cross-rule.feature`
