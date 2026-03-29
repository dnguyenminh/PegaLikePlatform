### Yêu Cầu G126: Rule-Admin-System — Định Nghĩa Hệ Thống (System Node)


**Rule Type:** `Rule-Admin-System`

**Nhóm:** System Administration

**Mục đích:** Định nghĩa một System (cụm server) trong topology triển khai. Mỗi System chứa nhiều Node, quản lý cấu hình cluster, load balancing, và node classification.

> **Tham khảo Pega — System Instance List:**

![Dev Studio — Danh sách System instances](../../../screenshots/137-system-instance-list.png)

*Hình: System — Instance List*

#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên system (VD: `Production-Cluster-01`) |

| `description` | String | Không | Mô tả mục đích |

| `productionLevel` | ENUM(`DEVELOPMENT`, `QA`, `STAGING`, `PRODUCTION`) | Có | Mức môi trường |

| `nodes` | Array\<NodeRef\> | Không | Danh sách node references |

| `nodes[].nodeId` | String | Có | ID node |

| `nodes[].host` | String | Có | Hostname/IP |

| `nodes[].port` | Integer | Có | Port |

| `nodes[].classification` | Array\<String\> | Không | Node types: `WebUser`, `BackgroundProcessing`, `Search`, `RealTime` |

| `loadBalancerUrl` | String | Không | URL load balancer |

| `databaseConfig` | Object | Có | Cấu hình database connection |

| `databaseConfig.jdbcUrl` | String | Có | JDBC URL |

| `databaseConfig.schema` | String | Có | Schema name |

| `searchConfig` | Object | Không | Elasticsearch/OpenSearch config |

| `kafkaConfig` | Object | Không | Kafka cluster config |


#### Mô Tả Màn Hình Designer


**Tabs:**

- Tab 1: **Definition** — `name` (Text), `description` (TextArea), `productionLevel` (Dropdown — color coded)

- Tab 2: **Nodes** — Bảng danh sách nodes: Node ID | Host | Port | Classification | Status. Nút "+ Add Node"

- Tab 3: **Database** — `jdbcUrl` (Text), `schema` (Text), Connection Pool settings. Nút "Test Connection"

- Tab 4: **Infrastructure** — `loadBalancerUrl`, `searchConfig`, `kafkaConfig`

- Tab 5: **Monitoring** — Dashboard nhúng: Node health, JVM metrics, Active sessions


---


### Yêu Cầu G127: Rule-Admin-System-Node — Node Trong Cluster


**Rule Type:** `Rule-Admin-System-Node`

**Nhóm:** System Administration

**Mục đích:** Định nghĩa một Node (instance JVM) trong System. Quản lý classification, agent schedules, và resource allocation.


![Dev Studio — Danh sách System Node instances](../../../screenshots/138-system-node-instance-list.png)

#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `nodeId` | String | Có | ID duy nhất (VD: `node-01`) |

| `systemRef` | String | Có | Reference đến Rule-Admin-System |

| `host` | String | Có | Hostname hoặc IP address |

| `port` | Integer | Có | HTTP port (VD: `8080`) |

| `classification` | Array\<String\> | Có | Vai trò: `WebUser`, `BackgroundProcessing`, `Search`, `RealTime`, `BatchProcessing` |

| `jvmArgs` | String | Không | JVM arguments (VD: `-Xmx4g -XX:+UseZGC`) |

| `maxThreads` | Integer | Không | Số Virtual Threads tối đa |

| `agentSchedules` | Array\<AgentRef\> | Không | Danh sách agents chạy trên node |

| `status` | ENUM(`RUNNING`, `STOPPED`, `QUIESCED`, `FAILED`) | Có | Trạng thái hiện tại |


#### Mô Tả Màn Hình Designer


**Tabs:**

- Tab 1: **Definition** — `nodeId` (readonly), `host`, `port`, `classification` (Multi-select chips), `status` (Badge)

- Tab 2: **JVM** — `jvmArgs` (Code editor), `maxThreads` (Slider). JVM metrics display

- Tab 3: **Agents** — Bảng: Agent Name | Enabled (Toggle) | Interval | Last Run | Status. Nút "Run Now"

- Tab 4: **Requestors** — Active sessions: Requestor ID | Operator | Type | Duration | Actions (Kill)


---


### Yêu Cầu G128: Rule-Admin-RequestorPool — Quản Lý Connection Pool


**Rule Type:** `Rule-Admin-RequestorPool`

**Nhóm:** System Administration

**Mục đích:** Cấu hình pool requestor cho batch processing và background agents.


#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên pool |

| `requestorType` | String | Có | Loại requestor (`BATCH`, `BROWSER`, `API`) |

| `minSize` | Integer | Có | Số requestor tối thiểu |

| `maxSize` | Integer | Có | Số requestor tối đa |

| `idleTimeoutMinutes` | Integer | Không | Timeout idle (phút) |

| `maxLifetimeMinutes` | Integer | Không | Thời gian sống tối đa |

| `accessGroup` | String | Có | Access Group mặc định |

| `recyclePolicy` | ENUM(`AFTER_EACH_USE`, `ON_TIMEOUT`, `NEVER`) | Không | Chính sách tái sử dụng |


#### Mô Tả Màn Hình Designer


**Layout:** Form đơn giản.

- `name`, `requestorType` (Dropdown), `minSize`/`maxSize` (Number — validation: min ≤ max)

- `idleTimeoutMinutes`/`maxLifetimeMinutes` (Number), `accessGroup` (Picker), `recyclePolicy` (Radio)

- **Pool Status Panel:** Current/Active/Idle/Waiting counts. Usage bar chart


---


### Yêu Cầu G129: Rule-Admin-RequestorType — Loại Requestor


**Rule Type:** `Rule-Admin-RequestorType`

**Nhóm:** System Administration

**Mục đích:** Định nghĩa loại requestor — BROWSER cho user, BATCH cho background, API cho service calls.


![Dev Studio — Danh sách Requestor Type instances](../../../screenshots/131-requestor-type-instance-list.png)

#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên loại (`BROWSER`, `BATCH`, `API`, `PORTAL`) |

| `description` | String | Không | Mô tả |

| `timeoutMinutes` | Integer | Có | Session timeout (phút) |

| `maxInstances` | Integer | Không | Giới hạn số instance đồng thời |

| `authenticationRequired` | Boolean | Có | Yêu cầu xác thực |

| `defaultAccessGroup` | String | Không | Access Group mặc định |

| `clipboardSizeLimit` | Integer | Không | Giới hạn clipboard (KB) |


#### Mô Tả Màn Hình Designer


**Layout:** Form đơn giản.

- `name`, `description`, `timeoutMinutes`, `maxInstances`, `authenticationRequired` (Toggle), `defaultAccessGroup` (Picker), `clipboardSizeLimit` (Number — KB)


---


### Yêu Cầu G130: Rule-Admin-DB-Name — Database Connection


**Rule Type:** `Rule-Admin-DB-Name`

**Nhóm:** System Administration

**Mục đích:** Cấu hình kết nối database — JDBC URL, connection pool, schema mapping.


![Dev Studio — Danh sách Database instances](../../../screenshots/128-database-instance-list.png)


#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên database (VD: `PegaDATA`) |

| `databaseType` | ENUM(`POSTGRESQL`, `ORACLE`, `MSSQL`, `MYSQL`) | Có | Loại database |

| `jdbcUrl` | String | Có | JDBC connection URL |

| `username` | String | Có | Database username |

| `password` | String | Có | Encrypted password |

| `schema` | String | Không | Default schema |

| `connectionPool.minIdle` | Integer | Có | Minimum idle connections |

| `connectionPool.maxActive` | Integer | Có | Maximum active connections |

| `connectionPool.maxWaitMs` | Integer | Không | Max wait time (ms) |

| `connectionPool.validationQuery` | String | Không | Health check query |

| `sslEnabled` | Boolean | Không | Bật SSL/TLS |

| `sslCertRef` | String | Không | Reference đến Rule-Admin-Cert |


#### Mô Tả Màn Hình Designer


**Tabs:**

- Tab 1: **Connection** — `name`, `databaseType` (Dropdown + icon), `jdbcUrl` (monospace), `username`, `password` (masked), `schema`. Nút "Test Connection"

- Tab 2: **Pool** — `minIdle`, `maxActive`, `maxWaitMs`, `validationQuery`. Pool metrics

- Tab 3: **SSL** — `sslEnabled` (Toggle), `sslCertRef` (CertPicker)

- Tab 4: **Tables** — Class-to-Table mappings: Class Name | Table Name | Schema | Row Count


---


### Yêu Cầu G131: Rule-Admin-Dictionary — Data Dictionary


**Rule Type:** `Rule-Admin-Dictionary`

**Nhóm:** System Administration

**Mục đích:** Quản lý từ điển dữ liệu — định nghĩa chuẩn cho property names, types, validation rules.


#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên dictionary entry |

| `dataType` | ENUM(`TEXT`, `INTEGER`, `DECIMAL`, `BOOLEAN`, `DATETIME`, `DATE`, `TIME`) | Có | Kiểu dữ liệu chuẩn |

| `maxLength` | Integer | Không | Độ dài tối đa (cho TEXT) |

| `precision` | Integer | Không | Số chữ số thập phân |

| `validationPattern` | String | Không | Regex pattern |

| `allowedValues` | Array\<String\> | Không | Danh sách giá trị cho phép |

| `description` | String | Không | Mô tả nghiệp vụ |

| `category` | String | Không | Phân loại (`Financial`, `Personal`, `Address`) |


#### Mô Tả Màn Hình Designer


- **List View:** Bảng: Name | Type | Category | Used By (count). Filter + Search

- **Detail View:** `name`, `dataType` (Dropdown), `maxLength`/`precision`, `validationPattern`, `allowedValues` (Tag input), `description`, `category`


---


### Yêu Cầu G132: Rule-Admin-Security-Dictionary — Password Policy


**Rule Type:** `Rule-Admin-Security-Dictionary`

**Nhóm:** Security & Administration

**Mục đích:** Định nghĩa chính sách mật khẩu — complexity, expiration, lockout.


#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên policy |

| `minLength` | Integer | Có | Độ dài tối thiểu |

| `requireUppercase` | Boolean | Có | Yêu cầu chữ hoa |

| `requireLowercase` | Boolean | Có | Yêu cầu chữ thường |

| `requireDigit` | Boolean | Có | Yêu cầu số |

| `requireSpecialChar` | Boolean | Có | Yêu cầu ký tự đặc biệt |

| `expirationDays` | Integer | Không | Số ngày hết hạn (0 = không) |

| `historyCount` | Integer | Không | Số mật khẩu cũ không trùng |

| `lockoutAttempts` | Integer | Không | Số lần thử sai trước khi khóa |

| `lockoutDurationMinutes` | Integer | Không | Thời gian khóa (phút) |


#### Mô Tả Màn Hình Designer


- **Complexity:** `minLength`, 4 toggles (uppercase/lowercase/digit/special). Password strength preview

- **Expiration:** `expirationDays`, `historyCount`

- **Lockout:** `lockoutAttempts`, `lockoutDurationMinutes`


---


### Yêu Cầu G133: Rule-Admin-Cert — Certificate Store


**Rule Type:** `Rule-Admin-Cert`

**Nhóm:** Security & Administration

**Mục đích:** Quản lý SSL/TLS certificates — import, renewal tracking, mapping cho connectors.



#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên certificate |

| `certType` | ENUM(`TRUSTSTORE`, `KEYSTORE`, `CLIENT_CERT`) | Có | Loại |

| `format` | ENUM(`JKS`, `PKCS12`, `PEM`) | Có | Định dạng |

| `alias` | String | Không | Alias trong keystore |

| `expirationDate` | DateTime | Không | Ngày hết hạn |

| `issuer` | String | Không | Tổ chức phát hành |

| `autoRenew` | Boolean | Không | Tự động gia hạn |

| `keystorePassword` | String | Có | Encrypted password |


#### Mô Tả Màn Hình Designer


**Tabs:**

- Tab 1: **Info** — `name`, `certType`, `format`, `alias`. Hiển thị: Issuer, Subject, Expiration (warning nếu < 30 ngày)

- Tab 2: **Upload** — Drag-and-drop zone. `keystorePassword` (Password). Nút "Import"

- Tab 3: **Usage** — Connectors/endpoints sử dụng cert


---


### Yêu Cầu G134: Rule-Admin-JNDI-Server — JNDI Server Configuration


**Rule Type:** `Rule-Admin-JNDI-Server`

**Nhóm:** System Administration

**Mục đích:** Cấu hình JNDI server cho lookup resources.



#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên JNDI server |

| `providerUrl` | String | Có | JNDI provider URL |

| `initialContextFactory` | String | Có | Factory class name |

| `securityPrincipal` | String | Không | Username |

| `securityCredentials` | String | Không | Encrypted password |

| `resources[].jndiName` | String | Có | JNDI lookup name |

| `resources[].resourceType` | ENUM(`DATASOURCE`, `JMS_QUEUE`, `JMS_TOPIC`, `JMS_CONNECTION_FACTORY`, `EJB`) | Có | Loại resource |


#### Mô Tả Màn Hình Designer


- `name`, `providerUrl` (monospace), `initialContextFactory`, credentials

- **Resources Table:** JNDI Name | Type | Status. Nút "Test Lookup", "+ Add Resource"


---


### Yêu Cầu G135: Rule-Admin-JMS-Transport — JMS Transport


**Rule Type:** `Rule-Admin-JMS-Transport`

**Nhóm:** Integration & Messaging

**Mục đích:** Cấu hình JMS transport — connection factory, queue/topic, listener settings.





#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên transport |

| `connectionFactoryJndi` | String | Có | JNDI name ConnectionFactory |

| `jndiServerRef` | String | Có | Reference đến JNDI Server |

| `destinationType` | ENUM(`QUEUE`, `TOPIC`) | Có | Loại destination |

| `destinationName` | String | Có | Queue/Topic name |

| `acknowledgementMode` | ENUM(`AUTO_ACKNOWLEDGE`, `CLIENT_ACKNOWLEDGE`, `DUPS_OK_ACKNOWLEDGE`) | Không | Chế độ ACK |

| `maxConcurrentListeners` | Integer | Không | Số listener tối đa |

| `deliveryMode` | ENUM(`PERSISTENT`, `NON_PERSISTENT`) | Không | Chế độ gửi |


#### Mô Tả Màn Hình Designer


- `name`, `jndiServerRef` (Picker), `connectionFactoryJndi`, `destinationType` (Radio), `destinationName`

- `acknowledgementMode`, `deliveryMode` (Dropdowns), `maxConcurrentListeners` (Slider)

- **Test Panel:** "Send Test Message" + "Receive Test Message"


---


### Yêu Cầu G136: Rule-Admin-MQ-Server — IBM MQ Server


**Rule Type:** `Rule-Admin-MQ-Server`

**Nhóm:** Integration & Messaging

**Mục đích:** Cấu hình kết nối IBM MQ — queue manager, channel, connection parameters.




#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên MQ server config |

| `queueManager` | String | Có | Queue Manager name |

| `host` | String | Có | MQ server hostname |

| `port` | Integer | Có | Listener port (mặc định 1414) |

| `channel` | String | Có | Server connection channel |

| `sslCipherSpec` | String | Không | SSL cipher specification |

| `sslCertRef` | String | Không | Reference đến Cert |

| `maxConnections` | Integer | Không | Số kết nối tối đa |


#### Mô Tả Màn Hình Designer


**Tabs:**

- Tab 1: **Connection** — `name`, `queueManager`, `host`, `port` (default 1414), `channel`. Nút "Test Connection"

- Tab 2: **SSL** — `sslCipherSpec` (Dropdown), `sslCertRef` (CertPicker)

- Tab 3: **Pool** — `maxConnections`. Connection pool metrics


---


### Yêu Cầu G137: Rule-Admin-MQ-Message — MQ Message Definition


**Rule Type:** `Rule-Admin-MQ-Message`

**Nhóm:** Integration & Messaging

**Mục đích:** Định nghĩa cấu trúc message cho IBM MQ.


#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên message definition |

| `mqServerRef` | String | Có | Reference đến MQ Server |

| `queueName` | String | Có | Target queue name |

| `messageFormat` | ENUM(`TEXT`, `BYTES`, `MQSTR`, `MQHRF2`) | Có | Định dạng |

| `encoding` | String | Không | Character encoding |

| `correlationIdProperty` | String | Không | Property chứa correlation ID |

| `replyToQueue` | String | Không | Reply queue name |

| `expiryMs` | Integer | Không | Message expiry (ms) |

| `headerMappings[].headerName` | String | Có | MQ header name |

| `headerMappings[].mapFrom` | String | Có | Property path |


#### Mô Tả Màn Hình Designer


**Tabs:**

- Tab 1: **Definition** — `name`, `mqServerRef` (Picker), `queueName`, `messageFormat`, `encoding`

- Tab 2: **Headers** — `correlationIdProperty`, `replyToQueue`, `expiryMs`. Header mappings table

- Tab 3: **Test** — "Send Test Message". Message preview + Response panel


---


### Yêu Cầu G138: Rule-Decision-DecisionTree — Cây Quyết Định (Chi Tiết Mở Rộng)


**Rule Type:** `Rule-Decision-DecisionTree`

**Nhóm:** Decision & Logic

**Mục đích:** Cây quyết định đa nhánh — đánh giá tuần tự các điều kiện theo cấu trúc cây (if/else-if/else) để trả về kết quả. Phù hợp cho logic phân loại phức tạp hơn Decision Table.

> **Tham khảo Pega — Decision Tree Instance List & Designer:**

![Dev Studio — Danh sách Decision Tree instances](../../../screenshots/G-EXT-023-decision-tree-instance-list.png)

![Dev Studio — Decision Tree Designer — Tree Tab](../../../screenshots/G-EXT-024-decision-tree-designer-tree-tab.png)

*Hình: Decision Tree — Instance List & Tree Tab Designer*

#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên decision tree |

| `appliesTo` | String | Có | Class áp dụng |

| `resultType` | ENUM(`TEXT`, `INTEGER`, `DECIMAL`, `BOOLEAN`, `PROPERTY_REF`) | Có | Kiểu kết quả |

| `rootNode` | TreeNode | Có | Node gốc của cây |

| `rootNode.condition.property` | String | Có | Property so sánh |

| `rootNode.condition.operator` | ENUM(`==`, `!=`, `>`, `<`, `>=`, `<=`, `IN`, `NOT_IN`, `BETWEEN`, `IS_TRUE`, `IS_BLANK`) | Có | Toán tử |

| `rootNode.condition.value` | Any | Có | Giá trị so sánh |

| `rootNode.trueBranch` | TreeNode \| ResultLeaf | Có | Nhánh TRUE |

| `rootNode.falseBranch` | TreeNode \| ResultLeaf | Có | Nhánh FALSE |

| `rootNode.otherwiseBranch` | ResultLeaf | Không | Nhánh mặc định |

| `testData` | Array\<TestCase\> | Không | Dữ liệu test nhúng |


#### Mô Tả Màn Hình Designer — Decision Tree Visual Editor


**Layout:** Canvas trực quan dạng cây (70%) + Properties panel (30%).


**Canvas Area:**

- Cây flowchart dọc (top-down)

- **Condition Node** = hình thoi (diamond): Property | Operator | Value

- **Result Leaf** = hình chữ nhật bo tròn, màu xanh lá

- Connectors: TRUE (trái, xanh) / FALSE (phải, đỏ) / Otherwise (dưới, xám)

- Click node → highlight + mở Properties panel

- Right-click → "Add Condition", "Add Result", "Delete", "Convert to Sub-tree"


**Properties Panel:** PropertyPicker, Operator dropdown, Value input (dynamic theo type)


**Toolbar:** `resultType` (Dropdown), "Expand/Collapse All", "Auto Layout", "Test" (nhập values → highlight path → show result)


---


### Yêu Cầu G139: Rule-Decision-Scorecard — Bảng Chấm Điểm (Chi Tiết Mở Rộng)


**Rule Type:** `Rule-Decision-Scorecard`

**Nhóm:** Decision & Analytics

**Mục đích:** Tính điểm tổng hợp (score) dựa trên nhiều tiêu chí có trọng số. Dùng cho credit scoring, risk assessment, lead prioritization.


#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên scorecard |

| `appliesTo` | String | Có | Class áp dụng |

| `baseScore` | Decimal | Có | Điểm cơ sở (VD: `500`) |

| `resultProperty` | String | Có | Property lưu kết quả score |

| `scoringFactors` | Array\<ScoringFactor\> | Có | Danh sách yếu tố chấm điểm |

| `scoringFactors[].property` | String | Có | Property đánh giá |

| `scoringFactors[].weight` | Decimal | Có | Trọng số (0.0 - 1.0) |

| `scoringFactors[].ranges` | Array\<ScoreRange\> | Có | Khoảng giá trị → điểm |

| `scoringFactors[].ranges[].min` | Any | Không | Giá trị min |

| `scoringFactors[].ranges[].max` | Any | Không | Giá trị max |

| `scoringFactors[].ranges[].score` | Decimal | Có | Điểm cho khoảng |

| `aggregation` | ENUM(`SUM`, `WEIGHTED_SUM`, `AVERAGE`, `WEIGHTED_AVERAGE`) | Có | Phương pháp tổng hợp |

| `resultCategories` | Array\<Category\> | Không | Phân loại kết quả (minScore, maxScore, label, color) |


#### Mô Tả Màn Hình Designer


**Tabs:**

- Tab 1: **Scoring Factors** — Bảng: Property | Weight | Ranges (expandable sub-table: Min|Max|Score|Label). Nút "+ Add Factor"

- Tab 2: **Configuration** — `baseScore`, `aggregation`, `resultProperty`

- Tab 3: **Categories** — Bảng: Min Score | Max Score | Label | Color. Preview: horizontal bar chart

- Tab 4: **Test** — Nhập values → bar chart per factor, tổng điểm, category badge


---


### Yêu Cầu G140: Rule-Decision-ContactPolicy — Chính Sách Liên Hệ Khách Hàng


**Rule Type:** `Rule-Decision-ContactPolicy`

**Nhóm:** Decision & Campaign (Next-Best-Action)

**Mục đích:** Quản lý chính sách liên hệ khách hàng — giới hạn tần suất, kênh ưu tiên, suppression rules.


#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên policy |

| `channel` | ENUM(`EMAIL`, `SMS`, `PUSH`, `IN_APP`, `CALL`, `ALL`) | Có | Kênh áp dụng |

| `maxContactsPerDay` | Integer | Không | Tối đa/ngày |

| `maxContactsPerWeek` | Integer | Không | Tối đa/tuần |

| `maxContactsPerMonth` | Integer | Không | Tối đa/tháng |

| `cooldownHours` | Integer | Không | Thời gian chờ giữa 2 lần (giờ) |

| `suppressionRules[].condition` | String | Có | When rule reference |

| `suppressionRules[].reason` | String | Có | Lý do suppress |

| `priorityOrder` | Array\<String\> | Không | Thứ tự ưu tiên kênh |

| `optOutRespect` | Boolean | Có | Tôn trọng opt-out |


#### Mô Tả Màn Hình Designer


**Tabs:**

- Tab 1: **Limits** — `channel`, frequency limits, `cooldownHours`. Visual timeline

- Tab 2: **Suppression** — Bảng: Condition | Reason. Toggle `optOutRespect`

- Tab 3: **Priority** — Drag-and-drop list sắp xếp kênh


---


### Yêu Cầu G141: Rule-Decision-Context — Decision Context


**Rule Type:** `Rule-Decision-Context`

**Nhóm:** Decision & Analytics

**Mục đích:** Định nghĩa ngữ cảnh cho decision strategies — customer context, available actions, constraints cho NBA engine.




#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên context |

| `customerClass` | String | Có | Class đại diện khách hàng |

| `contextProperties[].property` | String | Có | Property path |

| `contextProperties[].role` | ENUM(`PREDICTOR`, `OUTCOME`, `FILTER`, `GROUP_BY`) | Có | Vai trò |

| `contextProperties[].dataType` | ENUM(`NUMERIC`, `SYMBOLIC`, `TEXT`, `BOOLEAN`) | Có | Kiểu dữ liệu |

| `availableActions[].name` | String | Có | Tên action |

| `availableActions[].channel` | String | Có | Kênh thực hiện |

| `availableActions[].propositionClass` | String | Có | Class chứa propositions |


#### Mô Tả Màn Hình Designer


**Tabs:**

- Tab 1: **Context Properties** — `customerClass` (ClassPicker). Bảng: Property | Role | Data Type

- Tab 2: **Actions** — Bảng: Action Name | Channel | Proposition Class

- Tab 3: **Preview** — Decision context diagram


---


### Yêu Cầu G142: Rule-Decision-PredictiveModel — Mô Hình Dự Đoán (Chi Tiết Mở Rộng)


**Rule Type:** `Rule-Decision-PredictiveModel`

**Nhóm:** AI & Analytics

**Mục đích:** Tích hợp mô hình ML (PMML/H2O/ONNX/Custom REST) vào decision flow.


#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên model |

| `appliesTo` | String | Có | Class áp dụng |

| `modelType` | ENUM(`PMML`, `H2O_MOJO`, `ONNX`, `CUSTOM_REST`, `ADAPTIVE`) | Có | Loại model |

| `modelFile` | String | Không | Path/URL model file |

| `restEndpoint` | String | Không | REST endpoint (cho CUSTOM_REST) |

| `predictors[].name` | String | Có | Tên predictor |

| `predictors[].property` | String | Có | Property mapping |

| `predictors[].dataType` | ENUM(`NUMERIC`, `SYMBOLIC`, `BOOLEAN`) | Có | Kiểu dữ liệu |

| `predictors[].missingValueStrategy` | ENUM(`DEFAULT`, `MEAN`, `MODE`, `SKIP`) | Không | Xử lý missing |

| `outcomes.targetProperty` | String | Có | Property lưu kết quả |

| `outcomes.positiveLabels` | Array\<String\> | Có | Nhãn positive |

| `outcomes.negativeLabels` | Array\<String\> | Có | Nhãn negative |

| `performanceMetric` | ENUM(`AUC`, `ACCURACY`, `F1`, `LIFT`, `KS`) | Không | Metric đánh giá |

| `monitoringConfig.sampleRate` | Decimal | Không | Tỷ lệ sampling |

| `monitoringConfig.alertThreshold` | Decimal | Không | Ngưỡng cảnh báo |


#### Mô Tả Màn Hình Designer


**Tabs:**

- Tab 1: **Model** — `modelType` (Dropdown + icon), file upload / URL. Nút "Upload/Test Endpoint"

- Tab 2: **Predictors** — Bảng: Predictor Name | Mapped Property | Type | Missing Strategy. Nút "Auto-Map"

- Tab 3: **Outcomes** — `targetProperty`, `positiveLabels`/`negativeLabels` (Tag input), `performanceMetric`

- Tab 4: **Monitoring** — `sampleRate` (Slider), `alertThreshold`. Dashboard: AUC chart, prediction distribution, feature importance

- Tab 5: **Test** — Nhập predictors → prediction result, confidence, feature contributions (waterfall chart)


---


### Yêu Cầu G143: Rule-Decision-TextAnalyzer — Phân Tích Văn Bản (NLP)


**Rule Type:** `Rule-Decision-TextAnalyzer`

**Nhóm:** AI & Analytics

**Mục đích:** Phân tích văn bản tự do — sentiment, entity extraction, topic classification.


#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên analyzer |

| `appliesTo` | String | Có | Class áp dụng |

| `inputProperty` | String | Có | Property chứa text |

| `analysisTypes` | Array\<ENUM\> | Có | `SENTIMENT`, `ENTITY_EXTRACTION`, `TOPIC_CLASSIFICATION`, `LANGUAGE_DETECTION`, `KEYWORD_EXTRACTION` |

| `sentimentConfig.outputProperty` | String | Có | Property lưu sentiment |

| `sentimentConfig.scale` | ENUM(`BINARY`, `THREE_WAY`, `FIVE_POINT`) | Có | Thang đo |

| `entityConfig.entityTypes` | Array\<String\> | Có | `PERSON`, `ORGANIZATION`, `LOCATION`, `DATE`, `AMOUNT`, `PRODUCT` |

| `entityConfig.outputPageList` | String | Có | PageList lưu entities |

| `topicConfig.topics[].name` | String | Có | Tên topic |

| `topicConfig.topics[].keywords` | Array\<String\> | Có | Keywords |

| `topicConfig.outputProperty` | String | Có | Property lưu topic |

| `llmProvider` | String | Không | LLM provider (nếu dùng AI) |


#### Mô Tả Màn Hình Designer


**Tabs:**

- Tab 1: **Input** — `inputProperty`, `analysisTypes` (Multi-select checkboxes + icons)

- Tab 2: **Sentiment** (conditional) — `outputProperty`, `scale` (Radio). Sample preview

- Tab 3: **Entities** (conditional) — `entityTypes` (chips), `outputPageList`. Highlighted entities preview

- Tab 4: **Topics** (conditional) — Bảng: Topic Name | Keywords. `outputProperty`

- Tab 5: **Test** — TextArea → all analysis results: sentiment badge, entity highlights, topic + confidence


---


### Yêu Cầu G144: Rule-Obj-DataTransform — Chuyển Đổi Dữ Liệu (Chi Tiết Mở Rộng)


**Rule Type:** `Rule-Obj-DataTransform`

**Nhóm:** Core Data Processing

**Mục đích:** Thao tác dữ liệu trên Clipboard — set values, copy pages, loop, conditional logic, call other transforms. Thay thế Activity cho hầu hết data manipulation. Tương đương Data Transform trong Pega.

> **Tham khảo Pega — Data Transform Instance List & Designer:**

![Dev Studio — Danh sách Data Transform instances](../../../screenshots/G-EXT-015-data-transform-instance-list.png)

![Dev Studio — Data Transform Definition Tab](../../../screenshots/G-EXT-016-data-transform-definition-tab.png)

*Hình: Data Transform — Instance List & Definition Tab*

#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên data transform |

| `appliesTo` | String | Có | Class áp dụng |

| `sourcePage` | String | Không | Source page (nếu khác Primary) |

| `targetPage` | String | Không | Target page (nếu khác Primary) |

| `isTestable` | Boolean | Không | Cho phép unit test |

| `actions` | Array\<DTAction\> | Có | Danh sách actions tuần tự |

| `actions[].type` | ENUM (xem bảng Action Types) | Có | Loại action |

| `actions[].target` | String | Có | Target property path |

| `actions[].source` | String \| Expression | Không | Source value/expression |

| `actions[].relation` | ENUM(`SET`, `APPEND`, `REMOVE`, `UPDATE`) | Không | Quan hệ (cho Page/PageList) |

| `actions[].whenCondition` | String | Không | When rule — chỉ thực hiện nếu TRUE |

| `actions[].isDisabled` | Boolean | Không | Tạm tắt action |


**Bảng Action Types Chi Tiết:**


| Action Type | Mô Tả | Target | Source |

|-------------|--------|--------|--------|

| `SET` | Gán giá trị | Property path | Literal / Expression / Property ref |

| `SET_DEFAULT` | Gán nếu blank | Property path | Literal / Expression |

| `REMOVE` | Xóa property/page | Property path | — |

| `APPEND_TO_PAGE_LIST` | Thêm page vào PageList | PageList path | Source page |

| `UPDATE_PAGE_LIST` | Cập nhật pages | PageList path | Filter condition |

| `REMOVE_FROM_PAGE_LIST` | Xóa pages | PageList path | Filter condition |

| `SORT_PAGE_LIST` | Sắp xếp | PageList path | Sort property + direction |

| `FOR_EACH_PAGE` | Loop qua PageList | PageList path | Embedded actions |

| `APPLY_DATA_TRANSFORM` | Gọi DT khác | Target page | DT name |

| `CALL_ACTIVITY` | Gọi Activity | — | Activity name |

| `SET_PAGE` | Copy/Create page | Page path | Source page / Class |

| `WHEN_ELSE` | Conditional block | — | When rule + true/false actions |


#### Mô Tả Màn Hình Designer — Data Transform Editor


**Layout:** Bảng dạng spreadsheet — mỗi row = 1 action.


**Columns:** Row # (drag handle) | Action (Dropdown) | Target (PropertyPicker) | Source (Dynamic input) | When (WhenRulePicker) | Enabled (Checkbox)


**Đặc biệt:**

- FOR_EACH_PAGE: Row expand → indented sub-table (nested actions)

- WHEN_ELSE: Row expand → "When TRUE" + "Otherwise" sections

- Drag-and-drop rows. Drag vào FOR_EACH/WHEN_ELSE để nest


**Toolbar:** "+ Add Action", "Group" (nhóm thành When-Else), "Test" (JSON clipboard → diff view before/after), "Undo/Redo"


---


### Yêu Cầu G145: Rule-Obj-Flow — Sơ Đồ Luồng BPMN (Chi Tiết Mở Rộng)


**Rule Type:** `Rule-Obj-Flow`

**Nhóm:** Process & Logic

**Mục đích:** Định nghĩa luồng xử lý dạng BPMN — chuỗi shapes (Assignment, Decision, Sub-process, Utility, End) kết nối bằng connectors. Rule type quan trọng nhất cho workflow automation.

> **Tham khảo Pega — Flow Instance List & Designer:**

![Dev Studio — Danh sách Flow instances](../../../screenshots/G-EXT-034-flow-instance-list.png)

![Dev Studio — Flow Designer — Diagram](../../../screenshots/G-EXT-035-flow-designer-finalreview-diagram.png)

*Hình: Flow — Instance List & Designer Diagram*


#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên flow |

| `appliesTo` | String | Có | Case Type class |

| `startShape` | String | Có | ID Start shape |

| `shapes` | Array\<FlowShape\> | Có | Danh sách shapes |

| `shapes[].id` | String | Có | ID duy nhất |

| `shapes[].type` | ENUM (xem bảng Shape Types) | Có | Loại shape |

| `shapes[].label` | String | Không | Nhãn hiển thị |

| `shapes[].coordinates` | Object{x, y} | Có | Vị trí trên canvas |

| `shapes[].config` | Object | Không | Cấu hình riêng theo type |

| `connectors` | Array\<Connector\> | Có | Danh sách kết nối |

| `connectors[].id` | String | Có | ID connector |

| `connectors[].from` | String | Có | Source shape ID |

| `connectors[].to` | String | Có | Target shape ID |

| `connectors[].whenRule` | String | Không | When rule cho conditional routing |

| `connectors[].isDefault` | Boolean | Không | Là default path |

| `flowType` | ENUM(`SCREEN_FLOW`, `CASE_FLOW`, `UTILITY_FLOW`) | Có | Loại flow |

| `exceptionHandler` | String | Không | Flow xử lý exception |


**Bảng Shape Types Chi Tiết:**


| Shape Type | Icon | Mô Tả | Config chính |

|------------|------|--------|-------------|

| `START` | ▶ | Điểm bắt đầu | — |

| `END` | ⏹ | Điểm kết thúc | `statusToSet` |

| `ASSIGNMENT` | 👤 | Giao việc cho user | `flowAction`, `router`, `sla` |

| `DECISION` | ◆ | Rẽ nhánh | `decisionType` (When/DT/Tree) |

| `SUB_PROCESS` | ⊞ | Gọi Flow con | `subFlowName`, `isSpinOff` |

| `UTILITY` | ⚙ | Chạy Activity/DT | `utilityType`, `ruleName` |

| `SPLIT_FOR_EACH` | ⫘ | Split parallel | `pageListProperty` |

| `SPLIT_JOIN` | ⫗ | Join parallel | `joinType` (ALL/ANY/SOME) |

| `NOTIFY` | 🔔 | Gửi notification | `correspondenceRef`, `channel` |

| `WAIT` | ⏳ | Chờ event/timer | `waitType`, `duration` |

| `TICKET` | 🎫 | Jump point | `ticketName` |


#### Mô Tả Màn Hình Designer — Flow Designer (Visual BPMN Editor)


**Layout:** Canvas toàn màn hình + Toolbar trên + Properties panel phải (300px).


**Canvas Area:**

- Nền grid (dotted) — snap-to-grid. Shapes hiển thị icon + label + status badge

- Connectors: Bezier curves + mũi tên. Conditional connectors có ◆ icon

- Swimlanes: horizontal bands (optional). Zoom: Ctrl+Scroll. Mini-map góc phải dưới


**Toolbar:**

- **Shape Palette:** Drag-and-drop: Start | End | Assignment | Decision | Sub-Process | Utility | Split/Join | Notify | Wait | Ticket

- "Auto Layout", "Validate" (unreachable shapes, missing connectors, infinite loops), "Run" (test mode), "Undo/Redo", Toggle "Swimlanes"


**Properties Panel (phải):**

- **ASSIGNMENT:** `flowAction` (Picker), `router` (Type + Value), `sla` (SLAPicker), Instructions

- **DECISION:** `decisionType` (Radio), Rule picker, branch preview

- **SUB_PROCESS:** `subFlowName` (FlowPicker), `isSpinOff` (Toggle)

- **UTILITY:** `utilityType` (Radio: Activity/DT), Rule picker

- **Connector:** `label`, `whenRule` (WhenRulePicker), `isDefault` (Toggle)


**Validation:** 1 START, ≥1 END, all shapes reachable, DECISION ≥2 outgoing, SPLIT_FOR_EACH has matching SPLIT_JOIN


---


### Yêu Cầu G146: Rule-Obj-Activity — Mã Xử Lý Tuần Tự (Chi Tiết Mở Rộng)


**Rule Type:** `Rule-Obj-Activity`

**Nhóm:** Process & Logic

**Mục đích:** Chuỗi steps tuần tự — mỗi step gọi method từ Method Catalog. Activity là "assembly language" của platform. Ưu tiên Data Transform cho data manipulation.

> **Tham khảo Pega — Activity Instance List & Designer:**

![Dev Studio — Danh sách Activity instances](../../../screenshots/44-activity-instance-list.png)

![Dev Studio — Activity Designer — Steps Tab](../../../screenshots/70-activity-designer-steps-tab.png)

*Hình: Activity — Instance List & Steps Tab*

#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên activity |

| `appliesTo` | String | Có | Class áp dụng |

| `parameters[].name` | String | Có | Tên tham số |

| `parameters[].type` | ENUM(`STRING`, `INTEGER`, `DECIMAL`, `BOOLEAN`, `DATETIME`, `PAGE`, `PAGE_LIST`) | Có | Kiểu |

| `parameters[].required` | Boolean | Có | Bắt buộc |

| `steps` | Array\<ActivityStep\> | Có | Danh sách steps |

| `steps[].stepId` | String | Có | ID step |

| `steps[].method` | String | Có | Method name |

| `steps[].params` | Object | Không | Parameters (key-value) |

| `steps[].whenCondition` | String | Không | When rule |

| `steps[].jumpCondition.onSuccess` | String | Không | Step nhảy khi OK |

| `steps[].jumpCondition.onException` | String | Không | Step nhảy khi lỗi |

| `steps[].isDisabled` | Boolean | Không | Tạm tắt |


**Method Catalog (Quan trọng):**


| Method | Mô Tả | Params chính |

|--------|--------|-------------|

| `Property-Set` | Gán giá trị | `Target`, `Value` |

| `Property-Set-Message` | Gán error message | `Property`, `Message` |

| `Obj-Save` | Lưu vào DB | `WriteNow`, `WithErrors` |

| `Obj-Open-By-Handle` | Mở object | `Handle` |

| `Obj-Delete` | Xóa object | `Immediate` |

| `Obj-Browse` | Tìm kiếm | `ObjClass`, `WhereClause` |

| `Page-New` | Tạo page | `PageName`, `ClassName` |

| `Page-Remove` | Xóa page | `PageName` |

| `Page-Copy` | Copy page | `Source`, `Target` |

| `Call` | Gọi Activity khác | `ActivityName`, `StepPage` |

| `Connect-REST` | Gọi REST | `ConnectorName` |

| `Connect-SQL` | Gọi SQL | `ConnectorName` |

| `Queue-For-Agent` | Đưa vào queue | `QueueClass` |


#### Mô Tả Màn Hình Designer — Activity Editor


**Tabs:**

- Tab 1: **Parameters** — Bảng: Name | Type | Required | Default. Nút "+ Add Parameter"

- Tab 2: **Steps** — Bảng spreadsheet (xem bên dưới)

- Tab 3: **Pages & Classes** — Page Name | Class | Purpose


**Steps Table Columns:**

1. **Step #** (drag handle)

2. **Method** (searchable Dropdown — icon theo category)

3. **Step Page** (PropertyPicker)

4. **Params** (Dynamic form theo method)

5. **When** (WhenRulePicker)

6. **Jump** — On Success: Step # | On Exception: Step #

7. **Description** (collapsible)

8. **Enabled** (Checkbox)


**Toolbar:** "+ Add Step", "Test" (run with test data), "Trace" (highlight từng step khi chạy)


---


### Yêu Cầu G147: Rule-HTML-Section — Form Layout & Controls (Chi Tiết Mở Rộng)


**Rule Type:** `Rule-HTML-Section`

**Nhóm:** User Interface (Constellation DX)

**Mục đích:** Định nghĩa cấu trúc form/layout cho UI — layout containers, field controls, visibility conditions. Building block chính cho mọi màn hình Constellation UI.

> **Tham khảo Pega — Section Instance List & Designer:**

![Dev Studio — Danh sách Section instances](../../../screenshots/38-section-instance-list.png)

![Dev Studio — Section Designer — Design Tab](../../../screenshots/73-section-designer-design-tab.png)

*Hình: Section — Instance List & Design Tab*


#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên section |

| `appliesTo` | String | Có | Class áp dụng |

| `sectionType` | ENUM(`FORM`, `VIEW`, `LIST`, `DETAILS`, `SUMMARY`, `CONFIRM`) | Có | Loại section |

| `rootLayout` | LayoutNode | Có | Layout gốc (cây lồng nhau) |

| `rootLayout.type` | ENUM (xem Layout Types) | Có | Loại layout |

| `rootLayout.children` | Array\<LayoutNode \| FieldNode\> | Có | Các node con |

| `rootLayout.visibility.whenRule` | String | Không | When rule |

| `rootLayout.visibility.mode` | ENUM(`SHOW`, `HIDE`, `DISABLE`) | Không | Hành vi |


**Bảng Layout Types:**


| Layout Type | Mô Tả |

|-------------|--------|

| `SingleColumn` | 1 cột |

| `TwoColumn` | 2 cột (ratio: 50/50, 30/70, 70/30) |

| `ThreeColumn` | 3 cột |

| `Inline` | Fields nằm ngang |

| `Tabs` | Tab container |

| `Accordion` | Collapsible sections |

| `Grid` | Data grid (bảng) |

| `Repeating` | Repeating dynamic layout |

| `Card` | Card container |

| `Modal` | Modal dialog |


**Bảng Control Types:**


| Control | Mô Tả | Config chính |

|---------|--------|-------------|

| `TextInput` | Ô nhập text | `maxLength`, `placeholder`, `mask` |

| `TextArea` | Nhiều dòng | `rows`, `maxLength` |

| `NumberInput` | Ô nhập số | `min`, `max`, `step`, `format` |

| `CurrencyInput` | Tiền tệ | `currency`, `locale` |

| `DatePicker` | Chọn ngày | `minDate`, `maxDate`, `format` |

| `DateTimePicker` | Ngày giờ | `minDate`, `maxDate` |

| `Dropdown` | Chọn 1 | `options[]` / `dataPageRef` |

| `MultiSelect` | Chọn nhiều | `options[]` / `dataPageRef` |

| `RadioButtons` | Radio group | `options[]`, `layout` |

| `Checkbox` | Checkbox đơn | — |

| `Toggle` | Toggle switch | `onLabel`, `offLabel` |

| `FileUpload` | Upload file | `accept`, `maxSize`, `multiple` |

| `RichTextEditor` | Rich text | `toolbar[]` |

| `AutoComplete` | Autocomplete | `dataPageRef`, `displayProperty` |

| `Signature` | Chữ ký | `width`, `height` |

| `Rating` | Đánh giá sao | `maxStars` |

| `Slider` | Thanh trượt | `min`, `max`, `step` |

| `PhoneInput` | SĐT quốc tế | `defaultCountry` |

| `EmailInput` | Email | — |

| `ReadOnly` | Hiển thị only | `format` |

| `Button` | Nút bấm | `action`, `variant` |

| `SectionInclude` | Nhúng Section | `sectionName` |


#### Mô Tả Màn Hình Designer — Section Editor (Form Builder)


**Layout:** Canvas WYSIWYG (giữa) + Component palette (trái 250px) + Properties panel (phải 300px).


**Component Palette (trái):**

- **Layouts:** SingleColumn, TwoColumn, ThreeColumn, Tabs, Accordion, Grid, Card

- **Fields:** TextInput, NumberInput, DatePicker, Dropdown, Checkbox, FileUpload, RichText...

- **Advanced:** SectionInclude, Repeating, Modal, Button

- Drag-and-drop vào canvas


**Canvas (giữa — WYSIWYG):**

- Form preview gần giống thực tế. Drop zones highlight khi drag

- Click field → blue border + resize handles. Double-click → inline edit label

- Drag field giữa layout containers. Right-click → Cut, Copy, Paste, Delete, Wrap in Layout


**Properties Panel (phải):**

- **Field:** `propertyReference` (PropertyPicker), `label`, `required` (Toggle), `readOnly` (Toggle), Control config, Visibility (whenRule + mode), Validation, Styling (cssClass, width)

- **Layout:** Type, ratio/gap config, Visibility


**Toolbar:** Toggle "Preview" (end-user view), Toggle "Mobile" (responsive), "Source" (JSON), "Undo/Redo"


---


### Yêu Cầu G148: Rule-Obj-CaseType — Định Nghĩa Case Type (Chi Tiết Mở Rộng)


**Rule Type:** `Rule-Obj-CaseType`

**Nhóm:** Core Case Management

**Mục đích:** Blueprint hoàn chỉnh cho một loại Case — Stages, Processes, Steps, Status mapping, lifecycle. Rule type trung tâm của BPM Platform, tương đương Case Type trong Pega Infinity '25.

> **Tham khảo Pega — Case Type Instance List & Workflow Designer:**

![Dev Studio — Danh sách Case Type instances](../../../screenshots/G-EXT-036-case-type-instance-list.png)

![Dev Studio — Case Type Workflow Designer](../../../screenshots/03-case-type-workflow-designer.png)

*Hình: Case Type — Instance List & Workflow Designer*

#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên Case Type (VD: `Work-Loan`) |

| `displayName` | String | Có | Tên hiển thị |

| `icon` | String | Không | Icon/emoji |

| `caseIdPrefix` | String | Có | Prefix cho Case ID (VD: `C-`, `L-`) |

| `stages` | Array\<StageDef\> | Có | Danh sách Stages |

| `stages[].id` | String | Có | Stage ID |

| `stages[].name` | String | Có | Tên stage |

| `stages[].transitionType` | ENUM(`AUTO`, `MANUAL`, `CONDITIONAL`) | Có | Loại chuyển tiếp |

| `stages[].transitionCondition` | String | Không | When rule (cho CONDITIONAL) |

| `stages[].processes` | Array\<ProcessDef\> | Có | Processes trong stage |

| `stages[].processes[].name` | String | Có | Tên process |

| `stages[].processes[].flowRule` | String | Có | Reference đến Flow |

| `stages[].processes[].executionMode` | ENUM(`SEQUENTIAL`, `PARALLEL`) | Không | Chế độ chạy |

| `stages[].entryAction` | String | Không | Activity/DT khi vào stage |

| `stages[].exitAction` | String | Không | Activity/DT khi rời stage |

| `caseStatusMap` | Array\<StatusMapping\> | Có | Mapping stage → status |

| `caseStatusMap[].stage` | String | Có | Stage ID |

| `caseStatusMap[].status` | String | Có | Status (VD: `New`, `Open`, `Pending-Approval`, `Resolved-Completed`) |

| `caseStatusMap[].statusCategory` | ENUM(`NEW`, `OPEN`, `PENDING`, `RESOLVED`) | Có | Category |

| `initialStatus` | String | Có | Status ban đầu (phải là `New`) |

| `resolvedStatuses` | Array\<String\> | Có | Resolved statuses |

| `alternateStages` | Array\<AlternateStageDef\> | Không | Alternate stages (Withdraw, Reject) |

| `childCaseTypes` | Array\<ChildCaseDef\> | Không | Child case types |

| `childCaseTypes[].caseType` | String | Có | Reference child Case Type |

| `childCaseTypes[].creationMode` | ENUM(`MANUAL`, `AUTO_AT_STAGE`, `CONDITIONAL`) | Có | Khi nào tạo child |

| `slaRef` | String | Không | Default SLA |

| `securityPolicies` | Array\<String\> | Không | Access policy references |

| `auditEnabled` | Boolean | Có | Bật audit trail |

| `lockingMode` | ENUM(`OPTIMISTIC`, `PESSIMISTIC`, `NONE`) | Không | Chế độ lock |


#### Mô Tả Màn Hình Designer — Case Type Designer (Constellation UI)


> **Tuân thủ:** Case Type Conventions (Section 8.1 trong steering).


**Header:**

- Icon (EmojiPicker) + `displayName` (Editable — large font) + Version badge

- Nút "Save" (primary), "Run" (tạo test case), "Actions" (Delete, Export, Clone)

- **Tabs:** Workflow | Data Model | Views | Settings


**Tab 1: Workflow (Life Cycle Designer)**


*Pipeline Canvas (horizontal scrollable):*

- Stages dạng cột ngang (Kanban pipeline)

- **Stage Column:** Header = name (editable) + transition badge (Auto ⚡ / Manual 👆 / Conditional ❓). Menu ⋮. Body = Processes xếp dọc

- **Process Card:** Header = name + mode icon (Sequential ➡ / Parallel ⫘). Body = Step cards

- **Step Card:** Icon theo type (👤 Assignment, ⚙ Automation, ✅ Approval, 📧 Email, 🔄 Sub-process) + Label

- Nút "+ Add Step" cuối process, "+ Add Stage" cuối pipeline

- **Alternate Stages:** Bên dưới pipeline, cards nhỏ hơn, màu khác (đỏ Reject, xám Withdraw)


*Context Panel (Right Drawer — 350px):*

- **Stage:** `name`, `transitionType`, `transitionCondition`, `entryAction`/`exitAction`, status mapping

- **Process:** `name`, `flowRule` (FlowPicker), `executionMode` (Toggle)

- **Step:** type, FlowAction, Router, SLA, View (SectionPicker)


**Tab 2: Data Model**

- Bảng: Field Name | Type | Mode | Required | Description. Nút "+ Add Field"

- Filter: All / Custom / System / Inherited. Search bar


**Tab 3: Views**

- Section cards: Name | Type (Create/Perform/Review/Confirm) | Used in Steps

- Nút "+ Create View" → Section Editor (G147)


**Tab 4: Settings**

- **General:** `caseIdPrefix`, `lockingMode`, `auditEnabled`

- **SLA:** `slaRef` (SLAPicker)

- **Security:** Access Policy picker

- **Child Cases:** Bảng: Child Type | Creation Mode | Stage


---


### Yêu Cầu G149: Rule-Obj-Class — Định Nghĩa Class (Chi Tiết Mở Rộng)


**Rule Type:** `Rule-Obj-Class`

**Nhóm:** Core Data Model

> **Tham khảo Pega — Class Instance List & Definition:**

![Dev Studio — Danh sách Class instances](../../../screenshots/21-class-instance-list.png)

![Dev Studio — Class Definition — General Detail](../../../screenshots/50-class-definition-general-detail.png)

*Hình: Class — Instance List & Definition General Detail*

> **Xem thêm:** G1 cho JSONB schema cơ bản. Phần này bổ sung Designer Screen chi tiết.


#### Mô Tả Màn Hình Designer Mở Rộng — Class Explorer & Editor


**Layout:** Split view — Class Tree (trái 300px) + Class Detail (phải).


**Class Tree Panel (trái):**

- Cây phân cấp: `@baseclass` → `Work-` 💼, `Data-` 📊, `Embed-` 📎, `Code-` 🔧, `Rule-` ⚙

- Expand/collapse, Search, Right-click (New Subclass, Delete, View Rules)

- Color: Abstract = italic, Concrete = bold, System = grey


**Class Detail Tabs:**

- Tab 1: **Definition** — `className`, `classType`, `parentClass` (tree dropdown), `patternInheritance` (Toggle + inheritance chain diagram), `directInheritance`, `description`, `implementsInterfaces`. **Inheritance Diagram:** Current → Parent → ... → @baseclass

- Tab 2: **Properties** — Bảng: Name | Type | Mode | Page Class | Source (Own/Inherited). Filter, "+ Add Property", bulk actions

- Tab 3: **Rules** — Grouped by type: Activities | DTs | Flows | Sections | When Rules... Click → navigate

- Tab 4: **Database** — Table mapping, exposed columns, "Generate DDL"


---


### Yêu Cầu G150: Rule-Obj-Property — Định Nghĩa Property (Chi Tiết Mở Rộng)


**Rule Type:** `Rule-Obj-Property`

**Nhóm:** Core Data Model

**Mục đích:** Định nghĩa trường dữ liệu thuộc Class — đơn vị dữ liệu nhỏ nhất.

> **Tham khảo Pega — Property Instance List & Editor:**

![Dev Studio — Danh sách Property instances](../../../screenshots/G-EXT-003-property-instance-list.png)

![Dev Studio — Property Editor — General Simple](../../../screenshots/G-EXT-004-property-editor-general-simple.png)

*Hình: Property — Instance List & Editor General*

#### Bảng Properties (JSONB Content Schema) — Mở Rộng


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `propertyName` | String | Có | Tên property |

| `appliesTo` | String | Có | Class chứa property |

| `dataType` | ENUM(`TEXT`, `INTEGER`, `DECIMAL`, `BOOLEAN`, `DATETIME`, `DATE`, `TIME`, `IDENTIFIER`, `PASSWORD`) | Có | Kiểu dữ liệu |

| `mode` | ENUM(`SINGLE_VALUE`, `PAGE`, `PAGE_LIST`, `PAGE_GROUP`, `JAVA_OBJECT`) | Có | Mode lưu trữ |

| `pageClass` | String | Không | Class (bắt buộc nếu mode ≠ SINGLE_VALUE) |

| `maxLength` | Integer | Không | Độ dài tối đa (TEXT) |

| `precision` | Integer | Không | Số thập phân (DECIMAL) |

| `defaultValue` | Any | Không | Giá trị mặc định |

| `required` | Boolean | Không | Bắt buộc |

| `uiControl` | String | Không | Control mặc định |

| `validationRule` | String | Không | Validate rule reference |

| `allowedValues.type` | ENUM(`FIELD_VALUE`, `DATA_PAGE`, `EXPRESSION`) | Không | Nguồn allowed values |

| `allowedValues.source` | String | Không | Source reference |

| `isExposed` | Boolean | Không | Expose thành DB column |

| `exposedColumnName` | String | Không | Tên column |

| `isEncrypted` | Boolean | Không | Mã hóa khi lưu |

| `isPrivate` | Boolean | Không | Ẩn khỏi trace |

| `historyTracking` | Boolean | Không | Theo dõi lịch sử |


#### Mô Tả Màn Hình Designer


**Tabs:**

- Tab 1: **General** — `propertyName` (camelCase), `dataType` (Dropdown + icon), `mode` (Radio), `pageClass` (conditional), `description`. Type-specific: TEXT→maxLength, DECIMAL→precision

- Tab 2: **Constraints** — `required`, `defaultValue`, `validationRule` (Picker), `allowedValues` (Type radio + source picker + preview)

- Tab 3: **UI** — `uiControl` (Dropdown filtered by dataType). Control preview

- Tab 4: **Advanced** — `isExposed` + `exposedColumnName`, `isEncrypted` (warning), `isPrivate` (warning), `historyTracking`

- Tab 5: **Where Used** — Sections | DTs | Activities | When Rules | Reports (grouped, clickable)


---


### Yêu Cầu G151: Rule-Declare-Pages — Data Page (Chi Tiết Mở Rộng)


**Rule Type:** `Rule-Declare-Pages`

**Nhóm:** Data Virtualization

**Mục đích:** Data Page — lớp cache thông minh cho dữ liệu tham chiếu. Tự động load từ nguồn (REST, SQL, Activity, Report) và cache theo scope. Tương đương Data Page (D_ prefix) trong Pega.

> **Tham khảo Pega — Data Page Instance List & Definition:**

![Dev Studio — Danh sách Data Page instances](../../../screenshots/G-EXT-009-data-page-instance-list.png)

![Dev Studio — Data Page Definition Tab](../../../screenshots/G-EXT-010-data-page-definition-tab.png)

*Hình: Data Page — Instance List & Definition Tab*

#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên (phải bắt đầu `D_`) |

| `structure` | ENUM(`PAGE`, `PAGE_LIST`, `PAGE_GROUP`) | Có | Cấu trúc |

| `objectClass` | String | Có | Class dữ liệu |

| `scope` | ENUM(`THREAD`, `REQUESTOR`, `NODE`) | Có | Phạm vi cache |

| `accessMode` | ENUM(`READ_ONLY`, `EDITABLE`) | Có | Chế độ truy cập |

| `refreshStrategy.type` | ENUM(`RELOAD_IF_OLDER_THAN`, `RELOAD_ONCE_PER_INTERACTION`, `DO_NOT_RELOAD`, `MANUAL`) | Có | Loại refresh |

| `refreshStrategy.minutes` | Integer | Không | Cache time (phút) |

| `dataSource.type` | ENUM(`REST_CONNECTOR`, `SQL_CONNECTOR`, `ACTIVITY`, `REPORT_DEFINITION`, `DATA_TRANSFORM`, `LOOKUP`) | Có | Loại nguồn |

| `dataSource.connectorName` | String | Không | Connector name |

| `dataSource.activityName` | String | Không | Activity name |

| `dataSource.reportName` | String | Không | Report name |

| `dataSource.requestDataTransform` | String | Không | DT chuẩn bị request |

| `dataSource.responseDataTransform` | String | Không | DT map response |

| `parameters[].name` | String | Có | Tên tham số |

| `parameters[].type` | String | Có | Kiểu |

| `parameters[].required` | Boolean | Có | Bắt buộc |

| `loadOnStartup` | Boolean | Không | Load khi khởi tạo |

| `editDataTransform` | String | Không | DT khi save editable |


#### Mô Tả Màn Hình Designer


**Tabs:**

- Tab 1: **Definition** — `name` (auto-prefix D_), `structure` (Radio + icon), `objectClass` (ClassPicker), `scope` (Dropdown + tooltip), `accessMode` (Toggle), `loadOnStartup`. **Scope Diagram:** Thread ⊂ Requestor ⊂ Node

- Tab 2: **Data Source** — `type` (Dropdown + icon: 🌐 REST, 🗄 SQL, ⚙ Activity, 📊 Report, 🔄 DT, 🔍 Lookup). Conditional fields theo type. Nút "Test Data Source" → JSON preview

- Tab 3: **Parameters** — Bảng: Name | Type | Required | Default

- Tab 4: **Refresh** — `refreshStrategy.type`, `minutes` (conditional). Cache status panel

- Tab 5: **Test** — Nhập params → Load → JSON tree / Table view. Load time, record count


---


### Yêu Cầu G152: Rule-Declare-DecisionTable — Bảng Quyết Định (Chi Tiết Mở Rộng)


**Rule Type:** `Rule-Declare-DecisionTable`

**Nhóm:** Decision & Logic

**Mục đích:** Bảng quyết định dạng ma trận — conditions (columns) × rows → results. Hỗ trợ First Hit, All Hits, Best Hit. Tương đương Decision Table trong Pega.

> **Tham khảo Pega — Decision Table Instance List & Designer:**

![Dev Studio — Danh sách Decision Table instances](../../../screenshots/G-EXT-020-decision-table-instance-list.png)

![Dev Studio — Decision Table Designer — Table Tab](../../../screenshots/G-EXT-021-decision-table-designer-table-tab.png)

*Hình: Decision Table — Instance List & Table Tab*

#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên |

| `appliesTo` | String | Có | Class áp dụng |

| `evaluationStrategy` | ENUM(`FIRST_HIT`, `ALL_HITS`, `BEST_HIT`) | Có | Chiến lược |

| `conditions[].property` | String | Có | Property so sánh |

| `conditions[].operator` | ENUM(`==`, `!=`, `>`, `<`, `>=`, `<=`, `IN`, `NOT_IN`, `BETWEEN`, `CONTAINS`, `STARTS_WITH`, `IS_BLANK`) | Có | Toán tử |

| `conditions[].dataType` | ENUM(`TEXT`, `INTEGER`, `DECIMAL`, `BOOLEAN`, `DATETIME`) | Có | Kiểu |

| `resultColumns[].property` | String | Có | Property kết quả |

| `resultColumns[].dataType` | String | Có | Kiểu kết quả |

| `rows[].conditions` | Array\<Any\> | Có | Giá trị điều kiện |

| `rows[].results` | Array\<Any\> | Có | Giá trị kết quả |

| `rows[].priority` | Integer | Không | Ưu tiên (BEST_HIT) |

| `defaultResults` | Array\<Any\> | Không | Kết quả mặc định |


#### Mô Tả Màn Hình Designer — Decision Table Editor


**Layout:** Bảng spreadsheet (giống Excel).


**Table:**

- **Condition columns** (header xanh nhạt): Property + Operator icon

- **Result columns** (header xanh lá nhạt): Property name

- **Data rows:** Editable inline. Empty cell = wildcard (any)

- **Default row:** Background vàng, label "Otherwise"


**Toolbar:**

- `evaluationStrategy` (Dropdown + tooltip)

- "+ Add Condition Column", "+ Add Result Column", "+ Add Row"

- "Delete Row/Column", "Move Up/Down" (quan trọng cho FIRST_HIT)

- "Test" → nhập values → highlight matched rows → show result

- "Import CSV" / "Export CSV"


**Đặc biệt:** Drag rows (ảnh hưởng FIRST_HIT), drag columns, cell validation (đỏ nếu invalid), conflict detection (vàng nếu trùng conditions)


---


### Yêu Cầu G153: Rule-Obj-FlowAction — Hành Động Trong Assignment (Chi Tiết Mở Rộng)


**Rule Type:** `Rule-Obj-FlowAction`

**Nhóm:** Process & Logic

**Mục đích:** Hành động user thực hiện tại Assignment step — form (Section), pre/post processing, action buttons. Cầu nối giữa Flow và Section.

> **Tham khảo Pega — FlowAction Instance List & Designer:**

![Dev Studio — Danh sách FlowAction instances](../../../screenshots/G-EXT-043-flow-action-instance-list.png)

![Dev Studio — FlowAction Designer Detail](../../../screenshots/77-flow-action-designer-detail.png)

*Hình: FlowAction — Instance List & Designer Detail*

#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên flow action |

| `appliesTo` | String | Có | Class áp dụng |

| `sectionName` | String | Có | Section hiển thị |

| `preProcessing.dataTransform` | String | Không | DT chạy trước |

| `preProcessing.activity` | String | Không | Activity chạy trước |

| `postProcessing.dataTransform` | String | Không | DT chạy sau |

| `postProcessing.activity` | String | Không | Activity chạy sau |

| `postProcessing.validateRule` | String | Không | Validate trước commit |

| `actionButtons` | Array\<ActionButton\> | Có | Nút hành động |

| `actionButtons[].label` | String | Có | Nhãn (VD: `Approve`) |

| `actionButtons[].action` | ENUM(`SUBMIT`, `REJECT`, `SAVE`, `CANCEL`, `CUSTOM`) | Có | Loại |

| `actionButtons[].variant` | ENUM(`PRIMARY`, `SECONDARY`, `DANGER`, `LINK`) | Không | Style |

| `actionButtons[].confirmMessage` | String | Không | Xác nhận |

| `actionButtons[].postActivity` | String | Không | Activity riêng cho button |

| `enableSaveForLater` | Boolean | Không | Lưu tạm |

| `enableAttachments` | Boolean | Không | Đính kèm file |

| `instructions` | String | Không | Hướng dẫn |


#### Mô Tả Màn Hình Designer


**Tabs:**

- Tab 1: **Form** — `sectionName` (Picker + preview), `instructions` (RichText). Form preview nhúng

- Tab 2: **Processing** — Pre: DT → Activity → Show Form. Post: Validate → DT → Activity → Continue. Execution order diagrams

- Tab 3: **Actions** — Bảng buttons: Label | Type | Variant | Confirm | Post Activity. Drag reorder. Button preview. Toggles: `enableSaveForLater`, `enableAttachments`


---


### Yêu Cầu G154: Rule-Obj-SLADefinition — SLA (Chi Tiết Mở Rộng)


**Rule Type:** `Rule-Obj-SLADefinition`

**Nhóm:** SLA & Escalation

**Mục đích:** Goal, Deadline, Passed-Deadline với actions tự động (notification, escalation, urgency increase).

> **Tham khảo Pega — SLA Instance List & Designer:**

![Dev Studio — Danh sách SLA instances](../../../screenshots/G-EXT-045-sla-instance-list.png)

![Dev Studio — SLA Designer — General Tab](../../../screenshots/G-EXT-046-sla-designer-general-tab.png)

*Hình: SLA — Instance List & General Tab*

#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên SLA |

| `appliesTo` | String | Có | Class áp dụng |

| `slaType` | ENUM(`ASSIGNMENT`, `CASE`, `STAGE`) | Có | Áp dụng cho |

| `goal.days` / `hours` / `minutes` | Integer | Không | Thời gian goal |

| `goal.useBusinessCalendar` | Boolean | Không | Lịch làm việc |

| `goal.action` | String | Không | Activity/Notification |

| `goal.urgencyIncrease` | Integer | Không | Tăng urgency |

| `deadline.days` / `hours` / `minutes` | Integer | Không | Thời gian deadline |

| `deadline.useBusinessCalendar` | Boolean | Không | Lịch làm việc |

| `deadline.action` | String | Không | Activity/Notification |

| `deadline.urgencyIncrease` | Integer | Không | Tăng urgency |

| `passedDeadline.repeats` | Boolean | Không | Lặp lại |

| `passedDeadline.intervalHours` | Integer | Không | Chu kỳ lặp |

| `passedDeadline.action` | String | Không | Activity/Notification |

| `passedDeadline.urgencyIncrease` | Integer | Không | Tăng urgency mỗi lần |

| `passedDeadline.maxRepeats` | Integer | Không | Tối đa lần lặp |


#### Mô Tả Màn Hình Designer — SLA Editor


**Visual Timeline (trên cùng):**

- Horizontal bar: 🟢 Goal (xanh) → 🟡 Deadline (vàng) → 🔴 Passed Deadline (đỏ + repeating arrows)

- Mỗi milestone: thời gian, action icon, urgency badge. Drag milestones để thay đổi


**Form Sections:**

- **Goal** (border xanh): days/hours/minutes, `useBusinessCalendar`, `action` (Picker), `urgencyIncrease` (Slider)

- **Deadline** (border vàng): tương tự Goal

- **Passed Deadline** (border đỏ): `repeats` (Toggle), `intervalHours`, `maxRepeats`, `action`, `urgencyIncrease`


**Validation:** Goal < Deadline. Ít nhất 1 milestone phải có


---


### Yêu Cầu G155: Rule-Obj-Report-Definition — Báo Cáo (Chi Tiết Mở Rộng)


**Rule Type:** `Rule-Obj-Report-Definition`

**Nhóm:** Reporting & Analytics

**Mục đích:** Báo cáo — columns, filters, sorting, grouping, summaries, charts. Hỗ trợ List, Summary, Chart.

> **Tham khảo Pega — Report Definition Instance List & Designer:**

![Dev Studio — Danh sách Report Definition instances](../../../screenshots/42-report-definition-instance-list.png)

![Dev Studio — Report Definition Designer](../../../screenshots/43-report-definition-designer.png)

*Hình: Report Definition — Instance List & Designer*

#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên report |

| `appliesTo` | String | Có | Class nguồn |

| `reportType` | ENUM(`LIST`, `SUMMARY`, `CHART`) | Có | Loại |

| `columns[].property` | String | Có | Property path |

| `columns[].heading` | String | Có | Tiêu đề cột |

| `columns[].sortable` | Boolean | Không | Cho phép sort |

| `columns[].format` | String | Không | Format hiển thị |

| `filters.logicString` | String | Không | Logic (VD: `A AND (B OR C)`) |

| `filters.conditions.<id>.property` | String | Có | Property filter |

| `filters.conditions.<id>.operator` | ENUM(`==`, `!=`, `>`, `<`, `IN`, `BETWEEN`, `LIKE`, `IS_NULL`, `LAST_N_DAYS`, `THIS_MONTH`) | Có | Toán tử |

| `filters.conditions.<id>.isPrompted` | Boolean | Không | User nhập khi chạy |

| `sorting[].property` | String | Có | Sort property |

| `sorting[].direction` | ENUM(`ASC`, `DESC`) | Có | Hướng |

| `groupBy` | Array\<String\> | Không | Group by (SUMMARY) |

| `summaries[].property` | String | Có | Property tổng hợp |

| `summaries[].function` | ENUM(`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`, `COUNT_DISTINCT`) | Có | Hàm |

| `chartConfig.chartType` | ENUM(`BAR`, `LINE`, `PIE`, `DONUT`, `AREA`, `STACKED_BAR`, `SCATTER`) | Không | Loại chart |

| `chartConfig.xAxis` | String | Không | Trục X |

| `chartConfig.yAxis` | String | Không | Trục Y |

| `maxRows` | Integer | Không | Giới hạn (mặc định 500) |

| `exportFormats` | Array\<ENUM\> | Không | `CSV`, `EXCEL`, `PDF` |


#### Mô Tả Màn Hình Designer — Report Designer


**Layout:** Column picker (trái 250px) + Preview (giữa) + Properties (phải 300px).


**Column Picker:** Property tree, drag-and-drop vào Preview, search, grouped


**Preview:** LIST = table preview. SUMMARY = grouped table. CHART = interactive chart


**Properties Panel:** Column: heading, width, sortable, format, linkTo. Report-level: type, maxRows, pagination, exportFormats


**Tabs bên dưới:** Filters (visual builder + logic string) | Sorting (drag reorder) | Grouping + Summaries (SUMMARY only) | Chart config (CHART only)


**Toolbar:** "Run" (real data), "Export", "Schedule" (cron), "Save as Dashboard Widget"


---


### Yêu Cầu G156: Rule-Connect-REST — REST Connector (Tham Chiếu Chéo)


**Rule Type:** `Rule-Connect-REST`

**Nhóm:** Integration


> **Xem chi tiết đầy đủ tại:** Yêu Cầu G23 trong phần Integration Connectors.


**Bổ sung tính năng nâng cao:**


1. **Request Builder:** Headers (Key-Value), Query Params (encode toggle), Body Builder (JSON editor / Form Data / XML / "Map from Clipboard")

2. **Response Mapping:** JSON Path Mapper (visual tree → drag to PropertyPicker), Error Handling (Status Code Range → Action table), Response DT

3. **Testing Console:** "Send Request" → full HTTP request/response display, status badge, response time, history (10 recent)


---


### Yêu Cầu G157: Rule-Obj-Validate — Quy Tắc Kiểm Tra (Chi Tiết Mở Rộng)


**Rule Type:** `Rule-Obj-Validate`

**Nhóm:** Data Quality & Validation

**Mục đích:** Tập hợp validation rules — required, format, range, cross-field, custom conditions.

> **Tham khảo Pega — Validate Instance List & Designer:**

![Dev Studio — Danh sách Validate instances](../../../screenshots/G-EXT-049-validate-instance-list.png)

![Dev Studio — Validate Designer — Validate Tab](../../../screenshots/G-EXT-050-validate-designer-validate-tab.png)

*Hình: Validate — Instance List & Validate Tab*

#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên validate rule |

| `appliesTo` | String | Có | Class áp dụng |

| `validations[].property` | String | Có | Property cần validate |

| `validations[].type` | ENUM(`REQUIRED`, `FORMAT`, `RANGE`, `LENGTH`, `CUSTOM`, `CROSS_FIELD`, `UNIQUE`) | Có | Loại |

| `validations[].format` | ENUM(`REGEX`, `EMAIL`, `PHONE`, `URL`, `DATE`, `NUMERIC`) | Không | Format (cho FORMAT) |

| `validations[].pattern` | String | Không | Regex (cho REGEX) |

| `validations[].min` / `max` | Any | Không | Range |

| `validations[].minLength` / `maxLength` | Integer | Không | Length |

| `validations[].condition` | String | Không | When rule (CUSTOM) |

| `validations[].crossFieldExpression` | String | Không | Expression (CROSS_FIELD) |

| `validations[].errorMessage` | String | Có | Message lỗi |

| `validations[].severity` | ENUM(`ERROR`, `WARNING`, `INFO`) | Không | Mức độ |

| `validations[].whenCondition` | String | Không | Conditional validation |

| `stopOnFirstError` | Boolean | Không | Dừng khi gặp lỗi đầu |


#### Mô Tả Màn Hình Designer


**Table Columns:** # | Property (Picker) | Type (Dropdown) | Config (dynamic) | Error Message | Severity (🔴/🟡/🔵) | When | Enabled


**Toolbar:** "+ Add Validation", `stopOnFirstError` (Toggle), "Test" (nhập values → pass/fail per rule), "Import from Class" (auto-generate)


---


### Yêu Cầu G158: Rule-Obj-Corr — Correspondence / Email Template (Chi Tiết Mở Rộng)


**Rule Type:** `Rule-Obj-Corr`

**Nhóm:** Notification & Communication

**Mục đích:** Template cho email, SMS, push, in-app, letter. Merge fields, rich HTML, attachments, multi-language.

> **Tham khảo Pega — Correspondence Instance List & Designer:**

![Dev Studio — Danh sách Correspondence instances](../../../screenshots/G-EXT-037-correspondence-instance-list.png)

![Dev Studio — Correspondence Designer — Corr Tab](../../../screenshots/G-EXT-038-correspondence-designer-corr-tab.png)

*Hình: Correspondence — Instance List & Corr Tab*

#### Bảng Properties (JSONB Content Schema)


| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên correspondence |

| `appliesTo` | String | Có | Class áp dụng |

| `channel` | ENUM(`EMAIL`, `SMS`, `PUSH`, `IN_APP`, `LETTER`) | Có | Kênh gửi |

| `subject` | String | Không | Tiêu đề (EMAIL) — hỗ trợ `<<.PropertyName>>` |

| `body` | String | Có | Nội dung (HTML/plain text) |

| `bodyFormat` | ENUM(`HTML`, `PLAIN_TEXT`, `RICH_TEXT`) | Có | Định dạng |

| `mergeFields[].placeholder` | String | Có | `<<.Customer.FullName>>` |

| `mergeFields[].property` | String | Có | Property path |

| `mergeFields[].format` | String | Không | Format |

| `mergeFields[].defaultValue` | String | Không | Default nếu blank |

| `recipients.to[].type` | ENUM(`PROPERTY`, `STATIC`, `OPERATOR`, `WORK_GROUP`) | Có | Nguồn email |

| `recipients.to[].value` | String | Có | Value |

| `attachments[].type` | ENUM(`CASE_ATTACHMENT`, `GENERATED_PDF`, `STATIC_FILE`) | Có | Loại |

| `attachments[].source` | String | Có | Source reference |

| `fromAddress` | String | Không | Email gửi |

| `locale` | String | Không | Ngôn ngữ mặc định |

| `localizedVersions[].locale` | String | Có | Locale code |

| `localizedVersions[].subject` | String | Không | Subject bản dịch |

| `localizedVersions[].body` | String | Có | Body bản dịch |


#### Mô Tả Màn Hình Designer


**Tabs:**

- Tab 1: **Content** — `channel` (Dropdown + icon), `subject` (Text + "Insert Merge Field"). Body: WYSIWYG Rich Text Editor (HTML) hoặc TextArea + char counter (SMS/PUSH). Merge Fields sidebar

- Tab 2: **Recipients** (EMAIL) — TO/CC/BCC tables: Type | Value. `fromAddress`, `replyTo`

- Tab 3: **Attachments** — Bảng: Type | Source | Description

- Tab 4: **Localization** — Locale dropdown, side-by-side: Original | Translation. "+ Add Language"

- Tab 5: **Preview & Test** — Rendered template preview (email client mockup). "Send Test" → email address → send status


---


### Tổng Kết Phần G Mở Rộng (G126-G158)


Phần mở rộng bổ sung chi tiết cho **33 Rule Types** (G126-G158), nâng tổng số Rule Types được đặc tả chi tiết trong BRD lên **158 Rule Types**:


- **System Administration (G126-G137):** System, Node, RequestorPool, RequestorType, Database, Dictionary, Password Policy, Certificate, JNDI, JMS, MQ Server, MQ Message

- **Decision & Analytics (G138-G143):** Decision Tree, Scorecard, Contact Policy, Decision Context, Predictive Model, Text Analyzer

- **Core Processing (G144-G148):** Data Transform (Action Types), Flow (Shape Types + Flow Designer), Activity (Method Catalog), Section (Layout Types + Control Types + Form Builder), Case Type (Constellation UI Designer)

- **Data Model (G149-G150):** Class (Class Explorer), Property (full editor)

- **Data & Decision (G151-G152):** Data Page (Data Source types), Decision Table (Spreadsheet Editor)

- **Process & SLA (G153-G154):** FlowAction, SLA Definition (Visual Timeline)

- **Reporting & Communication (G155-G158):** Report Definition (Report Designer), REST Connector (cross-ref G23), Validate Rule, Correspondence (Rich Editor + Localization)


> **Lưu ý cho Developer:** Mỗi Designer Screen mô tả đủ chi tiết để implement thành React component trong Dev Studio. Các shared components (PropertyPicker, ClassPicker, WhenRulePicker, DataTransformPicker, ActivityPicker, FlowPicker, SectionPicker, ConnectorPicker...) nên được xây dựng tái sử dụng.


---
