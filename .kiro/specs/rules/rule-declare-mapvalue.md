# Rule-Declare-MapValue — Map Value (Lookup Table)

## Requirements

### Yêu Cầu A20: Nhóm 19 — Advanced Decision & Campaign (2 Rule Types)

**User Story:** Là một Business Analyst, tôi muốn định nghĩa ma trận quyết định và chiến lược Next Best Action bằng metadata, để tối ưu hóa quyết định nghiệp vụ.

> **Tham khảo Pega — Strategy & Decision Data:**
![Decision Data Instance List — Danh sách các Decision Data rules](../../../screenshots/192-decision-data-instance-list.png)

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-MapValue` — Ma trận ra quyết định 1D/2D với rowInput, colInput, matrix (key-value nested), và default value.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Decision-Strategy` — Chiến lược NBA (Next Best Action) với appliesTo, nodes (PropositionData, Filter, Prioritization, ScoreCard), connections, và expression-based prioritization.

---

### Yêu Cầu D7: Bước 7 — Định Nghĩa Business Rules

**User Story:** Là một Business Analyst, tôi muốn định nghĩa business rules (Decision Tables, When Rules, Expressions), để tách biệt logic nghiệp vụ khỏi luồng xử lý.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ tạo Decision Table cho các quyết định dạng bảng (ví dụ: xác định mức rủi ro dựa trên credit score và loan amount).
2. THE BPM_Platform SHALL hỗ trợ tạo When Rule cho các điều kiện Boolean (ví dụ: IsVipCustomer, IsHighValueLoan).
3. THE BPM_Platform SHALL hỗ trợ tạo Declare Expression cho các tính toán tự động (ví dụ: TotalPrice = Quantity × UnitPrice).
4. THE BPM_Platform SHALL hỗ trợ tạo Map Value cho ma trận quyết định 1D/2D (ví dụ: lãi suất theo mức rủi ro và kỳ hạn).
5. WHEN Decision Table/When Rule được tham chiếu trong Flow, THE BPM_Platform SHALL validate rằng Rule tồn tại và áp dụng cho đúng class.

---

### Yêu Cầu G12: Rule-Obj-MapValue — Map Value

**Rule Type:** `Rule-Obj-MapValue`
**Nhóm:** Decision & Logic
**Mục đích:** Định nghĩa bảng ánh xạ giá trị đơn giản (lookup table). Dùng cho mapping 1-1 giữa giá trị đầu vào và đầu ra — đơn giản hơn Decision Table, phù hợp cho code tables, status mapping, category mapping.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `keyProperty` | String | Có | Property đầu vào (key) |
| `valueProperty` | String | Có | Property đầu ra (value) |
| `keyDataType` | String | Có | Kiểu dữ liệu key |
| `valueDataType` | String | Có | Kiểu dữ liệu value |
| `entries` | Array\<MapEntry\> | Có | Danh sách entries |
| `entries[].key` | String | Có | Giá trị key |
| `entries[].value` | String | Có | Giá trị value |
| `entries[].label` | String | Không | Nhãn hiển thị |
| `defaultValue` | String | Không | Giá trị mặc định khi không tìm thấy key |
| `caseSensitive` | Boolean | Có | So sánh key có phân biệt hoa/thường |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Mapping** — Bảng ánh xạ (giao diện chính)
- Tab 2: **Test** — Test mapping

**Layout Chi Tiết:**

**Tab Mapping (giao diện chính):**
- Section "Configuration": `keyProperty` (PropertyPicker), `valueProperty` (PropertyPicker), `caseSensitive` (Toggle), `defaultValue` (Text input)
- **Bảng mapping** spreadsheet-style:
  - Header: Key | Value | Label
  - Inline editable cells
  - Nút "+ Add Entry"
  - Nút "Import from CSV" — upload CSV file
  - Nút "Export to CSV"
  - Drag-drop reorder
  - Bulk delete (checkbox + Delete selected)
- Search/filter bar phía trên bảng

**Tab Test:**
- Input: Key value (Text input)
- Nút "Lookup"
- Output: Matched value, hoặc default value (với indicator)

**Validation Rules:**
- Phải có ít nhất 1 entry
- Key values phải unique (không trùng lặp)
- Key/Value data types phải consistent

---

## Design

# Rule-Declare-MapValue — Map Value (Lookup Table)

> Extracted from design.md §23 (G12). Module: `pega-decision`

## Rule Type
- `rule_type`: `Rule-Declare-MapValue`
- `applies_to`: any class

## JSONB Content Schema

```java
public record MapValueContent(
    String keyProperty, String valueProperty,
    String keyDataType, String valueDataType,
    List<MapEntry> entries, String defaultValue, boolean caseSensitive
) {}

public record MapEntry(String key, String value, String label) {}
```

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/v1/decisions/mapvalue/{name}/evaluate` | Lookup value |

## Designer Screen
- Two-column table: key → value
- Add/remove entries
- Default value input
- Case sensitivity toggle


---

## Cross-Rule Interactions

### Outbound
- _(leaf rule — simple key→value lookup)_

### Inbound
| Caller | When |
|--------|------|
| **Activity** | Lookup step — resolve code to display value |
| **DataTransform** | Value mapping in SET action |
| **Section** | Display mapping for coded values |

### Lookup Behavior
- Input key matched against entries → return mapped value
- No match → return defaultValue
- Case-sensitive option available

### E2E Coverage
- `features/cross-rule/decision-composition.feature`

### E2E Test Coverage
- Per-spec tests: `features/cross-rule-per-spec/rule-declare-mapvalue-cross-rule.feature`
