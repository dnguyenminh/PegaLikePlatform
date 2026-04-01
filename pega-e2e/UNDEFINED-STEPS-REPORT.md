# Undefined Steps Report — Round 1 Static Analysis

**Total steps:** 3696
**Defined:** 3226 (87.3%)
**Undefined:** 470 (12.7%)

## Top Undefined Patterns (need step defs)

| Count | Pattern | Action |
|-------|---------|--------|
| 10 | `tôi thấy thông báo lỗi` | NEW STEP DEF |
| 8 | `tôi mở rule đó và` | NEW STEP DEF |
| 7 | `tôi điều hướng đến trang` | NEW STEP DEF |
| 5 | `tôi render template "LoanApproved" lần` | NEW STEP DEF |
| 5 | `tôi sửa thông tin và` | NEW STEP DEF |
| 4 | `flow advance đến shape tiếp` | NEW STEP DEF |
| 4 | `tôi evaluate Decision Table "RiskAssessment"` | NEW STEP DEF |
| 4 | `"tôi thấy thông báo "Flow` | NEW STEP DEF |
| 4 | `tôi đã tạo case với` | NEW STEP DEF |
| 3 | `tôi evaluate When Rule "IsEligible"` | NEW STEP DEF |
| 3 | `hệ thống có notification template` | NEW STEP DEF |
| 3 | `tôi điều hướng đến Class` | NEW STEP DEF |
| 3 | `tôi chọn loại class "Data"` | NEW STEP DEF |
| 3 | `tôi thêm condition column với` | NEW STEP DEF |
| 3 | `tôi thêm result column với` | NEW STEP DEF |
| 3 | `stage "Thu Thập Hồ Sơ"` | NEW STEP DEF |
| 3 | `tôi click vào stage "Thu` | NEW STEP DEF |
| 3 | `tôi nhấn nút "Specialize by` | NEW STEP DEF |
| 3 | `form hiển thị badge "Circumstanced"` | NEW STEP DEF |
| 3 | `ghi nhận urgency ban đầu` | NEW STEP DEF |
| 2 | `tôi tạo rule trong Ruleset` | NEW STEP DEF |
| 2 | `có rule "pyDefault" cho class` | NEW STEP DEF |
| 2 | `có rule "ShadowTest" cho class` | NEW STEP DEF |
| 2 | `tôi evaluate When Rule "HasException"` | NEW STEP DEF |
| 2 | `hệ thống đã có view` | NEW STEP DEF |
| 2 | `tôi gọi GET /api/dx/view/PersonalLoanReview` | NEW STEP DEF |
| 2 | `response chứa "metadata" với sections` | NEW STEP DEF |
| 2 | `response chứa "data" map` | NEW STEP DEF |
| 2 | `response chứa "actions" list` | NEW STEP DEF |
| 2 | `tôi gọi POST /api/dx/case/{caseId}/view với` | NEW STEP DEF |

## By Area

- **rules**: 271 undefined steps
- **ui**: 65 undefined steps
- **core**: 37 undefined steps
- **sla**: 20 undefined steps
- **notification**: 19 undefined steps
- **journey**: 11 undefined steps
- **decision**: 10 undefined steps
- **dx**: 9 undefined steps
- **workflow**: 8 undefined steps
- **data**: 7 undefined steps
- **case**: 6 undefined steps
- **agentic**: 2 undefined steps
- **integration**: 2 undefined steps
- **security**: 2 undefined steps
- **reporting**: 1 undefined steps

## All Undefined Steps


### features/agentic/blueprint-copilot.feature

- L11: `Và response chứa stages list (ít nhất 3 stages)`
- L23: `Thì response chứa message (text response)`

### features/case/alternate-stage-reopen.feature

- L33: `Và không thể advance thêm (response 409)`

### features/case/assignment-routing.feature

- L42: `Cho có assignment OPEN gán cho tôi`
- L51: `Thì flow advance đến shape tiếp theo`

### features/case/case-locking.feature

- L21: `Và "user1" và "user2" cùng mở case (version 1)`
- L22: `Khi "user1" save thành công (version → 2)`
- L24: `Thì response status là 409 (version conflict)`

### features/core/circumstance-rules.feature

- L15: `Thì kết quả trả về circumstanced rule (không phải base)`
- L31: `Và có Property circumstanced rule "FeeCalc" (priority 2)`
- L32: `Và có Template circumstanced rule "FeeCalc" (priority 3)`
- L34: `Thì kết quả trả về Template circumstanced rule (priority cao hơn)`

### features/core/class-hierarchy.feature

- L9: `Khi tôi tạo class "Work-E2E-Test" với type CONCRETE inherits từ "@baseclass"`
- L20: `Cho có class hierarchy: "Work-E2E-A" → "Work-E2E-B" → "@baseclass"`
- L21: `Khi tôi lấy inheritance chain của "Work-E2E-A"`
- L22: `Thì chain kết thúc bằng "@baseclass"`
- L29: `Cho có class "Work-E2E-X" inherits từ "Work-E2E-Y"`
- L30: `Khi tôi cập nhật class "Work-E2E-Y" inherits từ "Work-E2E-X"`
- L32: `Và response chứa lỗi circular inheritance`

### features/core/event-bus.feature

- L21: `Thì event bị skip (không xử lý lần 2)`

### features/core/feature-toggle-settings.feature

- L27: `Thì get setting trả về "48" (cache invalidated)`

### features/core/rule-crud.feature

- L27: `Và response chứa validation error details`
- L69: `Cho tôi tạo rule với content JSON phức tạp`
- L70: `Khi tôi lấy rule vừa tạo`
- L71: `Thì content trả về tương đương content đã gửi`
- L81: `Cho có Ruleset "LockedRS" với status "LOCKED"`
- L82: `Khi tôi tạo rule trong Ruleset "LockedRS"`
- L86: `Cho có Ruleset "AvailableRS" với status "AVAILABLE"`
- L87: `Khi tôi tạo rule trong Ruleset "AvailableRS"`

### features/core/rule-resolution.feature

- L38: `Cho class "Custom-Widget" có directedInheritance "Work-Loan"`
- L46: `Cho có rule "pyDefault" cho class "Work-Loan" với content "parent"`
- L47: `Và có rule "pyDefault" cho class "Work-Loan-PersonalLoan" với content "child"`
- L49: `Thì kết quả trả về rule với content "child"`
- L53: `Cho có rule "ShadowTest" cho class "Work-Loan" với content "parent-val"`
- L54: `Và có rule "ShadowTest" cho class "Work-Loan-PersonalLoan" với content "child-val"`
- L61: `Cho có rule "TestRule" version "01.01.01" status AVAILABLE`
- L62: `Và có rule "TestRule" version "01.01.02" status AVAILABLE`
- L64: `Thì kết quả trả về version "01.01.02"`
- L67: `Cho có rule "DraftTest" version "01.01.01" status AVAILABLE`
- L75: `Cho có rule "DeprecTest" version "01.01.01" status AVAILABLE`
- L76: `Và có rule "DeprecTest" version "02.01.01" status DEPRECATED`
- L83: `Cho có rule "SharedRule" trong Application Ruleset "LoanApp"`
- L84: `Và có rule "SharedRule" trong Framework Ruleset "PegaFW"`
- L90: `Cho có rule "AppOnly" trong Application Ruleset "LoanApp"`
- L101: `Thì cả 2 lần trả về cùng kết quả`

### features/data/clipboard-operations.feature

- L31: `Khi tôi gọi getDecimal(".LoanAmount")`
- L32: `Thì kết quả là BigDecimal 500000000`

### features/data/data-page-transform.feature

- L11: `Khi tôi load Data Page "D_CustomerList" 2 lần`
- L12: `Thì data source chỉ được gọi 1 lần (cache hit lần 2)`
- L17: `Thì data source được gọi 2 lần`
- L22: `Thì data source được gọi 3 lần`

### features/data/declare-rules.feature

- L19: `Khi tôi set ".LoanAmount" = 100 (giá trị cũ cũng là 100)`

### features/decision/decision-evaluation.feature

- L9: `Cho hệ thống đã có Decision Table "RiskAssessment" với strategy FIRST_HIT`
- L13: `Khi tôi evaluate Decision Table "RiskAssessment" với inputs:`
- L19: `Khi tôi evaluate Decision Table "RiskAssessment" với inputs:`
- L26: `Khi tôi evaluate Decision Table "RiskAssessment" với inputs:`
- L33: `Khi tôi evaluate Decision Table "RiskAssessment" với inputs:`
- L41: `Khi tôi evaluate When Rule "IsEligible" với conditions:`
- L48: `Khi tôi evaluate When Rule "IsEligible" với conditions:`
- L56: `Khi tôi evaluate When Rule "HasException" với conditions:`
- L70: `Khi tôi evaluate When Rule "IsEligible" với conditions:`
- L78: `Khi tôi evaluate When Rule "HasException" với conditions:`

### features/dx/dx-api.feature

- L11: `Cho hệ thống đã có view "PersonalLoanReview" cho case type "Work-Loan-PersonalLoan"`
- L12: `Khi tôi gọi GET /api/dx/view/PersonalLoanReview`
- L13: `Thì response chứa "metadata" với sections và fields`
- L14: `Và response chứa "data" map`
- L15: `Và response chứa "actions" list`
- L20: `Cho hệ thống đã có view "PersonalLoanReview" cho case type "Work-Loan-PersonalLoan"`
- L21: `Khi tôi gọi GET /api/dx/view/PersonalLoanReview`
- L34: `Khi tôi gọi POST /api/dx/case/{caseId}/view với action "Submit" và data:`
- L43: `Khi tôi gọi POST /api/dx/case/{caseId}/view với action "Submit" và data:`

### features/integration/connector-execution.feature

- L36: `Khi tôi gọi POST /api/v1/connectors/TestableService/test`

### features/integration/mapping-parsing.feature

- L16: `Và item(1).Name = "Alice"`

### features/journey/developer-full-journey.feature

- L22: `Khi tôi tạo CaseType rule cho class "Work-MyApp-Order" với 2 stages`
- L23: `Và tôi tạo Flow rule "ProcessOrder" với Start → Assignment → End`
- L24: `Và tôi tạo Decision Table "ValidateOrder" với 2 rows`
- L25: `Và tôi tạo Section rule "OrderForm" với 3 fields`
- L26: `Thì tất cả rules có status AVAILABLE`
- L30: `Và tôi start flow "ProcessOrder"`
- L32: `Thì case được resolve thành công`
- L36: `Thì kết quả trả về đúng rule`

### features/journey/full-loan-journey.feature

- L96: `Thì response chứa "metadata" với sections và fields`
- L97: `Và response chứa "data" map`
- L98: `Và response chứa "actions" list`

### features/notification/notification.feature

- L11: `Cho hệ thống có notification template "LoanApproved" với variables`
- L12: `Và case data cố định với CustomerName "Nguyen Van A" và LoanAmount "500000000"`
- L13: `Khi tôi render template "LoanApproved" lần 1`
- L14: `Và tôi render template "LoanApproved" lần 2`
- L15: `Thì kết quả render lần 1 và lần 2 giống nhau`
- L18: `Cho hệ thống có notification template "LoanApproved" với variables`
- L19: `Và case data cố định với CustomerName "Tran Thi B" và LoanAmount "200000000"`
- L20: `Khi tôi render template "LoanApproved" lần 1`
- L21: `Và tôi render template "LoanApproved" lần 2`
- L22: `Và tôi render template "LoanApproved" lần 3`
- L23: `Thì kết quả render lần 1 và lần 2 giống nhau`
- L24: `Và kết quả render lần 2 và lần 3 giống nhau`
- L27: `Cho hệ thống có notification template "LoanApproved" với variables`
- L35: `Cho hệ thống có notification gửi đến địa chỉ không tồn tại`
- L36: `Khi notification được gửi và thất bại`
- L38: `Và sau 3 lần thất bại status là "FAILED"`
- L39: `Và tổng số lần gọi send không quá 4`
- L42: `Cho hệ thống có notification gửi đến địa chỉ không tồn tại`
- L43: `Khi notification được gửi và thất bại`

### features/reporting/report-execution.feature

- L11: `Và response có pagination info (totalElements, totalPages)`

### features/rules/01-process-logic/rule-obj-activity.feature

- L45: `Cho đã có Activity "ProcessPayment" cho class "Work-Loan"`

### features/rules/01-process-logic/rule-obj-flow.feature

- L15: `Và tôi thấy canvas trống [data-testid="flow-canvas"]`
- L16: `Và tôi thấy Shape Palette bên trái [data-testid="shape-palette"]`
- L28: `Thì "tôi thấy thông báo "Flow đã" được lưu thành công"`
- L41: `Thì "tôi thấy thông báo "Flow đã" được lưu thành công"`
- L51: `Và tôi chọn view "CollectInfoForm" từ dropdown "viewId"`
- L53: `Thì "tôi thấy thông báo "Flow đã" được lưu thành công"`
- L57: `Và canvas có flow: Start → Assignment (không có End shape)`
- L59: `Thì tôi thấy thông báo lỗi "Flow phải có ít nhất một End shape"`
- L60: `Và canvas hiển thị validation overlay với cảnh báo`
- L65: `Thì canvas hiển thị flow hiện có: Start → Assignment → End`
- L67: `Và tôi chèn "Automation" giữa "Assignment" và "End"`
- L69: `Thì "tôi thấy thông báo "Flow đã" được lưu thành công"`
- L70: `Và version của flow tăng lên`

### features/rules/01-process-logic/rule-obj-flowaction.feature

- L12: `Và tôi thấy dropdown Action Type [data-testid="action-type-select"]`

### features/rules/02-ui-constellation/rule-html-harness.feature

- L12: `Và tôi thấy dropdown Harness Type [data-testid="harness-type-select"]`

### features/rules/03-core-data-model/rule-declare-pages.feature

- L14: `Và tôi nhập tên "D_CustomerList" vào [data-testid="data-page-name-input"]`
- L15: `Và tôi chọn structure "LIST" từ dropdown`
- L16: `Và tôi chọn data type "Customer" từ dropdown`
- L17: `Và tôi chọn scope "REQUESTOR" từ dropdown`
- L19: `Và tôi chọn connector "GetCustomersAPI" từ dropdown source`
- L22: `Và data page "D_CustomerList" có structure "LIST" và scope "REQUESTOR"`
- L26: `Và tôi nhập tên "D_CurrentCustomer" vào [data-testid="data-page-name-input"]`
- L27: `Và tôi chọn structure "SINGLE" từ dropdown`
- L28: `Và tôi chọn data type "Customer" từ dropdown`
- L29: `Và tôi chọn scope "THREAD" từ dropdown`
- L31: `Và tôi chọn report "CustomerByIdReport" từ dropdown source`
- L38: `Và tôi chọn refresh strategy "Timed Refresh" từ dropdown`
- L39: `Và tôi nhập interval "300" giây vào ô refresh interval`
- L42: `Và data page có refresh strategy "TimedRefresh" với interval 300 giây`
- L47: `Và tôi chọn refresh strategy "On Input Change" từ dropdown`
- L48: `Và tôi thêm watched property ".Customer.ID" vào danh sách`
- L54: `Và tôi nhập tên "CustomerList" vào [data-testid="data-page-name-input"]`
- L56: `Thì tôi thấy thông báo lỗi "Tên Data Page phải bắt đầu bằng 'D_'" trên ô [data-testid="data-page-name-input"]`
- L61: `Thì tôi thấy trang Data Page Designer với tên "D_LookupCountry"`
- L62: `Và scope hiện tại là "THREAD"`
- L63: `Khi tôi chọn scope "NODE" từ dropdown`
- L66: `Và data page có scope "NODE"`

### features/rules/03-core-data-model/rule-obj-class.feature

- L13: `Khi tôi điều hướng đến Class Inventory "/studio/class-inventory"`
- L15: `Và tôi nhập tên class "Customer" vào [data-testid="class-name-input"]`
- L16: `Và tôi chọn loại class "Data" từ dropdown [data-testid="class-type-select"]`
- L17: `Và tôi nhập class cha "MyApp-Data" vào [data-testid="inherits-from-input"]`
- L20: `Và class "Customer" xuất hiện trong Class Inventory`
- L21: `Và class có namespace "MyApp-Data-Customer"`
- L26: `Thì tôi thấy trang Class Designer với tên "Address"`
- L27: `Khi tôi nhập mô tả "Thông tin địa chỉ khách hàng" vào ô description`
- L30: `Và version của class tăng lên 1`
- L33: `Khi tôi điều hướng đến Class Inventory "/studio/class-inventory"`
- L35: `Và tôi nhập tên class "InvalidChild" vào [data-testid="class-name-input"]`
- L36: `Và tôi chọn loại class "Data" từ dropdown [data-testid="class-type-select"]`
- L37: `Và tôi nhập class cha "NonExistent-Parent-Class" vào [data-testid="inherits-from-input"]`
- L39: `Thì tôi thấy thông báo lỗi "Class cha không tồn tại" trên ô [data-testid="inherits-from-input"]`
- L40: `Và class "InvalidChild" không được tạo`
- L44: `Khi tôi điều hướng đến Class Inventory "/studio/class-inventory"`
- L46: `Và tôi nhập tên class "Customer" vào [data-testid="class-name-input"]`
- L47: `Và tôi chọn loại class "Data" từ dropdown [data-testid="class-type-select"]`
- L48: `Và tôi nhập class cha "MyApp-Data" vào [data-testid="inherits-from-input"]`
- L50: `Thì tôi thấy thông báo lỗi "Class đã tồn tại trong namespace này"`

### features/rules/03-core-data-model/rule-obj-property.feature

- L15: `Và tôi nhập tên property "FirstName" vào [data-testid="property-name-input"]`
- L16: `Và tôi chọn loại "TEXT" từ dropdown [data-testid="property-type-select"]`
- L19: `Và property "FirstName" có type "TEXT" và mode "SINGLE"`
- L23: `Và tôi nhập tên property "LuckyNumbers" vào [data-testid="property-name-input"]`
- L24: `Và tôi chọn loại "INTEGER" từ dropdown [data-testid="property-type-select"]`
- L25: `Và tôi chọn mode "LIST" từ dropdown [data-testid="property-mode-select"]`
- L28: `Và property "LuckyNumbers" có type "INTEGER" và mode "LIST"`
- L32: `Và tôi nhập tên property "DateOfBirth" vào [data-testid="property-name-input"]`
- L33: `Và tôi chọn loại "DATE" từ dropdown [data-testid="property-type-select"]`
- L34: `Và tôi đánh dấu checkbox "Required" [data-testid="property-required-checkbox"]`
- L37: `Và property "DateOfBirth" được đánh dấu là bắt buộc`
- L41: `Và tôi nhập tên property "Addresses" vào [data-testid="property-name-input"]`
- L42: `Và tôi chọn loại "EMBEDDED_DATA" từ dropdown [data-testid="property-type-select"]`
- L43: `Và tôi chọn mode "PAGE_LIST" từ dropdown [data-testid="property-mode-select"]`
- L44: `Và tôi nhập reference type "MyApp-Data-Address" vào [data-testid="property-reference-type-input"]`
- L47: `Và property "Addresses" có mode "PAGE_LIST" và referenceType "MyApp-Data-Address"`
- L52: `Thì tôi thấy trang Property Designer với tên "FirstName"`
- L53: `Khi tôi nhập display label "Tên" vào [data-testid="property-display-label-input"]`
- L59: `Và tôi để trống ô [data-testid="property-name-input"]`
- L61: `Thì tôi thấy thông báo lỗi "Tên property không được để trống" trên ô [data-testid="property-name-input"]`

### features/rules/04-decision-logic/rule-declare-decisiontable.feature

- L14: `Và tôi nhập tên rule "DetermineRiskLevel"`
- L15: `Và tôi thêm condition column với property ".Customer.CreditScore" và operator "GTE" vào [data-testid="decision-table-grid"]`
- L16: `Và tôi thêm condition column với property ".LoanAmount" và operator "LTE"`
- L17: `Và tôi thêm result column với property ".Result.RiskLevel"`
- L18: `Và tôi chọn evaluation strategy "FIRST_HIT" từ dropdown [data-testid="evaluation-strategy-select"]`
- L20: `Và tôi nhập hàng 1: CreditScore "750", LoanAmount "500000000", RiskLevel "LOW"`
- L22: `Và tôi nhập hàng 2: CreditScore "600", LoanAmount "200000000", RiskLevel "MEDIUM"`
- L24: `Và tôi nhập hàng 3: CreditScore "0", LoanAmount "999999999", RiskLevel "HIGH"`
- L27: `Và [data-testid="decision-table-grid"] hiển thị 3 hàng dữ liệu`
- L33: `Và tôi đánh dấu hàng mới là "Otherwise" (default)`
- L34: `Và tôi nhập result RiskLevel "UNKNOWN"`
- L37: `Và hàng cuối cùng hiển thị nhãn "Otherwise"`
- L41: `Và tôi nhập tên rule "ApplicableDiscounts"`
- L42: `Và tôi thêm condition column với property ".Customer.Tier" và operator "EQ"`
- L43: `Và tôi thêm result column với property ".Result.DiscountCode"`
- L44: `Và tôi chọn evaluation strategy "ALL_MATCHES" từ dropdown [data-testid="evaluation-strategy-select"]`
- L46: `Và tôi nhập hàng 1: Tier "GOLD", DiscountCode "GOLD10"`
- L48: `Và tôi nhập hàng 2: Tier "GOLD", DiscountCode "LOYALTY5"`
- L51: `Và evaluation strategy hiển thị "ALL_MATCHES"`
- L56: `Thì [data-testid="decision-table-grid"] hiển thị các hàng hiện có`
- L58: `Và tôi nhập hàng mới: CreditScore "500", LoanAmount "100000000", RiskLevel "VERY_HIGH"`
- L61: `Và version của decision table tăng lên`
- L65: `Và tôi nhập tên rule "EmptyTable"`
- L66: `Và tôi thêm result column với property ".Result.Value"`
- L68: `Thì tôi thấy thông báo lỗi "Decision Table phải có ít nhất một condition column"`
- L73: `Và tôi kéo hàng 3 lên vị trí hàng 1 trong [data-testid="decision-table-grid"]`
- L74: `Thì hàng 1 hiển thị RiskLevel "HIGH"`

### features/rules/04-decision-logic/rule-declare-expressions.feature

- L15: `Và tôi thấy field Target Property [data-testid="target-property-input"]`
- L16: `Và tôi thấy dropdown Expression Type [data-testid="expression-type-select"]`
- L17: `Và tôi thấy dropdown Change Tracking [data-testid="change-tracking-select"]`
- L37: `Khi tôi nhập ".Price * (1 - .DiscountRate)" vào Custom Expression`

### features/rules/04-decision-logic/rule-obj-validate.feature

- L16: `Và form hiển thị tên rule "ValidateCustomerInfo"`
- L17: `Và form hiển thị class "MyApp-Data-Customer"`
- L21: `Cho validation rule "ValidateCustomerInfo" đã tồn tại cho class "MyApp-Data-Customer"`
- L24: `Và tôi chọn property ".Customer.Email" từ dropdown property picker`
- L26: `Và tôi chọn format "REGEX"`
- L27: `Và tôi nhập pattern "^[\\w.-]+@[\\w.-]+\\.[a-zA-Z]{2,}$"`
- L28: `Và tôi nhập error message "Email không đúng định dạng"`
- L31: `Và [data-testid="validation-table"] hiển thị dòng ".Customer.Email" với format "REGEX"`
- L34: `Cho validation rule "ValidateCustomerInfo" đã tồn tại cho class "MyApp-Data-Customer"`
- L35: `Và when rule "IsValidAge" đã tồn tại`
- L38: `Và tôi chọn property ".Customer.Age" từ dropdown property picker`
- L39: `Và tôi chọn format "WHEN_RULE"`
- L40: `Và tôi chọn when rule "IsValidAge" từ dropdown rule picker`
- L41: `Và tôi nhập error message "Tuổi khách hàng không hợp lệ"`
- L44: `Và [data-testid="validation-table"] hiển thị dòng ".Customer.Age" với format "WHEN_RULE"`
- L48: `Và tôi nhập tên rule "EmptyValidation"`
- L49: `Và [data-testid="validation-table"] không có dòng nào`
- L51: `Thì tôi thấy thông báo lỗi "Validation Rule phải có ít nhất một validation item"`

### features/rules/04-decision-logic/rule-obj-when.feature

- L15: `Và tôi thấy toggle Expression Type [data-testid="expression-type-toggle"]`
- L17: `Và tôi thấy field Logic String [data-testid="logic-string-input"]`
- L41: `Và bảng Conditions có 3 dòng (A, B, C)`
- L48: `Khi tôi nhập ".Amount > 0 && .Status != 'Rejected'"`
- L54: `Và Expression Type là "SIMPLE"`
- L60: `Cho đã có When Rule "IsApproved" cho class "Work-Loan"`

### features/rules/05-integration-connectors/rule-connect-rest.feature

- L12: `Và tôi thấy field Endpoint URL [data-testid="endpoint-url-input"]`
- L13: `Và tôi thấy dropdown HTTP Method [data-testid="http-method-select"]`

### features/rules/07-integration-mapping/rule-map-json.feature

- L21: `Khi tôi mở rule đó và sửa mappings`

### features/rules/07-integration-mapping/rule-map-structured.feature

- L21: `Khi tôi mở rule đó và sửa mappings`

### features/rules/07-integration-mapping/rule-map-xml.feature

- L21: `Khi tôi mở rule đó và sửa mappings`

### features/rules/07-integration-mapping/rule-parse-delimited.feature

- L21: `Khi tôi mở rule đó và sửa mappings`

### features/rules/07-integration-mapping/rule-parse-excel.feature

- L21: `Khi tôi mở rule đó và sửa mappings`

### features/rules/07-integration-mapping/rule-parse-json.feature

- L21: `Khi tôi mở rule đó và sửa mappings`

### features/rules/07-integration-mapping/rule-parse-structured.feature

- L21: `Khi tôi mở rule đó và sửa mappings`

### features/rules/07-integration-mapping/rule-parse-xml.feature

- L21: `Khi tôi mở rule đó và sửa mappings`

### features/rules/13-case-management/rule-obj-attachresource.feature

- L21: `Khi tôi mở Attach Resource rule đó`
- L23: `Khi tôi sửa thông tin và nhấn [data-testid="save-button"]`

### features/rules/13-case-management/rule-obj-casetype.feature

- L14: `Thì tôi thấy trang Case Type Designer`
- L15: `Và tôi thấy 4 tabs: "Workflow", "Data Model", "Views", "Settings"`
- L16: `Và tab "Workflow" đang được chọn mặc định`
- L17: `Và tôi thấy ô nhập tên case type [data-testid="case-type-name-input"]`
- L22: `Và tôi nhập tên stage "Thu Thập Hồ Sơ"`
- L23: `Thì stage "Thu Thập Hồ Sơ" xuất hiện trong pipeline`
- L24: `Khi tôi click vào stage "Thu Thập Hồ Sơ"`
- L26: `Và tôi nhập tên process "Nhập Thông Tin Khách Hàng"`
- L27: `Thì process "Nhập Thông Tin Khách Hàng" xuất hiện trong stage "Thu Thập Hồ Sơ"`
- L29: `Thì "tôi thấy thông báo "Case Type đã" được lưu thành công"`
- L33: `Và stage "Thu Thập Hồ Sơ" đã tồn tại trong pipeline`
- L34: `Khi tôi click vào stage "Thu Thập Hồ Sơ"`
- L35: `Và Context Panel slide ra từ phải`
- L36: `Và tôi chọn transition type "Auto" từ dropdown stage transition`
- L37: `Và tôi chọn next stage "Thẩm Định" từ dropdown`
- L39: `Thì stage "Thu Thập Hồ Sơ" có transition type "AUTO" đến "Thẩm Định"`
- L43: `Và stage "Thẩm Định" đã tồn tại trong pipeline`
- L44: `Khi tôi click vào stage "Thẩm Định"`
- L45: `Và tôi chọn transition type "Conditional" từ dropdown stage transition`
- L46: `Và tôi nhập biểu thức điều kiện ".LoanAmount > 500000000"`
- L47: `Và tôi chọn next stage "Phê Duyệt Cấp Cao" từ dropdown`
- L49: `Thì stage "Thẩm Định" có transition type "CONDITIONAL"`
- L54: `Và tôi nhập tên stage "Từ Chối"`
- L55: `Và tôi chọn stage type "ALTERNATE"`
- L56: `Thì stage "Từ Chối" xuất hiện trong khu vực Alternate Stages bên dưới pipeline`
- L58: `Thì "tôi thấy thông báo "Case Type đã" được lưu thành công"`
- L63: `Thì tôi thấy bảng Properties với cột Field Name, Type, ID`
- L65: `Và tôi nhập tên field "LoanAmount" với type "DECIMAL"`
- L66: `Và tôi đánh dấu field là "Required"`
- L68: `Thì field "LoanAmount" xuất hiện trong bảng Data Model`
- L72: `Và tôi để trống ô [data-testid="case-type-name-input"]`
- L74: `Thì tôi thấy thông báo lỗi "Tên Case Type không được để trống"`

### features/rules/13-case-management/rule-obj-cover.feature

- L21: `Khi tôi mở Cover Case rule đó`
- L23: `Khi tôi sửa thông tin và nhấn [data-testid="save-button"]`

### features/rules/13-case-management/rule-obj-folder.feature

- L21: `Khi tôi mở Folder rule đó`
- L23: `Khi tôi sửa thông tin và nhấn [data-testid="save-button"]`

### features/rules/13-case-management/rule-obj-ticket.feature

- L21: `Khi tôi mở Ticket (Flow Checkpoint) rule đó`
- L23: `Khi tôi sửa thông tin và nhấn [data-testid="save-button"]`

### features/rules/13-case-management/rule-obj-worklink.feature

- L21: `Khi tôi mở Work Link rule đó`
- L23: `Khi tôi sửa thông tin và nhấn [data-testid="save-button"]`

### features/rules/14-declarative/rule-declare-casematch.feature

- L12: `Và tôi thấy bảng Match Criteria [data-testid="match-criteria-table"]`
- L18: `Và tôi nhập threshold "70" vào [data-testid="threshold-input"]`

### features/rules/14-declarative/rule-obj-datatransform.feature

- L15: `Và tôi thấy field Target Page [data-testid="target-page-input"]`
- L44: `Và tôi nhập Source Value "SetCustomerDefaults" (tên Data Transform khác)`
- L49: `Cho đã có Data Transform "SetDefaults" cho class "Work-Loan"`

### features/rules/15-organization/rule-admin-patch.feature

- L24: `Và tôi thêm rule: class "MyApp-Decision" name "DetermineInterestRate" type "Rule-Declare-DecisionTable"`
- L26: `Và tôi thêm rule: class "MyApp-Work-Loan" name "CalculateRate" type "Rule-Obj-Activity"`
- L27: `Thì [data-testid="included-rules-list"] hiển thị 2 rules`
- L32: `Cho patch "HOTFIX-2025-001" đã tồn tại với 2 rules`
- L34: `Và tôi click vào patch "HOTFIX-2025-001" trong [data-testid="patch-table"]`
- L36: `Thì hệ thống hiển thị danh sách rules sẽ được cập nhật`
- L39: `Và trạng thái patch chuyển thành "APPLIED"`
- L46: `Thì tôi thấy thông báo lỗi "Tên patch phải theo format: HOTFIX-YYYY-NNN" trên ô [data-testid="patch-name-input"]`

### features/rules/15-organization/rule-admin-product.feature

- L19: `Cho application "FeCredit-Loan" version "01.01.01" đã tồn tại`
- L22: `Và tôi nhập tên product "FeCredit-Loan-RAP"`
- L24: `Và tôi thêm application "FeCredit-Loan" vào danh sách applications`
- L32: `Cho product "FeCredit-Loan-RAP" version "1.0.0" đã tồn tại`
- L34: `Và tôi click vào product "FeCredit-Loan-RAP" trong [data-testid="product-table"]`
- L36: `Thì hệ thống bắt đầu quá trình đóng gói`
- L44: `Thì hệ thống hiển thị màn hình xác nhận import`
- L45: `Và màn hình hiển thị danh sách applications, rulesets, classes trong RAP`
- L46: `Khi hệ thống phát hiện ruleset "MyApp-Loan-Int" chưa tồn tại trên target`
- L47: `Thì tôi thấy cảnh báo "Missing dependency: MyApp-Loan-Int"`
- L48: `Và nút "Import" bị vô hiệu hóa cho đến khi dependencies được giải quyết`

### features/rules/15-organization/rule-application.feature

- L30: `Cho application "FeCredit-Loan" version "01.01.01" đã tồn tại`
- L31: `Và application "PegaFW" version "01.01.01" đã tồn tại`
- L33: `Và tôi click vào application "FeCredit-Loan" trong [data-testid="app-table"]`
- L40: `Cho application "FeCredit-Loan" có built-on "PegaFW"`
- L41: `Và application "PegaFW" có built-on "Pega-ProcessCommander"`
- L43: `Và tôi click vào application "FeCredit-Loan" trong [data-testid="app-table"]`

### features/rules/15-organization/rule-ruleset.feature

- L22: `Và tôi chọn type "APPLICATION" từ dropdown ruleset type`
- L26: `Và [data-testid="ruleset-table"] hiển thị dòng "MyApp-Loan" với type "APPLICATION"`
- L29: `Cho ruleset "MyApp-Loan" đã tồn tại`
- L31: `Và tôi click vào ruleset "MyApp-Loan" trong [data-testid="ruleset-table"]`
- L37: `Và [data-testid="ruleset-versions-table"] hiển thị version "01-02-01" với trạng thái "OPEN"`
- L40: `Cho ruleset "MyApp-Loan" có version "01-01-01" với trạng thái "OPEN"`
- L42: `Và tôi click vào ruleset "MyApp-Loan" trong [data-testid="ruleset-table"]`
- L43: `Và tôi click vào version "01-01-01" trong [data-testid="ruleset-versions-table"]`
- L51: `Cho ruleset "MyApp-Loan" có version "01-01-01" với trạng thái "LOCKED"`
- L53: `Và tôi nhập tên rule "NewFlow"`
- L56: `Thì tôi thấy thông báo lỗi "Không thể lưu rule vào ruleset đã locked: MyApp-Loan 01-01-01"`

### features/rules/16-ux-localization/rule-html-paragraph.feature

- L21: `Khi tôi mở Paragraph rule đó`

### features/rules/16-ux-localization/rule-obj-activitytype.feature

- L21: `Khi tôi mở Activity Type rule đó`

### features/rules/16-ux-localization/rule-obj-fieldvalue.feature

- L21: `Khi tôi mở Field Value (i18n) rule đó`

### features/rules/17-file-assets/rule-file-binary.feature

- L10: `Khi tôi điều hướng đến trang Binary File Manager`
- L16: `Cho đã có Binary File trong hệ thống`

### features/rules/17-file-assets/rule-file-text.feature

- L10: `Khi tôi điều hướng đến trang Text File Manager`
- L16: `Cho đã có Text File trong hệ thống`

### features/rules/18-routing/rule-obj-skill.feature

- L21: `Khi tôi mở Skill rule đó`

### features/rules/18-routing/rule-obj-workbasket.feature

- L21: `Khi tôi mở Workbasket rule đó`

### features/rules/18-routing/rule-router-toskilledgroup.feature

- L21: `Khi tôi mở Skilled Group Router rule đó`

### features/rules/20-circumstance/rule-circumstance.feature

- L15: `Và trang hiển thị danh sách các circumstanced rules đã tạo`
- L19: `Cho flow "ProcessLoan" đã tồn tại trong class "MyApp-Work-Loan"`
- L20: `Khi tôi điều hướng đến trang chi tiết flow "ProcessLoan"`
- L21: `Và tôi nhấn nút "Specialize by Circumstance" trên form header`
- L22: `Và tôi chọn loại circumstance "Property" từ dialog`
- L23: `Và tôi nhập property ".CustomerType" vào ô property path`
- L24: `Và tôi chọn operator "EQ"`
- L25: `Và tôi nhập giá trị "VIP" vào ô circumstance value`
- L28: `Và form hiển thị badge "Circumstanced" với link "View Base Rule"`
- L29: `Và circumstance type hiển thị "Property: .CustomerType = VIP"`
- L32: `Cho decision table "PromotionDiscount" đã tồn tại trong class "MyApp-Decision"`
- L33: `Khi tôi điều hướng đến trang chi tiết decision table "PromotionDiscount"`
- L34: `Và tôi nhấn nút "Specialize by Circumstance" trên form header`
- L35: `Và tôi chọn loại circumstance "Date" từ dialog`
- L36: `Và tôi nhập ngày bắt đầu "2025-06-01" vào ô start date`
- L37: `Và tôi nhập ngày kết thúc "2025-12-31" vào ô end date`
- L40: `Và form hiển thị badge "Circumstanced" với link "View Base Rule"`
- L41: `Và circumstance type hiển thị "Date: 2025-06-01 → 2025-12-31"`
- L44: `Cho circumstance template "RegionAndTier" đã tồn tại với properties ".Region" và ".CustomerTier"`
- L45: `Và when rule "CheckEligibility" đã tồn tại trong class "MyApp-Decision"`
- L46: `Khi tôi điều hướng đến trang chi tiết when rule "CheckEligibility"`
- L47: `Và tôi nhấn nút "Specialize by Circumstance" trên form header`
- L48: `Và tôi chọn loại circumstance "Template" từ dialog`
- L49: `Và tôi chọn template "RegionAndTier" từ dropdown`
- L50: `Và tôi nhập giá trị ".Region" = "VN" và ".CustomerTier" = "GOLD"`
- L53: `Và form hiển thị badge "Circumstanced" với link "View Base Rule"`
- L54: `Và circumstance type hiển thị "Template: RegionAndTier (VN, GOLD)"`

### features/rules/21-admin/rule-admin-authprofile.feature

- L10: `Khi tôi điều hướng đến trang Auth Profile Manager`
- L11: `Thì tôi thấy danh sách Auth Profile`
- L18: `Thì Auth Profile được tạo thành công`

### features/rules/21-admin/rule-admin-db-table.feature

- L10: `Khi tôi điều hướng đến trang DB Table Manager`
- L11: `Thì tôi thấy danh sách DB Table`
- L18: `Thì DB Table được tạo thành công`

### features/rules/21-admin/rule-ruletest-case.feature

- L14: `Thì Test Case được lưu`
- L17: `Cho đã có Test Case cho "CreditRiskDT"`

### features/security/rbac.feature

- L11: `Khi operator "caseWorker01" gọi GET /api/v1/rules`
- L17: `Khi operator "readOnlyUser" gọi POST /api/v1/cases với body rỗng`

### features/sla/sla-escalation.feature

- L9: `Cho hệ thống đã có SLA Definition "EscalationSLA" với:`
- L17: `Cho tôi đã tạo case với assignment và attach SLA "EscalationSLA"`
- L18: `Và ghi nhận urgency ban đầu`
- L19: `Khi chờ vượt goal interval`
- L25: `Cho tôi đã tạo case với assignment và attach SLA "EscalationSLA"`
- L26: `Khi chờ vượt deadline interval`
- L34: `Thì urgency là 100 (không phải 110)`
- L39: `Thì SLA instance có sla_level "CASE"`
- L44: `Khi tôi attach Stage-level SLA cho stage "Thẩm Định"`
- L45: `Thì SLA instance có sla_level "STAGE"`

### features/sla/sla-management.feature

- L9: `Cho hệ thống đã có SLA Definition "DefaultSLA" với goal 2 giờ và deadline 4 giờ`
- L15: `Khi tôi attach SLA "DefaultSLA" cho assignment`
- L64: `Cho tôi đã tạo case với assignment và attach SLA "DefaultSLA"`
- L65: `Và ghi nhận urgency ban đầu`
- L66: `Khi chờ vượt goal interval`
- L72: `Cho tôi đã tạo case với assignment và attach SLA "DefaultSLA"`
- L73: `Và ghi nhận urgency ban đầu`
- L74: `Khi chờ vượt deadline interval`
- L82: `Thì urgency là 100 (không phải 110)`
- L94: `Khi tôi gọi GET /api/v1/sla/dashboard`

### features/ui/case-type-designer-interactions.feature

- L13: `Thì tôi thấy pipeline với các stages hiển thị dạng cột`
- L14: `Và mỗi stage có tiêu đề và menu context`
- L18: `Và tôi nhập tên stage "Verification"`
- L19: `Thì stage "Verification" xuất hiện trong pipeline`
- L22: `Khi tôi click vào stage "Thu Thập Thông Tin"`
- L23: `Thì Context Panel slide ra từ phải`
- L24: `Và Context Panel có tabs: General, Routing, SLA, Validation, View`
- L28: `Thì hệ thống lưu thành công`
- L29: `Và JSON payload tương thích Rule-Obj-CaseType schema`
- L33: `Thì tôi thấy bảng Properties với cột Field Name, Type, ID`

### features/ui/flow-designer-interactions.feature

- L13: `Thì tôi thấy Shape Palette bên trái`
- L14: `Và Palette có nhóm "General" với 11 shapes`
- L15: `Và Palette có nhóm "Automations" với 22 shapes`
- L16: `Và Palette có nhóm "Conversation" với 4 shapes`
- L19: `Khi tôi kéo shape "Assignment" từ Palette vào canvas`
- L20: `Thì canvas chứa shape "Assignment"`
- L23: `Cho canvas có StartShape và AssignmentShape`
- L24: `Khi tôi kéo connector từ StartShape đến AssignmentShape`
- L25: `Thì connector hiển thị mũi tên nối 2 shapes`
- L28: `Cho canvas có AssignmentShape`
- L29: `Khi tôi click vào AssignmentShape`
- L34: `Cho canvas có DecisionShape không có connector đi ra`
- L36: `Thì DecisionShape hiển thị red border`
- L37: `Và tooltip hiển thị lỗi "Decision shape phải có ít nhất 2 connectors đi ra"`
- L40: `Cho canvas có flow hoàn chỉnh Start → Assignment → End`
- L42: `Thì hệ thống lưu thành công`
- L43: `Và JSON payload tương thích Rule-Obj-Flow schema`

### features/ui/operator-full-journey.feature

- L13: `Thì tôi thấy worklist với danh sách cases`
- L18: `Khi tôi click vào case trong worklist`
- L19: `Thì tôi thấy Case Header với Icon, ID, Title, Status`
- L21: `Và tôi thấy Summary Panel bên trái`
- L22: `Và tôi thấy Work Area ở giữa với form`
- L29: `Thì case chuyển sang stage tiếp theo`

### features/ui/operator-worklist-caseworker.feature

- L12: `Khi tôi truy cập trang Worklist`
- L13: `Thì tôi thấy bảng danh sách assignments`
- L14: `Và bảng có các cột: Case ID, Case Type, Status, Urgency, SLA Deadline`
- L17: `Cho có assignment trong worklist của tôi`
- L18: `Khi tôi click vào case trong worklist`
- L19: `Thì tôi thấy Case Header với Icon, ID, Title, Status`
- L20: `Và tôi thấy Stages Path (Chevron Stepper)`
- L21: `Và tôi thấy Summary Panel bên trái`
- L22: `Và tôi thấy Work Area ở giữa với form`
- L23: `Và tôi thấy Utilities Panel bên phải`
- L26: `Cho case đang ở stage thứ 2 trong 3 stages`
- L27: `Khi tôi mở case`
- L28: `Thì stage 1 hiển thị completed (checkmark)`
- L29: `Và stage 2 hiển thị current (active)`
- L30: `Và stage 3 hiển thị future (xám)`
- L33: `Cho tôi đang xem case với form assignment`
- L34: `Khi tôi điền field "CustomerName" với giá trị "Test User"`
- L36: `Thì form được submit thành công`
- L37: `Và case advance đến step tiếp theo`
- L40: `Cho tôi đang xem case`
- L41: `Khi tôi chuyển sang tab "Pulse" trong Utilities Panel`
- L42: `Và tôi nhập comment "Đang xử lý hồ sơ"`
- L43: `Và tôi nhấn nút gửi`
- L44: `Thì comment hiển thị trong danh sách Pulse`
- L47: `Cho tôi đang xem case`
- L48: `Khi tôi chuyển sang tab "Attachments" trong Utilities Panel`
- L49: `Thì tôi thấy danh sách file đính kèm`
- L50: `Và tôi thấy nút Upload`
- L53: `Cho tôi đang xem case đã có thay đổi`
- L54: `Khi tôi chuyển sang tab "History" trong Utilities Panel`
- L55: `Thì tôi thấy audit trail entries`
- L56: `Và mỗi entry có thời gian, người thực hiện, hành động`

### features/workflow/flow-advanced.feature

- L9: `Cho flow có ForkShape (AND) với 2 nhánh song song`
- L11: `Thì 2 flow tokens được tạo (mỗi nhánh 1 token)`
- L50: `Và flow KHÔNG advance (vẫn ở assignment hiện tại)`
- L57: `Và flow advance đến shape tiếp theo`
- L61: `Cho flow có SplitForEachShape iterate ".OrderItems" (3 items)`
- L63: `Thì 3 FlowInstance con được tạo (1 per item)`

### features/workflow/flow-execution.feature

- L23: `Thì flow advance đến shape tiếp theo`
- L59: `Thì flow advance đến shape tiếp theo`
