# UI View & Form Rendering Conventions

Các quy tắc bắt buộc áp dụng khi làm việc với module `pega-ui`, dựa trên mô hình View/Section/Harness của Pega Infinity '25 Constellation UI. Kiro phải tuân thủ tuyệt đối khi sinh code.

## 1. Core Concepts

Pega UI system có 3 tầng lồng nhau:
- **Harness** (Layout tổng): Khung chính của màn hình (VD: "Perform" harness cho Assignment, "Review" harness cho read-only).
- **View** (Nhóm nội dung): Một phần của Harness, chứa nhiều Sections (VD: "Customer Info" view).
- **Section** (Form chi tiết): Nhóm các fields cụ thể (VD: "Address Section" chứa Street, City, Zip).

## 2. View Definition Schema

### 2.1. Entity `ViewDefinition`

```java
record ViewDefinition(
    UUID id,
    String viewName,
    String caseTypeId,          // FK → CaseTypeDefinition
    ViewType viewType,          // FORM, CONFIRM, REVIEW, LIST, SUMMARY
    String harnessType,         // "Perform", "Review", "New", "Confirm"
    List<ViewSection> sections,
    List<ViewAction> actions,   // nút bấm cuối form
    String description,
    int version,
    String status               // DRAFT, ACTIVE, DEPRECATED
) {}

enum ViewType { FORM, CONFIRM, REVIEW, LIST, SUMMARY }
```

### 2.2. View Section

```java
record ViewSection(
    String sectionId,
    String title,               // tiêu đề section (nullable = no header)
    SectionLayout layout,       // STACKED, TWO_COLUMN, THREE_COLUMN, INLINE
    List<ViewField> fields,
    String visibilityCondition, // When Rule ID hoặc expression (nullable = always visible)
    boolean collapsible,
    boolean defaultCollapsed
) {}

enum SectionLayout { STACKED, TWO_COLUMN, THREE_COLUMN, INLINE }
```

### 2.3. View Field

```java
record ViewField(
    String fieldId,
    String propertyPath,        // VD: ".Customer.FirstName"
    String label,               // display label (override property's displayLabel)
    FieldDisplayMode displayMode, // EDITABLE, READ_ONLY, HIDDEN
    FieldControlType controlType, // AUTO, TEXT_INPUT, DROPDOWN, CHECKBOX, etc.
    boolean required,           // override property's required
    String placeholder,
    String helpText,
    String visibilityCondition, // When Rule ID (nullable)
    String disableCondition,    // When Rule ID (nullable)
    List<FieldValidation> validations,
    int columnSpan              // 1, 2, or 3 (cho multi-column layout)
) {}

enum FieldDisplayMode { EDITABLE, READ_ONLY, HIDDEN }

enum FieldControlType {
    AUTO,           // tự chọn dựa trên PropertyType
    TEXT_INPUT, TEXT_AREA, RICH_TEXT_EDITOR,
    DROPDOWN, RADIO_GROUP, CHECKBOX, TOGGLE,
    DATE_PICKER, DATETIME_PICKER, TIME_PICKER,
    NUMBER_INPUT, CURRENCY_INPUT,
    FILE_UPLOAD, IMAGE_UPLOAD,
    AUTOCOMPLETE, SEARCH_BOX,
    DATA_REFERENCE_PICKER,      // chọn từ Data Page
    REPEATING_GRID              // cho PAGE_LIST properties
}

record FieldValidation(
    String validationRuleId,    // FK → ValidationRule hoặc WhenRule
    String message,
    ValidationTrigger trigger   // ON_CHANGE, ON_BLUR, ON_SUBMIT
) {}

enum ValidationTrigger { ON_CHANGE, ON_BLUR, ON_SUBMIT }
```

### 2.4. View Actions

```java
record ViewAction(
    String actionId,
    String label,               // VD: "Submit", "Approve", "Reject"
    ActionType actionType,
    ActionStyle style,          // PRIMARY, SECONDARY, DANGER, LINK
    String confirmMessage,      // nullable — hiển thị confirm dialog trước khi thực hiện
    String visibilityCondition, // nullable
    List<ActionStep> steps      // chuỗi hành động khi click
) {}

enum ActionType { SUBMIT, SAVE_DRAFT, CANCEL, CUSTOM }
enum ActionStyle { PRIMARY, SECONDARY, DANGER, LINK }

sealed interface ActionStep permits
    SetPropertyStep, RunDataTransformStep, RunActivityStep,
    AdvanceFlowStep, ChangeStageStep, RefreshSectionStep {

    record SetPropertyStep(String propertyPath, String value) implements ActionStep {}
    record RunDataTransformStep(String transformId) implements ActionStep {}
    record RunActivityStep(String activityName) implements ActionStep {}
    record AdvanceFlowStep() implements ActionStep {}
    record ChangeStageStep(String targetStage) implements ActionStep {}
    record RefreshSectionStep(String sectionId) implements ActionStep {}
}
```

## 3. Dynamic Form Rendering

### 3.1. Render Pipeline
```
1. Load ViewDefinition theo viewId (từ AssignmentShape.viewId)
2. Resolve visibility conditions cho sections và fields
3. Map propertyPath → giá trị từ Clipboard (pyWorkPage)
4. Render form controls dựa trên controlType + PropertyType
5. Bind validations (client-side + server-side)
6. Render action buttons
```

### 3.2. Control Type Auto-Resolution
Khi `controlType = AUTO`, engine chọn control dựa trên `PropertyType`:

| PropertyType | Default Control |
|-------------|----------------|
| TEXT | TEXT_INPUT |
| TEXT_AREA | TEXT_AREA |
| INTEGER, DECIMAL | NUMBER_INPUT |
| BOOLEAN | TOGGLE |
| DATE | DATE_PICKER |
| DATETIME | DATETIME_PICKER |
| PICKLIST | DROPDOWN |
| EMAIL | TEXT_INPUT (email validation) |
| PHONE | TEXT_INPUT (phone mask) |
| ATTACHMENT | FILE_UPLOAD |
| DATA_REFERENCE | DATA_REFERENCE_PICKER |
| EMBEDDED_DATA (PAGE_LIST) | REPEATING_GRID |

## 4. Repeating Grid (PAGE_LIST Display)

```java
record RepeatingGridConfig(
    String propertyPath,            // VD: ".OrderItems"
    List<GridColumn> columns,
    boolean allowAdd,
    boolean allowDelete,
    boolean allowReorder,
    int maxRows,                    // 0 = unlimited
    String addLabel                 // VD: "Add Item"
) {}

record GridColumn(
    String propertyPath,            // relative: ".ProductName" (trong OrderItem)
    String label,
    FieldControlType controlType,
    int width                       // percentage
) {}
```

## 5. Data Persistence

| Entity | Storage | Mô tả |
|--------|---------|-------|
| `ViewDefinition` | Table + JSONB | Metadata columns + `sections`, `actions` as JSONB |

## 6. Events phát ra

| Event | Khi nào |
|-------|---------|
| `view.rendered` | Form được render cho user |
| `view.submitted` | User submit form |
| `view.validation.failed` | Validation thất bại |
| `view.action.executed` | Action button được click |

## 7. View Designer UI (Form Builder)

- **Canvas giữa:** Preview form layout (WYSIWYG).
- **Field palette trái:** Kéo thả fields từ Data Model vào canvas.
- **Properties panel phải:** Cấu hình field (label, required, visibility, control type).
- **Section management:** Thêm/xóa sections, chọn layout (1/2/3 cột).
- **Action bar editor:** Cấu hình nút bấm cuối form.
- **Preview mode:** Xem form với sample data.
