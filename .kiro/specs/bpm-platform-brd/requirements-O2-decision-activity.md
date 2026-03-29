### O6: Rule-Declare-DecisionTable — Bảng Quyết Định (Production-Ready)

**Rule Type:** `Rule-Declare-DecisionTable`
**Nhóm:** Decision & Logic
**Pega Equivalent:** `Rule-Declare-DecisionTable` (Records > Decision > Decision Table)
**React Component:** `<DecisionTableDesigner />`
**Route:** `/studio/rule/Rule-Declare-DecisionTable/{id}`

#### O6-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Declare-DecisionTable",
  "description": "",
  "evaluationStrategy": "FIRST_HIT",
  "conditionColumns": [
    {
      "id": "cond-1",
      "property": ".CustomerAge",
      "operator": "BETWEEN",
      "label": "Tuổi KH",
      "dataType": "INTEGER",
      "allowedOperators": ["EQUALS", "GREATER_THAN", "LESS_THAN", "BETWEEN"]
    }
  ],
  "resultColumns": [
    {
      "id": "result-1",
      "property": ".RiskLevel",
      "dataType": "TEXT",
      "label": "Mức Rủi Ro",
      "defaultValue": "MEDIUM",
      "allowedValues": ["LOW", "MEDIUM", "HIGH", "VERY_HIGH"]
    }
  ],
  "rows": [
    {
      "id": "row-1",
      "order": 1,
      "conditions": { "cond-1": { "value1": "18", "value2": "30" } },
      "results": { "result-1": "LOW" },
      "weight": null,
      "enabled": true,
      "comment": "Khách hàng trẻ"
    }
  ],
  "otherwiseRow": {
    "results": { "result-1": "MEDIUM" },
    "comment": "Mặc định"
  },
  "allowMultipleResults": false,
  "returnType": "SINGLE_VALUE",
  "parameters": [],
  "pxObjClass": "Rule-Declare-DecisionTable"
}
```

#### O6-B: Designer Screen — Tab-by-Tab Layout

> **Decision Table Designer — Tab Table (Bảng quyết định chính):**

![Decision Table - Table tab hiển thị bảng quyết định dạng spreadsheet với conditions và actions](../../../screenshots/decision-table-table-tab.png)

*Hình: Tab Table của Decision Table "VerifyActionCompletion" — Giao diện chính dạng spreadsheet. Phần trái hiển thị Conditions gồm 3 cột: Recommendation, Audit Completion Date (<=), Risk Assessment. Phần phải hiển thị Actions với cột Return. Các hàng dữ liệu: if (Complete, 20231231, Low → Verified), else if (Complete, 20231231, High → Review), else if (Partial, 20231231, Medium → Follow-up), otherwise (→ Incomplete). Toolbar phía trên có các nút: Insert Row Before/After, Delete Row, Insert Column Before/After, Delete Column, Insert OR Before/After, Delete OR, Set Property Values, Select values, Show conflicts, Show completeness, Export, Import.*

> **Decision Table Designer — Tab Results (Cấu hình kết quả trả về):**

![Decision Table - Results tab hiển thị delegation options và cấu hình results](../../../screenshots/decision-table-results-tab.png)

*Hình: Tab Results — Phần "Delegation options" gồm các checkbox: Evaluate all rows (unchecked), Allowed to update row layout (checked), Allowed to update column layout (checked), Allowed to change property sets (checked), Allowed to build expressions (checked), Allowed to return values (checked). Phần "Results" có trường "Results defined by property" (textbox), section "Additional Allowed Results" (collapsed) và "Preset Properties" (collapsed).*

> **Decision Table Designer — Tab Parameters (Tham số đầu vào):**

![Decision Table - Parameters tab hiển thị bảng tham số](../../../screenshots/decision-table-parameters-tab.png)

*Hình: Tab Parameters — Bảng tham số với 3 cột: Name, Description, Data type (dropdown hỗ trợ: Text, Integer, Double, Decimal, Date, DateTime, TimeofDay, TrueFalse, Page Name). Có nút "+" để thêm hàng mới. Hiện tại có 1 hàng trống với Data type mặc định là "Text".*

> **Decision Table Designer — Tab Pages & Classes (Ánh xạ trang và lớp dữ liệu):**

![Decision Table - Pages & Classes tab hiển thị ánh xạ page name và class](../../../screenshots/decision-table-pages-classes-tab.png)

*Hình: Tab Pages & Classes — Bảng 2 cột: Page name và Class. Mỗi hàng cho phép nhập tên Page và chọn Class tương ứng (có nút browse). Có nút "+" để thêm hàng mới. Hiện tại có 1 hàng trống.*

> **Decision Table Designer — Tab Test cases (Kiểm thử bảng quyết định):**

![Decision Table - Test cases tab hiển thị danh sách test case](../../../screenshots/decision-table-test-cases-tab.png)

*Hình: Tab Test cases — Toolbar gồm: "Run selected", "Add new", "Refresh", "Export to Excel". Bảng test cases có các cột: checkbox chọn, Name, Created by, Last run, Disabled, Run/Expected time, Result. Tất cả cột đều hỗ trợ sort và filter. Hiện tại hiển thị "No items".*

> **Decision Table Designer — Tab Specifications (Đặc tả nghiệp vụ):**

![Decision Table - Specifications tab hiển thị danh sách specifications](../../../screenshots/decision-table-specifications-tab.png)

*Hình: Tab Specifications — Bảng 3 cột: Name (bắt buộc, đánh dấu *), Case type (hỗ trợ sort), Short description. Hiện tại hiển thị "No items".*

> **Decision Table Designer — Tab History (Lịch sử thay đổi):**

![Decision Table - History tab hiển thị documentation và lịch sử](../../../screenshots/decision-table-history-tab.png)

*Hình: Tab History — Phần "Documentation" gồm: Description ("Verify that all planned corrective and preventive actions have been completed satisfactorily."), Usage (trống). Phần "Custom fields" có bảng Name/Value/Type (No items). Phần "History details" hiển thị bảng: Last added by (duc.nguyen.10@fecredit.com.vn, Duc Nguyen, March 5 2026), Last updated by (cùng thông tin), Last moved by (trống). Có nút "View full history".*

**Tab 1: Table (giao diện chính — Spreadsheet Editor)**

*Toolbar:*
- `evaluationStrategy` (Dropdown: 🎯 First Hit / 📋 All Hits / ⚖️ Weighted)
- Separator |
- "+ Add Condition Column", "+ Add Result Column", "+ Add Row", "Add Otherwise Row"
- Separator |
- "Import from Excel" (upload .xlsx), "Export to Excel"
- Separator |
- Toggle "Show disabled rows", Toggle "Show comments"

*Spreadsheet Area:*
- **Header row (sticky):**
  - Condition columns (nền `#E3F2FD` xanh nhạt): Property (PropertyPicker), Operator (Dropdown)
  - Result columns (nền `#FFF9C4` vàng nhạt): Property (PropertyPicker), Data Type
  - Weight column (chỉ hiện khi WEIGHTED, nền `#F3E5F5` tím nhạt)
  - Enabled column (checkbox)
  - Comment column (text, collapsible)
- **Data rows:**
  - Inline editable cells — click để edit
  - Condition cells: Dynamic input theo operator (Text/Number/Date/Dropdown)
  - BETWEEN operator: 2 inputs (from, to) trong 1 cell
  - IN operator: Multi-value input (comma-separated hoặc chips)
  - Result cells: Dynamic input theo dataType
  - Weight cells: Decimal input (0.0 - 1.0)
  - Enabled: Checkbox (disabled rows hiển thị strikethrough + nền xám)
  - Row number column (auto)
  - Row context menu (right-click): Insert Above, Insert Below, Duplicate, Delete, Enable/Disable, Move Up, Move Down
- **Otherwise row (nền `#EEEEEE` xám):**
  - Chỉ có result cells (condition cells hiển thị "Otherwise" merged)
- Hỗ trợ: Copy-paste từ Excel, Ctrl+C/V, multi-cell select, drag-fill
- Column resize (drag header border)
- Sort: click header → sort rows theo column
- Drag-drop reorder rows

**Tab 2: Results**
- `returnType` (Radio: Single Value / Page / Page List)
- `allowMultipleResults` (Toggle — chỉ cho ALL_HITS)
- Bảng result columns chi tiết: Property, Data Type, Default Value, Allowed Values (comma-separated), Label

**Tab 3: Test**
- Form nhập giá trị cho mỗi condition column (dynamic controls)
- Nút "Evaluate" (primary)
- Result panel:
  - Matched row(s) highlighted trong bảng (green border)
  - Result values hiển thị lớn, rõ ràng
  - Evaluation trace: "Row 3 matched: Age BETWEEN 18-30 → RiskLevel = LOW"
- Nút "Test All Rows" — chạy test cho mỗi row, hiển thị coverage

**Tab 4: Parameters**
- Bảng: Name, Data Type, Required, Default Value

**Tab 5: History** — Shared component
**Tab 6: Usage** — Shared component

#### O6-C: Validation Rules

1. Phải có ≥ 1 condition column và ≥ 1 result column
2. Phải có ≥ 1 row (hoặc otherwise row)
3. BETWEEN operator: value1 < value2
4. WEIGHTED: mỗi row phải có weight > 0
5. Property references phải tồn tại trong class context
6. Result values phải compatible với result column dataType
7. Allowed values (nếu set): result values phải nằm trong allowed values

---

### O7: Rule-Obj-Activity — Activity (Production-Ready)

**Rule Type:** `Rule-Obj-Activity`
**Nhóm:** Process & Logic
**Pega Equivalent:** `Rule-Obj-Activity` (Records > Process > Activity)
**React Component:** `<ActivityDesigner />`
**Route:** `/studio/rule/Rule-Obj-Activity/{id}`

#### O7-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Obj-Activity",
  "description": "",
  "steps": [
    {
      "stepNumber": 1,
      "label": "Load customer data",
      "method": "Obj-Open-By-Handle",
      "methodPage": "CustomerPage",
      "parameters": {
        "pxObjClass": "Data-Customer",
        "pyHandle": "DATA-CUSTOMER .CustomerID"
      },
      "whenCondition": null,
      "loopType": "NONE",
      "loopPage": null,
      "loopCount": null,
      "loopCondition": null,
      "loopMaxIterations": 1000,
      "continueOnError": false,
      "label": "Load Customer"
    },
    {
      "stepNumber": 2,
      "label": "Set status",
      "method": "Property-Set",
      "methodPage": "",
      "parameters": {
        "propertyName": ".pyStatusWork",
        "propertyValue": "Open"
      },
      "whenCondition": ".CustomerType == \"VIP\"",
      "loopType": "PAGE_LIST",
      "loopPage": ".Addresses",
      "loopCount": null,
      "loopCondition": null,
      "loopMaxIterations": 100,
      "continueOnError": true,
      "label": "Update addresses"
    }
  ],
  "parameters": [
    { "name": "CustomerID", "direction": "IN", "dataType": "TEXT", "required": true, "defaultValue": null }
  ],
  "pagesAndClasses": [
    { "pageName": "CustomerPage", "className": "Data-Customer", "mode": "READ_WRITE" }
  ],
  "methodCatalog": "STANDARD",
  "pxObjClass": "Rule-Obj-Activity"
}
```

#### O7-B: Designer Screen — Tab-by-Tab Layout

**Tab 1: Steps (giao diện chính — Step Table Editor)**

*Layout: Bảng lớn chiếm toàn bộ, expandable rows*

- **Bảng Steps (DataGrid):**
  - Cột 1: **#** (step number, auto-increment, 40px)
  - Cột 2: **Label** (Text input, 150px)
  - Cột 3: **Method** (Dropdown autocomplete, 200px) — danh sách ~60 bu
ilt-in methods
  - Cột 4: **Method Page** (Text input, 150px) — page context
  - Cột 5: **When** (Expression input, 200px) — điều kiện thực thi
  - Cột 6: **Loop** (Dropdown: None / Page List / Page Group / Count / Condition, 120px)
  - Cột 7: **Continue on Error** (Checkbox, 40px)
- **Expand row (click ▶):** Hiển thị panel chi tiết:
  - Parameters table: Name, Value (dynamic input theo method)
  - Loop config: Loop Page, Max Iterations, Loop Condition
  - Error handling: Continue on Error toggle, Error handler activity
- **Toolbar:**
  - "+ Add Step" (append), "Insert Step Above", "Insert Step Below"
  - "Delete Step", "Move Up", "Move Down"
  - "Copy Step", "Paste Step"
- **Method Picker Dialog:** Khi click Method cell → modal với:
  - Search bar, Category filter (Property, Object, Flow, Connect, Utility, Custom)
  - Method list: Name, Description, Parameters preview
  - "Select" button

**Tab 2: Pages & Classes**
- Bảng: Page Name, Class Name, Mode (READ_ONLY / READ_WRITE / WRITE_ONLY)
- "+ Add Page" button
- Class picker (autocomplete từ Rule-Obj-Class)

**Tab 3: Parameters**
- Bảng: Name, Direction (IN / OUT / IN_OUT), Data Type, Required, Default Value
- "+ Add Parameter" button

**Tab 4: Security**
- Privilege (RuleReference picker)
- Access When (RuleReference picker)
- "Run as requestor" toggle

**Tab 5: History** — Shared component
**Tab 6: Usage** — Shared component

#### O7-C: Validation Rules

1. Phải có ≥ 1 step
2. Mỗi step phải có method (không được để trống)
3. Method phải tồn tại trong method catalog
4. Loop Page phải tồn tại trong Pages & Classes nếu loopType = PAGE_LIST hoặc PAGE_GROUP
5. Parameters phải khớp với method signature
6. Step numbers phải liên tục (1, 2, 3...)
7. Pages & Classes: pageName phải unique, className phải tồn tại


---

### O8: Rule-Obj-DataTransform — Data Transform (Production-Ready)

**Rule Type:** `Rule-Obj-DataTransform`
**Nhóm:** Data Model
**Pega Equivalent:** `Rule-Obj-DataTransform` (Records > Data Model > Data Transform)
**React Component:** `<DataTransformDesigner />`
**Route:** `/studio/rule/Rule-Obj-DataTransform/{id}`

**Screenshots tham chiếu từ Pega Infinity '25 Dev Studio:**

> **Data Transform Designer — Definition Tab:**

![Data Transform Designer — Definition tab hiển thị bảng Actions với columns: Action (Set/Update Page/Remove/Apply Data Transform), Target, Relation, Source. Có row numbering, Collapse All/Expand All, checkbox Call superclass data transform](../../../screenshots/data-transform-definition-tab.png)

*Hình: Data Transform Designer — Definition tab (AllowedStartingFields trên AuditManagement). Hiển thị bảng Actions với các cột: Action (dropdown: Set, Remove, Update Page, Apply Data Transform, Sort, Comment, When, Otherwise When, Otherwise, Append to, Append and Map to, For Each Page In, Exit For Each, Exit Data Transform), Target (property path), Relation (equal to), Source (value/expression). Row numbering hỗ trợ nesting (1, 1.1, 2...). Có nút Add a row, Collapse All, Expand All. Checkbox "Call superclass data transform" ở cuối.*

> **Data Transform Designer — Parameters Tab:**

![Data Transform Designer — Parameters tab hiển thị bảng Parameters với columns: Name, Description, Data type, Required, In/Out, Default value, Smartprompt type, Validate as](../../../screenshots/data-transform-parameters-tab.png)

*Hình: Data Transform Designer — Parameters tab. Bảng Parameters với các cột: Name, Description, Data type, Required, In/Out, Default value, Smartprompt type, Validate as. Có nút Add item (+). Parameters cho phép truyền giá trị vào Data Transform khi gọi từ bên ngoài.*

> **Data Transform Designer — Pages & Classes Tab:**

![Data Transform Designer — Pages & Classes tab hiển thị bảng với columns: Page name, Class](../../../screenshots/data-transform-pages-classes-tab.png)

*Hình: Data Transform Designer — Pages & Classes tab. Bảng khai báo các Page và Class được sử dụng trong Data Transform. Columns: Page name (text input), Class (class picker). Có nút Add item (+).*

> **Data Transform Designer — Test Cases Tab:**

![Data Transform Designer — Test cases tab hiển thị bảng test cases với columns: Name, Created by, Last run, Disabled, Run/Expected time, Result. Có nút Run selected, Add new, Refresh, Export to Excel](../../../screenshots/data-transform-test-cases-tab.png)

*Hình: Data Transform Designer — Test cases tab. Bảng test cases với các cột: checkbox, Name, Created by, Last run, Disabled, Run/Expected time, Result. Toolbar: Run selected, Add new, Refresh, Export to Excel. Cho phép tạo và chạy unit test cho Data Transform.*

> **Data Transform Designer — Specifications Tab:**

![Data Transform Designer — Specifications tab hiển thị bảng với columns: Name, Case type, Short description](../../../screenshots/data-transform-specifications-tab.png)

*Hình: Data Transform Designer — Specifications tab. Bảng liên kết Specification với Data Transform: Name (required), Case type, Short description. Dùng để truy vết yêu cầu nghiệp vụ.*

> **Data Transform Designer — History Tab:**

![Data Transform Designer — History tab hiển thị Documentation (Description, Usage), Custom fields table, History details (Last added by, Last updated by, Last moved by)](../../../screenshots/data-transform-history-tab.png)

*Hình: Data Transform Designer — History tab. Hiển thị: Documentation (Description: "Placeholder to add case creation fields", Usage: "Used in Create Case API V2"), Custom fields table (Name/Value/Type), History details (Last added by, Last updated by, Last moved by với Operator ID, Operator name, Date, System ID).*

#### O8-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Obj-DataTransform",
  "description": "",
  "purpose": "TRANSFORM",
  "targetPage": "",
  "sourcePage": "",
  "actions": [
    {
      "id": "act-1",
      "order": 1,
      "actionType": "SET",
      "target": ".FirstName",
      "source": ".SourcePage.FirstName",
      "relation": "EQUAL",
      "whenCondition": null,
      "isDisabled": false,
      "comment": "",
      "nestedActions": []
    },
    {
      "id": "act-2",
      "order": 2,
      "actionType": "APPEND_TO",
      "target": ".Addresses",
      "source": null,
      "relation": null,
      "whenCondition": null,
      "isDisabled": false,
      "comment": "",
      "nestedActions": [
        {
          "id": "act-2-1",
          "order": 1,
          "actionType": "SET",
          "target": ".Street",
          "source": "\"123 Main St\"",
          "relation": "EQUAL",
          "whenCondition": null,
          "isDisabled": false,
          "comment": ""
        }
      ]
    }
  ],
  "actionTypes": [
    "SET", "APPEND_TO", "APPEND_AND_MAP", "UPDATE_ALL",
    "REMOVE_FROM", "REMOVE_ALL_FROM", "APPLY_DATA_TRANSFORM",
    "FOR_EACH_PAGE_IN", "FOR_EACH_PAGE_IN_GROUP",
    "IF", "ELSE_IF", "ELSE", "END_IF",
    "WHILE", "END_WHILE",
    "EXIT", "COMMENT"
  ],
  "parameters": [
    {
      "name": "Purpose",
      "direction": "IN",
      "dataType": "TEXT",
      "required": false,
      "defaultValue": null
    }
  ],
  "pagesAndClasses": [
    {
      "pageName": "SourcePage",
      "className": "Data-Customer",
      "mode": "READ_ONLY"
    }
  ],
  "callSuperclass": false,
  "isTestable": true,
  "pxObjClass": "Rule-Obj-DataTransform"
}
```

**Bảng Properties Chi Tiết:**

| # | Property | Kiểu | Bắt Buộc | Mặc Định | Pega Field | Mô Tả |
|---|----------|------|----------|----------|------------|-------|
| 1 | `purpose` | ENUM(`TRANSFORM`, `INITIALIZE`, `COPY`, `MAP`) | Có | `TRANSFORM` | `pyPurpose` | Mục đích sử dụng |
| 2 | `targetPage` | String | Không | `""` | `pyTargetPage` | Page đích (mặc định = primary page) |
| 3 | `sourcePage` | String | Không | `""` | `pySourcePage` | Page nguồn |
| 4 | `actions` | Array\<Action\> | Có | `[]` | — | Danh sách hành động |
| 5 | `actions[].actionType` | ENUM (16 loại) | Có | — | `pyActionType` | Loại hành động |
| 6 | `actions[].target` | String | Có* | — | `pyTarget` | Property/Page đích |
| 7 | `actions[].source` | String | Không | — | `pySource` | Giá trị/biểu thức nguồn |
| 8 | `actions[].relation` | ENUM(`EQUAL`, `ADD`, `SUBTRACT`, `MULTIPLY`) | Không | `EQUAL` | `pyRelation` | Phép toán |
| 9 | `actions[].whenCondition` | String | Không | `null` | `pyWhenCondition` | Điều kiện thực thi |
| 10 | `actions[].isDisabled` | Boolean | Có | `false` | `pyIsDisabled` | Tắt hành động |
| 11 | `actions[].nestedActions` | Array\<Action\> | Không | `[]` | — | Hành động con (cho APPEND_TO, IF, FOR_EACH) |
| 12 | `parameters` | Array\<Param\> | Không | `[]` | — | Tham số đầu vào |
| 13 | `pagesAndClasses` | Array\<PageDef\> | Không | `[]` | — | Khai báo pages |
| 14 | `callSuperclass` | Boolean | Có | `false` | `pyCallSuperclass` | Gọi DT cha trước |
| 15 | `isTestable` | Boolean | Có | `true` | — | Cho phép test inline |


#### O8-B: Designer Screen — Tab-by-Tab Layout

**Tổng quan:** 6 tabs. Giao diện chính là bảng hành động dạng tree (nested actions).

**Tab 1: Definition (giao diện chính — Action Tree Editor)**

*Toolbar:*
- `purpose` (Dropdown: 🔄 Transform / 🆕 Initialize / 📋 Copy / 🗺️ Map)
- Separator |
- `callSuperclass` (Toggle: "Call superclass Data Transform first")
- Separator |
- "+ Add Action", "Add IF Block", "Add FOR EACH Block", "Add Comment"
- Separator |
- "Expand All", "Collapse All"

*Action Tree Area:*
- **Cấu trúc tree (indented, collapsible):**
  - Mỗi action = 1 row, nested actions indent thêm 24px
  - Cột 1: **Drag handle** (⠿, 20px) — kéo thả reorder
  - Cột 2: **Action Type** icon + label (SET ➡️, APPEND_TO 📥, IF ❓, FOR_EACH 🔁, COMMENT 💬)
  - Cột 3: **Target** (PropertyPicker — autocomplete từ class context)
  - Cột 4: **Relation** (Dropdown: = / + / - / ×, chỉ hiện cho SET)
  - Cột 5: **Source** (Expression input — hỗ trợ property path, literal, expression)
  - Cột 6: **When** (Expression input — điều kiện, optional)
  - Cột 7: **Enabled** (Checkbox — disabled rows hiển thị strikethrough)
  - Cột 8: **Actions** (context menu: Insert Above, Insert Below, Indent, Outdent, Delete, Duplicate)
- **IF/ELSE Block rendering:**
  - IF row: nền `#FFF3E0` cam nhạt, hiển thị condition expression
  - ELSE IF row: nền `#FFF3E0`, thụt lề ngang hàng IF
  - ELSE row: nền `#FFF3E0`, không có condition
  - END IF: dòng mỏng nền `#FFF3E0` (auto-generated)
  - Nested actions bên trong IF/ELSE indent thêm 24px
- **FOR EACH Block rendering:**
  - FOR EACH row: nền `#E8F5E9` xanh lá nhạt
  - Hiển thị: "For each page in {PageList}" hoặc "For each key in {PageGroup}"
  - Nested actions indent thêm 24px
  - END FOR EACH: dòng mỏng (auto-generated)
- **APPEND_TO / APPEND_AND_MAP:**
  - Nested actions = các SET cho properties của page mới
  - Visual: nền `#E3F2FD` xanh nhạt cho block
- Hỗ trợ: Drag-drop reorder (cả trong và ngoài blocks), multi-select, copy-paste actions

**Tab 2: Pages & Classes**
- Bảng: Page Name, Class Name, Mode (READ_ONLY / READ_WRITE / WRITE_ONLY)
- "+ Add Page" button
- Class picker (autocomplete từ Rule-Obj-Class)

**Tab 3: Parameters**
- Bảng: Name, Direction (IN / OUT / IN_OUT), Data Type, Required, Default Value
- "+ Add Parameter" button

**Tab 4: Test**
- Form nhập giá trị cho target page properties (dynamic controls)
- Source page data (JSON editor hoặc form)
- Nút "Execute" (primary)
- Result panel: hiển thị target page sau transform (JSON tree view + diff)
- Execution trace: từng action đã thực thi, giá trị trước/sau

**Tab 5: History** — Shared component
**Tab 6: Usage** — Shared component

#### O8-C: Validation Rules

1. Phải có ≥ 1 action (trừ khi callSuperclass = true)
2. Mỗi SET action phải có target và source
3. APPEND_TO target phải là Page List hoặc Page Group property
4. IF block phải có condition expression hợp lệ
5. FOR EACH phải tham chiếu Page List hoặc Page Group tồn tại
6. Nested actions phải nằm trong block cha hợp lệ (IF, FOR EACH, APPEND_TO)
7. Property references phải tồn tại trong class context hoặc Pages & Classes
8. IF/END IF, FOR EACH/END FOR EACH phải đúng cặp (balanced)
9. Source expressions phải hợp lệ (property path, literal, hoặc function call)

---

### O9: Rule-Declare-DecisionTree — Decision Tree (Production-Ready)

**Rule Type:** `Rule-Declare-DecisionTree`
**Nhóm:** Decision
**Pega Equivalent:** `Rule-Declare-DecisionTree` (Records > Decision > Decision Tree)
**React Component:** `<DecisionTreeDesigner />`
**Route:** `/studio/rule/Rule-Declare-DecisionTree/{id}`

#### O9-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Declare-DecisionTree",
  "description": "",
  "evaluationMode": "FIRST_MATCH",
  "rootNode": {
    "id": "node-root",
    "nodeType": "BRANCH",
    "property": ".CustomerSegment",
    "label": "Customer Segment",
    "branches": [
      {
        "id": "branch-1",
        "operator": "EQUALS",
        "value": "VIP",
        "label": "VIP Customer",
        "childNode": {
          "id": "node-1-1",
          "nodeType": "BRANCH",
          "property": ".LoanAmount",
          "label": "Loan Amount",
          "branches": [
            {
              "id": "branch-1-1-1",
              "operator": "GREATER_THAN",
              "value": "1000000",
              "label": "> 1M",
              "childNode": {
                "id": "node-result-1",
                "nodeType": "RESULT",
                "resultValue": "APPROVED_AUTO",
                "resultProperty": ".Decision",
                "branches": []
              }
            }
          ],
          "otherwiseBranch": {
            "id": "branch-1-otherwise",
            "childNode": {
              "id": "node-result-2",
              "nodeType": "RESULT",
              "resultValue": "REVIEW",
              "resultProperty": ".Decision",
              "branches": []
            }
          }
        }
      }
    ],
    "otherwiseBranch": {
      "id": "branch-root-otherwise",
      "childNode": {
        "id": "node-result-default",
        "nodeType": "RESULT",
        "resultValue": "REJECTED",
        "resultProperty": ".Decision",
        "branches": []
      }
    }
  },
  "resultProperty": ".Decision",
  "resultType": "TEXT",
  "allowedResults": ["APPROVED_AUTO", "APPROVED_MANUAL", "REVIEW", "REJECTED"],
  "parameters": [],
  "pxObjClass": "Rule-Declare-DecisionTree"
}
```

**Bảng Properties Chi Tiết:**

| # | Property | Kiểu | Bắt Buộc | Mặc Định | Pega Field | Mô Tả |
|---|----------|------|----------|----------|------------|-------|
| 1 | `evaluationMode` | ENUM(`FIRST_MATCH`, `ALL_MATCHES`) | Có | `FIRST_MATCH` | `pyEvaluationMode` | Dừng ở kết quả đầu tiên hay lấy tất cả |
| 2 | `rootNode` | TreeNode | Có | — | — | Nút gốc của cây quyết định |
| 3 | `rootNode.nodeType` | ENUM(`BRANCH`, `RESULT`) | Có | — | — | Loại nút |
| 4 | `rootNode.property` | String | Có* | — | `pyProperty` | Property để đánh giá (chỉ BRANCH) |
| 5 | `rootNode.branches` | Array\<Branch\> | Có* | — | — | Các nhánh con (chỉ BRANCH) |
| 6 | `branches[].operator` | ENUM(`EQUALS`, `NOT_EQUALS`, `GREATER_THAN`, `LESS_THAN`, `GREATER_EQUAL`, `LESS_EQUAL`, `BETWEEN`, `IN`, `IS_TRUE`, `IS_FALSE`, `IS_BLANK`, `IS_NOT_BLANK`, `STARTS_WITH`, `CONTAINS`) | Có | — | `pyOperator` | Toán tử so sánh |
| 7 | `branches[].value` | String | Có* | — | `pyValue` | Giá trị so sánh |
| 8 | `branches[].childNode` | TreeNode | Có | — | — | Nút con (BRANCH hoặc RESULT) |
| 9 | `otherwiseBranch` | Branch | Không | `null` | — | Nhánh mặc định (Otherwise) |
| 10 | `resultProperty` | String | Có | — | `pyResultProperty` | Property nhận kết quả |
| 11 | `resultType` | ENUM(`TEXT`, `INTEGER`, `DECIMAL`, `BOOLEAN`, `DATE`) | Có | `TEXT` | `pyResultType` | Kiểu dữ liệu kết quả |
| 12 | `allowedResults` | Array\<String\> | Không | `[]` | — | Danh sách giá trị kết quả hợp lệ |
| 13 | `parameters` | Array\<Param\> | Không | `[]` | — | Tham số đầu vào |

#### O9-B: Designer Screen — Tab-by-Tab Layout

> **Decision Tree — Danh sách instances:**

![Decision Tree - Instance list hiển thị danh sách các Decision Tree rules trong hệ thống](../../../screenshots/decision-tree-instance-list.png)

*Hình: Danh sách instances của Decision Tree trong Dev Studio. Bảng hiển thị các cột: Name (tên rule), Applies To (class áp dụng), Availability (trạng thái), Description, RuleSet. Các instances bao gồm: pySetPropertyDialogHeader (Data-MO-DDF), pySetPropertyDialogHeader (Data-MO-DDF-Source), pySetPropertyDialogHeader (Data-MO-DDF-Destination), v.v.*

**Tổng quan:** 6 tabs trong Pega: Decision, Configuration, Parameters, Pages & Classes, Test cases, History. Giao diện chính là visual tree editor dạng nested if-then-else.

**Tab 1: Decision (giao diện chính — Visual Tree Editor)**

> **Decision Tree Designer — Tab Decision (Cây quyết định):**

![Decision Tree - Tab Decision hiển thị cây quyết định dạng nested if-then-else với các nhánh điều kiện](../../../screenshots/decision-tree-decision-tab.png)

*Hình: Tab Decision của Decision Tree "pySetPropertyDialogHeader" (class Data-MO-DDF). Giao diện hiển thị cây quyết định dạng nested if-then-else. Toolbar có nút Add Row, Show Conflicts, Show Completeness. Nhánh chính: if Top.pyToolBarSettings.pySave = true → continue, bên trong có các nhánh con kiểm tra Object Class (Data-MO-DDF-Source → "Edit: Source configurations", Data-MO-DDF-DecisionStrategy → "Edit: Decision strategy configurations", Data-MO-DDF-Destination → "Edit: Destination configurations", v.v.). Nhánh else: if pySave != true → continue với các nhánh trả về tên ngắn ("Source", "Decision strategy", "Destination", "Compose", "Merge", "Convert", "Data transform", "Filter", "Event strategy", "Static data", "Text analyzer"). Cuối cùng có otherwise → return "Properties".*

*Toolbar:*
- `evaluationMode` (Dropdown: 🎯 First Match / 📋 All Matches)
- Separator |
- `resultProperty` (PropertyPicker), `resultType` (Dropdown)
- Separator |
- "Expand All", "Collapse All", "Auto Layout"
- Separator |
- "Zoom In", "Zoom Out", "Fit to Screen"

*Tree Canvas:*
- **Hiển thị dạng cây ngang (horizontal tree) hoặc dọc (vertical tree):**
  - Toggle: "Horizontal" / "Vertical" layout
- **Branch Node (hình chữ nhật bo góc, nền trắng, viền `#1976D2`):**
  - Header: Property name (bold) + icon 🔀
  - Body: Danh sách branches dạng list
  - Mỗi branch: Operator + Value → mũi tên → child node
  - Otherwise branch: nền `#EEEEEE`, label "Otherwise"
  - Nút "+ Add Branch" ở cuối
  - Context menu: Add Branch, Add Otherwise, Convert to Result, Delete
- **Result Node (hình chữ nhật bo góc, nền `#E8F5E9` xanh lá, viền `#4CAF50`):**
  - Hiển thị: Result value (bold, lớn)
  - Icon ✅
  - Click để edit result value (inline hoặc dropdown nếu có allowedResults)
  - Context menu: Edit, Convert to Branch, Delete
- **Connecting lines:** Đường nối giữa các nodes, có mũi tên
- **Drag-drop:** Kéo thả nodes để restructure tree
- **Click node:** Mở side panel chi tiết (property picker, operator, value)

**Tab 2: Configuration**

> **Decision Tree Designer — Tab Configuration:**

![Decision Tree - Tab Configuration hiển thị các tùy chọn cấu hình và kết quả](../../../screenshots/decision-tree-configuration-tab.png)

*Hình: Tab Configuration của Decision Tree. Phần Options gồm các checkbox: Allow changes to function lists, Allow adding of nodes to the decision tree (đã check), Allow selection of 'evaluate property' option, Allow selection of 'call decision' option, Allow selection of additional return actions. Phần Results có trường "Results defined by property" và các section mở rộng: Additional Allowed Results, Preset Values.*

- Options: checkboxes cấu hình hành vi tree editor
- Results: `resultProperty` (PropertyPicker), Additional Allowed Results, Preset Values

**Tab 3: Parameters**

> **Decision Tree Designer — Tab Parameters:**

![Decision Tree - Tab Parameters hiển thị bảng tham số đầu vào](../../../screenshots/decision-tree-parameters-tab.png)

*Hình: Tab Parameters của Decision Tree. Bảng hiển thị các cột: Name, Description, Data type (dropdown: String/Boolean/Integer/Page Name), Required (dropdown: Yes/No), Smartprompt type, Validate as. Có nút "+" để thêm parameter mới.*

- Bảng: Name, Description, Data Type, Required, Smartprompt type, Validate as
- "+ Add item" button

**Tab 4: Pages & Classes**

> **Decision Tree Designer — Tab Pages & Classes:**

![Decision Tree - Tab Pages & Classes hiển thị mapping giữa page name và class](../../../screenshots/decision-tree-pages-classes-tab.png)

*Hình: Tab Pages & Classes của Decision Tree. Bảng gồm 2 cột: Page name và Class. Dòng dữ liệu: Top → Rule-. Có nút "+" để thêm mapping mới.*

- Bảng: Page Name, Class
- "+ Add item" button

**Tab 5: Test cases**

> **Decision Tree Designer — Tab Test cases:**

![Decision Tree - Tab Test cases hiển thị danh sách test cases](../../../screenshots/decision-tree-test-cases-tab.png)

*Hình: Tab Test cases của Decision Tree. Toolbar có các nút: Run selected, Add new, Refresh, Export to Excel. Bảng hiển thị các cột: Name, Created by, Last run, Disabled, Run/Expected time, Result. Hiện tại hiển thị "No items".*

- Toolbar: Run selected, Add new, Refresh, Export to Excel
- Bảng: Name, Created by, Last run, Disabled, Run/Expected time, Result

**Tab 6: History**

> **Decision Tree Designer — Tab History:**

![Decision Tree - Tab History hiển thị thông tin lịch sử và tài liệu](../../../screenshots/decision-tree-history-tab.png)

*Hình: Tab History của Decision Tree. Gồm các section: Availability details (Reason for availability change), Alternate rules (bảng Rule type/Instance name/Notes — No items), Documentation (Description, Usage), Custom fields (bảng Name/Value/Type — No items), History details (bảng Operator ID/Operator name/Date/System ID — Last added by: dangm/Massimiliano D'Angelo/December 5 2018, Last updated by: dangm, Last moved by: dangm).*

- Availability details, Alternate rules, Documentation, Custom fields, History details

#### O9-C: Validation Rules

1. rootNode phải tồn tại và có nodeType = BRANCH
2. Mỗi BRANCH node phải có ≥ 1 branch
3. Mỗi branch phải có operator và value (trừ IS_TRUE, IS_FALSE, IS_BLANK, IS_NOT_BLANK)
4. BETWEEN operator: phải có 2 values (value1, value2) và value1 < value2
5. Mỗi branch phải có childNode (BRANCH hoặc RESULT)
6. RESULT node phải có resultValue
7. resultProperty phải tồn tại trong class context
8. Tree depth không quá 10 levels (khuyến nghị ≤ 5)
9. Không có circular references trong tree


---

### O10: Rule-Declare-When — When Rule (Production-Ready)

**Rule Type:** `Rule-Declare-When`
**Nhóm:** Decision
**Pega Equivalent:** `Rule-Declare-When` (Records > Decision > When)
**React Component:** `<WhenRuleDesigner />`
**Route:** `/studio/rule/Rule-Declare-When/{id}`

#### O10-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Declare-When",
  "description": "",
  "logicType": "SIMPLE",
  "simpleConditions": [
    {
      "id": "cond-1",
      "order": 1,
      "property": ".Status",
      "operator": "EQUALS",
      "value": "Open",
      "valueType": "LITERAL",
      "comparisonProperty": null,
      "logicalOperator": "AND"
    },
    {
      "id": "cond-2",
      "order": 2,
      "property": ".Priority",
      "operator": "IN",
      "value": "HIGH,URGENT",
      "valueType": "LITERAL",
      "comparisonProperty": null,
      "logicalOperator": "AND"
    }
  ],
  "advancedExpression": null,
  "referencedWhens": [],
  "parameters": [],
  "invertResult": false,
  "cacheable": true,
  "cacheScope": "REQUESTOR",
  "pxObjClass": "Rule-Declare-When"
}
```

**Bảng Properties Chi Tiết:**

| # | Property | Kiểu | Bắt Buộc | Mặc Định | Pega Field | Mô Tả |
|---|----------|------|----------|----------|------------|-------|
| 1 | `logicType` | ENUM(`SIMPLE`, `ADVANCED`, `COMPOSITE`) | Có | `SIMPLE` | `pyLogicType` | Chế độ logic |
| 2 | `simpleConditions` | Array\<Condition\> | Có* | `[]` | — | Danh sách điều kiện (SIMPLE mode) |
| 3 | `simpleConditions[].property` | String | Có | — | `pyProperty` | Property cần đánh giá |
| 4 | `simpleConditions[].operator` | ENUM(`EQUALS`, `NOT_EQUALS`, `GREATER_THAN`, `LESS_THAN`, `GREATER_EQUAL`, `LESS_EQUAL`, `BETWEEN`, `IN`, `NOT_IN`, `IS_TRUE`, `IS_FALSE`, `IS_BLANK`, `IS_NOT_BLANK`, `STARTS_WITH`, `ENDS_WITH`, `CONTAINS`, `NOT_CONTAINS`) | Có | — | `pyOperator` | Toán tử |
| 5 | `simpleConditions[].value` | String | Có* | — | `pyValue` | Giá trị so sánh |
| 6 | `simpleConditions[].valueType` | ENUM(`LITERAL`, `PROPERTY`, `PARAM`, `EXPRESSION`) | Có | `LITERAL` | — | Loại giá trị |
| 7 | `simpleConditions[].comparisonProperty` | String | Không | `null` | — | Property so sánh (khi valueType=PROPERTY) |
| 8 | `simpleConditions[].logicalOperator` | ENUM(`AND`, `OR`) | Có | `AND` | — | Toán tử logic nối với condition tiếp theo |
| 9 | `advancedExpression` | String | Có* | `null` | `pyExpression` | Biểu thức logic tự do (ADVANCED mode) |
| 10 | `referencedWhens` | Array\<WhenRef\> | Không | `[]` | — | Tham chiếu When rules khác (COMPOSITE mode) |
| 11 | `invertResult` | Boolean | Có | `false` | `pyInvertResult` | Đảo ngược kết quả (NOT) |
| 12 | `cacheable` | Boolean | Có | `true` | `pyCacheable` | Cho phép cache kết quả |
| 13 | `cacheScope` | ENUM(`REQUESTOR`, `NODE`, `THREAD`) | Không | `REQUESTOR` | `pyCacheScope` | Phạm vi cache |
| 14 | `parameters` | Array\<Param\> | Không | `[]` | — | Tham số đầu vào |

#### O10-B: Designer Screen — Tab-by-Tab Layout

**Tổng quan:** 5 tabs. Giao diện chính có 3 chế độ: Simple, Advanced, Composite.

**Tab 1: Condition (giao diện chính)**

*Toolbar:*
- `logicType` (Radio group: 📋 Simple / ✏️ Advanced / 🔗 Composite)
- Separator |
- `invertResult` (Toggle: "NOT — Invert result")
- Separator |
- `cacheable` (Toggle: "Cache result"), `cacheScope` (Dropdown, chỉ hiện khi cacheable=true)

*Simple Mode (mặc định):*
- **Condition Builder (visual):**
  - Mỗi condition = 1 row:
    - Logical operator badge (AND/OR — click để toggle, nền `#E3F2FD`)
    - Property (PropertyPicker — autocomplete)
    - Operator (Dropdown — danh sách 18 operators)
    - Value input (dynamic theo operator):
      - EQUALS/NOT_EQUALS: Text/Number/Date input
      - BETWEEN: 2 inputs (from, to)
      - IN/NOT_IN: Multi-value chips input
      - IS_TRUE/IS_FALSE/IS_BLANK/IS_NOT_BLANK: không có value input
      - STARTS_WITH/ENDS_WITH/CONTAINS: Text input
    - Value Type toggle (📝 Literal / 🔗 Property / ⚙️ Param / 📐 Expression)
    - Delete button (🗑️)
  - "+ Add Condition" button ở cuối
  - Drag-drop reorder conditions
  - Grouping: chọn nhiều conditions → "Group" → tạo nested group với AND/OR
- **Preview panel (bên phải, 30%):**
  - Hiển thị logic string: `.Status == "Open" AND .Priority IN ("HIGH", "URGENT")`
  - Auto-update khi thay đổi conditions

*Advanced Mode:*
- **Expression Editor (full-width):**
  - Code editor (Monaco) với syntax highlighting
  - Autocomplete cho property paths, operators, functions
  - Syntax: `.Property == "value" AND (.Amount > 1000 OR .Type == "VIP")`
  - Validation real-time (red underline cho lỗi)
- **Property palette (bên phải):** Danh sách properties có thể kéo vào editor

*Composite Mode:*
- **When Rule References:**
  - Bảng: When Rule (RuleReference picker), Logical Operator (AND/OR/NOT)
  - "+ Add When Reference" button
  - Preview: `WhenIsVIP AND NOT WhenIsBlocked`

**Tab 2: Parameters**
- Bảng: Name, Data Type, Required, Default Value
- "+ Add Parameter" button

**Tab 3: Test**
- Form nhập giá trị cho mỗi property trong conditions (dynamic controls)
- Nút "Evaluate" (primary)
- Result: ✅ TRUE hoặc ❌ FALSE (lớn, rõ ràng)
- Evaluation trace: từng condition đã đánh giá, kết quả từng condition
- Nếu invertResult=true: hiển thị "Original: TRUE → Inverted: FALSE"

**Tab 4: History** — Shared component
**Tab 5: Usage** — Shared component

#### O10-C: Validation Rules

1. SIMPLE mode: phải có ≥ 1 condition
2. Mỗi condition phải có property và operator
3. Operator yêu cầu value: phải có value (trừ IS_TRUE, IS_FALSE, IS_BLANK, IS_NOT_BLANK)
4. BETWEEN: phải có 2 values
5. IN/NOT_IN: phải có ≥ 1 value
6. ADVANCED mode: expression phải hợp lệ (parseable)
7. COMPOSITE mode: phải có ≥ 1 When reference
8. Referenced When rules phải tồn tại
9. Property references phải tồn tại trong class context


---
