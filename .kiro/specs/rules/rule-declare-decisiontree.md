# Rule-Declare-DecisionTree — Decision Tree

## Requirements

### Yêu Cầu C4: Decision Tree Designer

**User Story:** Là một Business Analyst, tôi muốn có màn hình thiết kế Decision Tree dạng cây trực quan, để định nghĩa logic quyết định phức tạp với nhiều nhánh lồng nhau.

#### Tiêu Chí Chấp Nhận

> **Tham khảo Pega — Decision Tree Designer:**
![Decision Tree Designer — Tab Configuration hiển thị cấu hình cây quyết định](../../../screenshots/72-decision-tree-configuration-tab.png)

1. THE Decision_Tree_Designer SHALL hiển thị cây quyết định với các node là điều kiện và leaf là kết quả.
2. THE Decision_Tree_Designer SHALL cho phép thêm nhánh con cho mỗi node bằng cách click "+ Add Branch".
3. WHEN người dùng click vào một node, THE Decision_Tree_Designer SHALL mở panel cấu hình: property, operator, value, và result (nếu là leaf).
4. THE Decision_Tree_Designer SHALL hỗ trợ kéo thả để sắp xếp lại thứ tự nhánh.
5. THE Decision_Tree_Designer SHALL hiển thị đường dẫn từ root đến leaf khi hover vào một node.

---

### Yêu Cầu G9: Rule-Declare-DecisionTree — Cây Quyết Định

**Rule Type:** `Rule-Declare-DecisionTree`
**Nhóm:** Decision & Logic
**Mục đích:** Định nghĩa cây quyết định với các nhánh điều kiện lồng nhau. Phù hợp cho logic phân nhánh phức tạp hơn Decision Table — mỗi nhánh có thể dẫn đến nhánh con hoặc kết quả cuối.

> **Tham khảo Pega — Decision Tree Instance List & Designer (tất cả tabs):**
![Decision Tree Designer — Tab Decision hiển thị cây quyết định với các nhánh điều kiện lồng nhau](../../../screenshots/G-EXT-024-decision-tree-designer-tree-tab.png)
![Decision Tree — Tab Parameters hiển thị: Input/Output parameters](../../../screenshots/decision-tree-parameters-tab.png)
![Decision Tree — Tab Test Cases hiển thị: Unit test configuration](../../../screenshots/decision-tree-test-cases-tab.png)

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `rootNode` | TreeNode | Có | Node gốc của cây |
| `rootNode.id` | String | Có | ID node |
| `rootNode.property` | String | Có | Property đánh giá |
| `rootNode.branches` | Array\<Branch\> | Có | Danh sách nhánh |
| `branches[].id` | String | Có | ID nhánh |
| `branches[].operator` | ENUM(`EQUALS`, `NOT_EQUALS`, `GREATER_THAN`, `LESS_THAN`, `GREATER_EQUAL`, `LESS_EQUAL`, `BETWEEN`, `IN`, `IS_BLANK`, `IS_NOT_BLANK`, `IS_TRUE`, `IS_FALSE`, `OTHERWISE`) | Có | Toán tử |
| `branches[].value` | Object | Không | Giá trị so sánh |
| `branches[].resultType` | ENUM(`RETURN_VALUE`, `SUB_TREE`) | Có | Loại kết quả: trả về giá trị hoặc tiếp tục cây con |
| `branches[].returnValue` | Object | Không | Giá trị trả về (khi RETURN_VALUE) |
| `branches[].subTree` | TreeNode | Không | Cây con (khi SUB_TREE) |
| `resultProperty` | String | Có | Property nhận kết quả cuối cùng |
| `resultDataType` | String | Có | Kiểu dữ liệu kết quả |
| `allowMultipleResults` | Boolean | Có | Cho phép nhiều kết quả |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Tree** — TreeView designer (giao diện chính)
- Tab 2: **Results** — Cấu hình kết quả
- Tab 3: **Test** — Test cây quyết định

**Layout Chi Tiết:**

**Tab Tree (giao diện chính):**
- **TreeView component** chiếm toàn bộ chiều rộng:
  - Root node hiển thị property đánh giá đầu tiên
  - Mỗi node hiển thị: Property name, icon expand/collapse
  - Mỗi branch hiển thị: Operator + Value → Result hoặc Sub-tree
  - Branches dạng indented list dưới mỗi node
  - Kết quả cuối (leaf) hiển thị với icon ✅ và giá trị trả về
  - OTHERWISE branch hiển thị cuối cùng với nền xám
- **Context menu** khi right-click node/branch:
  - Add Branch, Add Sub-tree, Edit, Delete, Move Up, Move Down
- **Properties Panel (Right Drawer)** khi select node:
  - Property (PropertyPicker)
  - Danh sách branches: Operator (Dropdown), Value (Dynamic input), Result Type (Radio)
  - Nếu RETURN_VALUE: Value input
  - Nếu SUB_TREE: Nested property picker
- Nút "+ Add Branch" ở cuối mỗi node
- Visual connector lines giữa nodes

**Tab Results:**
- `resultProperty` (PropertyPicker)
- `resultDataType` (Dropdown)
- `allowMultipleResults` (Toggle)

**Tab Test:**
- Form nhập giá trị cho properties xuất hiện trong cây
- Nút "Evaluate"
- Highlight path đã đi qua trong tree (nền xanh)
- Hiển thị kết quả cuối cùng

**Validation Rules:**
- Root node phải có ít nhất 1 branch
- Mỗi node phải có ít nhất 1 branch (không có dead-end)
- Nên có OTHERWISE branch ở mỗi level (warning nếu thiếu)
- `resultProperty` phải tồn tại
- Không cho phép cây sâu quá 10 levels (performance warning)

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

**Tổng quan:** 6 tabs trong Pega: Decision, Configuration, Parameters, Pages & Classes, Test cases, History. Giao diện chính là visual tree editor dạng nested if-then-else.

**Tab 1: Decision (giao diện chính — Visual Tree Editor)**

> **Decision Tree Designer — Tab Decision (Cây quyết định):**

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

- Options: checkboxes cấu hình hành vi tree editor
- Results: `resultProperty` (PropertyPicker), Additional Allowed Results, Preset Values

**Tab 3: Parameters**

> **Decision Tree Designer — Tab Parameters:**

- Bảng: Name, Description, Data Type, Required, Smartprompt type, Validate as
- "+ Add item" button

**Tab 4: Pages & Classes**

> **Decision Tree Designer — Tab Pages & Classes:**

- Bảng: Page Name, Class
- "+ Add item" button

**Tab 5: Test cases**

> **Decision Tree Designer — Tab Test cases:**

- Toolbar: Run selected, Add new, Refresh, Export to Excel
- Bảng: Name, Created by, Last run, Disabled, Run/Expected time, Result

**Tab 6: History**

> **Decision Tree Designer — Tab History:**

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

## Design

# Rule-Declare-DecisionTree — Decision Tree Evaluation

> Extracted from design.md §23 (G9). Module: `pega-decision`

## Rule Type
- `rule_type`: `Rule-Declare-DecisionTree`
- `applies_to`: any class

## JSONB Content Schema

```java
public record DecisionTreeContent(
    TreeNode rootNode, String resultProperty, String resultDataType
) {}

public record TreeNode(String id, String property, List<TreeBranch> branches) {}

public record TreeBranch(String id, String operator, Object value,
    String resultType, Object returnValue, TreeNode subTree) {}
// resultType: RETURN_VALUE, SUB_TREE
```

## Designer Screen
- Tree diagram (collapsible nodes)
- Branch node: condition display
- Leaf node: result display
- Drag-drop restructure
- Test panel with sample inputs


---

## Cross-Rule Interactions

### Outbound
- _(leaf rule — evaluates clipboard properties only)_

### Inbound
| Caller | When | Context |
|--------|------|---------|
| **Flow** (DecisionShape) | Branch evaluation | Traverses tree nodes, returns leaf result. |
| **Activity** | Evaluate step | Explicit evaluation with inputs. |

### Tree Structure
- BranchNode: property + operator + branches (recursive)
- ResultNode: leaf with return value
- Traversal: depth-first, first matching branch at each level

### Error Handling
- No branch matches → otherwise branch (if exists) → null
- Property not found → branch condition false, skip

### E2E Coverage
- `features/cross-rule/decision-composition.feature`

### E2E Test Coverage
- Per-spec tests: `features/cross-rule-per-spec/rule-declare-decisiontree-cross-rule.feature`
