## PHẦN H: CLIPBOARD & DATA VIRTUALIZATION

> **Mục đích:** Phần này đặc tả cơ chế Clipboard (bộ nhớ phiên làm việc) và Data Virtualization (Data Pages) — hai thành phần cốt lõi quản lý dữ liệu runtime trong BPM Platform. Clipboard sử dụng ScopedValue (Java 21) để truyền context an toàn qua Virtual Threads. Data Pages cung cấp lớp cache thông minh cho dữ liệu tham chiếu.

### Yêu Cầu H1: Clipboard Architecture — Bộ Nhớ Phiên Làm Việc

**User Story:** Là một Platform Developer, tôi muốn hệ thống cung cấp Clipboard làm bộ nhớ phiên làm việc trong mỗi request, để các Rule (Activity, Data Transform, Flow) có thể đọc/ghi dữ liệu tạm thời mà không cần truyền tham số qua từng lớp.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL triển khai Clipboard dưới dạng `ScopedValue<ClipboardContext>` (Java 21 Preview) để truyền context an toàn qua Virtual Threads.
2. THE Clipboard SHALL lưu trữ dữ liệu dạng cây phân cấp: `Page` (node gốc) → `PageGroup` / `PageList` → `Property` (leaf), tương đương cấu trúc JSON lồng nhau.
3. THE Clipboard SHALL hỗ trợ 3 loại Page chính:
   - `Primary Page` — Page chính của Case đang xử lý (VD: `pyWorkPage`)
   - `Data Page` — Page chứa dữ liệu tham chiếu có cache (VD: `D_CustomerList`)
   - `Temporary Page` — Page tạm tạo bởi Activity hoặc Data Transform
4. WHEN một HTTP request bắt đầu, THE BPM_Platform SHALL khởi tạo ClipboardContext mới với `ScopedValue.where()` và bind vào Virtual Thread hiện tại.
5. WHEN HTTP request kết thúc, THE BPM_Platform SHALL tự động giải phóng ClipboardContext — không cần cleanup thủ công nhờ ScopedValue lifecycle.
6. THE Clipboard SHALL hỗ trợ đọc/ghi property bằng dot-notation path: `pyWorkPage.Customer.Address.City`.
7. IF một property path không tồn tại khi đọc, THEN THE Clipboard SHALL trả về `Optional.empty()` thay vì throw exception.
8. THE Clipboard SHALL hỗ trợ PageList operations: `add()`, `remove(index)`, `get(index)`, `size()`, `stream()`.
9. THE Clipboard SHALL hỗ trợ PageGroup operations: `put(key, page)`, `get(key)`, `remove(key)`, `keys()`.

#### Cấu Trúc ClipboardContext

```
ClipboardContext (ScopedValue-bound)
├── primaryPage: Map<String, Object>          ← pyWorkPage (Case data)
├── dataPages: Map<String, DataPageEntry>     ← D_CustomerList, D_BranchList...
├── tempPages: Map<String, Map<String, Object>> ← Temporary pages
├── operatorContext: OperatorInfo              ← Current user info
├── requestContext: RequestInfo               ← Request metadata
└── parameterPage: Map<String, Object>        ← Input parameters
```

### Yêu Cầu H2: Clipboard Property Access — Đọc/Ghi Dữ Liệu

**User Story:** Là một Rule Developer, tôi muốn đọc/ghi property trên Clipboard bằng dot-notation path, để các Rule có thể thao tác dữ liệu một cách nhất quán.

#### Tiêu Chí Chấp Nhận

1. THE Clipboard SHALL hỗ trợ đọc property bằng method `getValue(String path)` trả về `Optional<Object>`.
2. THE Clipboard SHALL hỗ trợ ghi property bằng method `setValue(String path, Object value)` — tự động tạo intermediate nodes nếu chưa tồn tại.
3. THE Clipboard SHALL hỗ trợ xóa property bằng method `removeValue(String path)`.
4. THE Clipboard SHALL hỗ trợ kiểm tra tồn tại bằng method `hasValue(String path)` trả về `boolean`.
5. WHEN path chứa index (VD: `Customer.Addresses(1).City`), THE Clipboard SHALL truy cập phần tử trong PageList theo index (1-based).
6. WHEN path chứa key (VD: `Customer.Phones(Mobile).Number`), THE Clipboard SHALL truy cập phần tử trong PageGroup theo key.
7. THE Clipboard SHALL hỗ trợ type-safe getters: `getString(path)`, `getInteger(path)`, `getDecimal(path)`, `getBoolean(path)`, `getDateTime(path)`.
8. IF type conversion thất bại, THEN THE Clipboard SHALL throw `ClipboardTypeConversionException` với message mô tả rõ path, expected type, và actual type.

### Yêu Cầu H3: Data Page — Data Virtualization Layer

**User Story:** Là một Application Developer, tôi muốn Data Pages cung cấp lớp truy cập dữ liệu có cache, để giảm số lần gọi database/API và tăng hiệu năng.

#### Tiêu Chí Chấp Nhận

1. THE Data_Page SHALL được định nghĩa bằng Rule Type `Rule-Declare-Pages` (xem G3) với các thuộc tính: `name`, `scope`, `dataSource`, `refreshStrategy`, `ttl`.
2. THE Data_Page SHALL hỗ trợ 3 scope levels:
   - `THREAD` — Cache trong phạm vi request hiện tại (trên Clipboard)
   - `NODE` — Cache trong phạm vi JVM instance (Caffeine cache)
   - `CLUSTER` — Cache chia sẻ giữa các nodes (Redis hoặc PostgreSQL)
3. THE Data_Page SHALL hỗ trợ 4 loại data source:
   - `ACTIVITY` — Gọi Activity để load dữ liệu
   - `DATA_TRANSFORM` — Gọi Data Transform để tạo dữ liệu
   - `CONNECTOR` — Gọi Connector (REST, SQL, Kafka) để fetch dữ liệu
   - `REPORT_DEFINITION` — Chạy Report query để load dữ liệu
4. WHEN Data Page được truy cập lần đầu, THE BPM_Platform SHALL tự động gọi data source để load dữ liệu (lazy loading).
5. WHEN Data Page đã có cache và chưa hết TTL, THE BPM_Platform SHALL trả về dữ liệu từ cache mà không gọi lại data source.
6. THE Data_Page SHALL hỗ trợ refresh strategies: `RELOAD_ONCE` (load 1 lần, không refresh), `RELOAD_ON_INTERVAL` (refresh theo TTL), `RELOAD_ON_TRIGGER` (refresh khi nhận event).
7. WHEN Data Page có scope `NODE`, THE BPM_Platform SHALL sử dụng Caffeine cache với configurable TTL (mặc định 10 phút).
8. THE Data_Page SHALL hỗ trợ parameterized loading: `D_CustomerById` nhận tham số `customerId` và cache theo key `{pageName}:{paramHash}`.

### Yêu Cầu H4: Data Flow Giữa Các Page — Page Copying & Merging

**User Story:** Là một Rule Developer, tôi muốn copy và merge dữ liệu giữa các Page trên Clipboard, để Data Transform và Activity có thể tổng hợp dữ liệu từ nhiều nguồn.

#### Tiêu Chí Chấp Nhận

1. THE Clipboard SHALL hỗ trợ `copyPage(sourcePath, targetPath)` — deep copy toàn bộ Page từ source sang target.
2. THE Clipboard SHALL hỗ trợ `mergePage(sourcePath, targetPath, MergeStrategy)` với 3 strategies:
   - `OVERWRITE` — Ghi đè target bằng source
   - `APPEND` — Thêm properties từ source vào target (không ghi đè existing)
   - `DEEP_MERGE` — Merge đệ quy, ưu tiên source cho conflicts
3. WHEN copy/merge Page chứa PageList, THE Clipboard SHALL copy toàn bộ elements trong list.
4. THE Clipboard SHALL hỗ trợ `adoptPage(pageName, externalData)` — import dữ liệu từ JSON/Map bên ngoài vào Clipboard dưới dạng Page mới.
5. THE Clipboard SHALL phát event `clipboard.page.updated` qua EventBus khi một Page được cập nhật, để các Declare Expression có thể recalculate.

### Yêu Cầu H5: Clipboard Serialization — Lưu Trữ & Khôi Phục

**User Story:** Là một Platform Developer, tôi muốn serialize/deserialize Clipboard data sang JSON, để lưu trữ case data vào PostgreSQL JSONB và khôi phục khi cần.

#### Tiêu Chí Chấp Nhận

1. THE Clipboard SHALL hỗ trợ `serializePage(pageName)` trả về `String` (JSON).
2. THE Clipboard SHALL hỗ trợ `deserializePage(pageName, jsonString)` để khôi phục Page từ JSON.
3. FOR ALL valid Page objects, serializing rồi deserializing SHALL tạo ra Page tương đương với Page gốc (round-trip property).
4. THE Clipboard SHALL sử dụng Jackson ObjectMapper với cấu hình: `FAIL_ON_UNKNOWN_PROPERTIES = false`, `WRITE_DATES_AS_TIMESTAMPS = false`, date format `ISO-8601`.
5. WHEN serialize Page chứa circular references, THE Clipboard SHALL detect và throw `ClipboardSerializationException` thay vì StackOverflow.
6. THE Clipboard SHALL hỗ trợ selective serialization: chỉ serialize các properties được đánh dấu `persistent = true` trong Class definition.

---
