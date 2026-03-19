# Technical Knowledge Base: BPM Platform (Pega-inspired)

Tài liệu này cung cấp các hướng dẫn kỹ thuật và chiến lược thực thi cho các module cốt lõi của nền tảng BPM, tận dụng sức mạnh của **Java 21** và hệ sinh thái **JavaScript** hiện đại.

## I. Core Engine Implementation (Java 21)

### 1. Workflow & Case Engine
- **Strategy**: Sử dụng **State Machine pattern** hoặc tích hợp các engine mã nguồn mở bền bỉ.
- **Java 21 Focus**: 
    - Sử dụng **Virtual Threads (Project Loom)** để xử lý hàng triệu phiên quy trình (process instances) đồng thời mà không nghẽn tài nguyên I/O.
    - Dùng **Pattern Matching for Switch** để xử lý các loại Case Type và Status Transitions một cách tường minh và an toàn về kiểu.
- **Persistence**: Lưu trữ trạng thái Case (BLOB/JSON) trong PostgreSQL hoặc MongoDB để hỗ trợ schema linh hoạt (tương tự `pzPVStream` của Pega).

### 2. Business Rules Engine (BRE)
- **Strategy**: Xây dựng một **Expression Language (EL)** riêng hoặc dùng các thư viện như MVEL, SpEL.
- **Validation**: Sử dụng **Record classes** để định nghĩa Input/Output của Rules, đảm bảo dữ liệu bất biến (immutable) và dễ dàng debug.
- **Performance**: Cache các Rule đã được compile bằng **Caffeine** hoặc **Redis**.

### 3. Knowledge Management (KM) Module
- **Role**: Quản lý tri thức, tài liệu hướng dẫn và bài viết xử lý sự cố tích hợp trực tiếp vào quy trình Case.
- **Implementation**: 
    - Hỗ trợ Markdown/Rich Text editor ở Frontend.
    - Tích hợp **Vector Database (như Pinecone hoặc pgvector)** để hỗ trợ tìm kiếm ngữ nghĩa (Semantic Search) bằng AI.

## II. Frontend & Low-Code Studio (JavaScript)

### 1. Micro-frontend Architecture
- **Framework**: Ưu tiên **React** hoặc **Tailwind CSS** cho tính linh hoạt cao.
- **Canvas-based Designer**: Sử dụng **React Flow** hoặc **bpmn-js** để xây dựng Visual Process Designer.
- **Dynamic Forms**: Phát triển một engine render form dựa trên JSON schema định nghĩa từ backend.

### 2. Real-time Collaboration
- Sử dụng **WebSockets (Spring WebFlux)** để đồng bộ hóa trạng thái khi nhiều người dùng cùng tham gia thiết kế một quy trình hoặc xử lý một Case.

## III. Integration & Data Layer

### 1. Connector Framework
- **Java 21 HTTP Client**: Tận dụng `java.net.http.HttpClient` mới với hỗ trợ HTTP/2 và Async.
- **Resilience**: Tích hợp **Resilience4j** để xử lý Circuit Breaker, Retries khi gọi API ngoài.

### 2. Data Virtualization (DAP)
- Xây dựng lớp **Data Access Pages (DAP)**: Tự động map dữ liệu từ bên ngoài vào đối tượng Case trong bộ nhớ, giúp developer không cần quan tâm đến logic query phức tạp.

## IV. Security & Governance

### 1. RBAC & ABAC
- **Role-Based Access Control (RBAC)**: Phân quyền theo chức danh.
- **Attribute-Based Access Control (ABAC)**: Phân quyền dựa trên dữ liệu của Case (ví dụ: Chỉ cấp dưới của quản lý A mới được xem Case này).

### 2. Versioning (Rule-Versioning)
- Mỗi Rule/Flow cần có một **Version tag**. Hệ thống Runtime sẽ luôn tìm nạp phiên bản Rule phù hợp nhất dựa trên Context (người dùng, thời gian, ứng dụng).

---
> [!TIP]
> Hãy tận dụng **Scoped Values** (Java 21 Preview/Incubating) để truyền Context (Current Operator, Tenant ID) một cách an toàn và hiệu quả xuyên suốt các luồng xử lý Virtual Threads.
