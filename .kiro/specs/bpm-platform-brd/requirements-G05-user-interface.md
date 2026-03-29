---

### Yêu Cầu G18: Rule-HTML-Section — UI Section

**Rule Type:** `Rule-HTML-Section`
**Nhóm:** User Interface
**Mục đích:** Định nghĩa một đơn vị UI tái sử dụng — chứa layout grid và field controls. Section là building block cơ bản nhất của Constellation DX UI. Sections được nhúng vào Harness hoặc Section khác.

> **Tham khảo Pega — Section Instance List & Designer:**

![Dev Studio — Danh sách Section instances](../../../screenshots/38-section-instance-list.png)

*Hình: Section Instance List — Danh sách các Section rules*

![Section Designer — Design tab](../../../screenshots/73-section-designer-design-tab.png)

*Hình: Section Designer — Tab Design hiển thị layout editor với các field controls, kéo thả để tạo form UI*

![Section Designer — Settings tab](../../../screenshots/74-section-designer-settings-tab.png)

*Hình: Section Designer — Tab Settings hiển thị: Section configuration, visibility conditions*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `sectionFormat` | ENUM(`STANDARD`, `REPEATING_GRID`, `REPEATING_DYNAMIC`, `TREE_GRID`, `TABBED`) | Có | Loại section |
| `layout` | Object | Có | Cấu hình layout |
| `layout.type` | ENUM(`INLINE_GRID_DOUBLE`, `INLINE_GRID_TRIPLE`, `INLINE_GRID_SINGLE`, `STACKED`, `INLINE_MIDDLE`, `DYNAMIC`) | Có | Loại layout grid |
| `layout.columns` | Integer | Không | Số cột (1-4) |
| `fields` | Array\<FieldDef\> | Có | Danh sách fields |
| `fields[].id` | String | Có | ID field |
| `fields[].property` | String | Có | Property reference |
| `fields[].label` | String | Không | Label hiển thị (override localized label) |
| `fields[].controlType` | ENUM(`TEXT_INPUT`, `TEXT_AREA`, `DROPDOWN`, `RADIO_BUTTONS`, `CHECKBOX`, `DATE_PICKER`, `DATETIME_PICKER`, `AUTOCOMPLETE`, `CURRENCY`, `EMAIL`, `PHONE`, `URL`, `RICH_TEXT_EDITOR`, `FILE_UPLOAD`, `IMAGE`, `LINK`, `BUTTON`, `ICON`, `DISPLAY_TEXT`, `SECTION_INCLUDE`, `REPEATING_GRID`) | Có | Loại control |
| `fields[].row` | Integer | Có | Vị trí hàng trong grid |
| `fields[].column` | Integer | Có | Vị trí cột trong grid |
| `fields[].colSpan` | Integer | Không | Số cột chiếm (default 1) |
| `fields[].required` | Boolean | Không | Bắt buộc nhập |
| `fields[].readOnly` | Boolean | Không | Chỉ đọc |
| `fields[].visible` | Boolean | Không | Hiển thị (default true) |
| `fields[].visibilityCondition` | String | Không | When rule cho visibility |
| `fields[].enableCondition` | String | Không | When rule cho enable/disable |
| `fields[].placeholder` | String | Không | Placeholder text |
| `fields[].tooltip` | String | Không | Tooltip |
| `fields[].controlConfig` | Object | Không | Cấu hình riêng cho control type |
| `fields[].controlConfig.options` | Array\<Option\> | Không | Options cho DROPDOWN/RADIO (static) |
| `fields[].controlConfig.dataPageSource` | String | Không | Data Page cho dynamic options |
| `fields[].controlConfig.displayProperty` | String | Không | Property hiển thị từ Data Page |
| `fields[].controlConfig.valueProperty` | String | Không | Property giá trị từ Data Page |
| `fields[].controlConfig.maxFileSize` | Integer | Không | Max file size MB (cho FILE_UPLOAD) |
| `fields[].controlConfig.acceptedTypes` | Array\<String\> | Không | MIME types (cho FILE_UPLOAD) |
| `fields[].controlConfig.sectionRef` | String | Không | Section reference (cho SECTION_INCLUDE) |
| `fields[].onChangeActions` | Array\<String\> | Không | OnChange rule references |
| `conditionalSections` | Array\<ConditionalSection\> | Không | Sections hiển thị có điều kiện |
| `conditionalSections[].whenRule` | String | Có | Điều kiện |
| `conditionalSections[].sectionRef` | String | Có | Section reference |
| `repeatingConfig` | Object | Không | Cấu hình cho REPEATING_GRID/DYNAMIC |
| `repeatingConfig.sourcePageList` | String | Không | PageList nguồn |
| `repeatingConfig.allowAdd` | Boolean | Không | Cho phép thêm row |
| `repeatingConfig.allowDelete` | Boolean | Không | Cho phép xóa row |
| `repeatingConfig.allowReorder` | Boolean | Không | Cho phép sắp xếp lại |
| `repeatingConfig.maxRows` | Integer | Không | Số row tối đa |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Design** — Visual form designer (giao diện chính)
- Tab 2: **Configuration** — Section format, layout settings
- Tab 3: **Expressions** — Visibility/enable conditions
- Tab 4: **Preview** — Preview section rendering

**Layout Chi Tiết:**

**Tab Design (Visual Form Designer — giao diện chính):**
- **Left Panel (Field Palette — 20% width):**
  - Accordion sections:
    - "Properties": Danh sách properties từ class (drag-drop vào canvas)
    - "Controls": Danh sách control types (Text Input, Dropdown, Date Picker...)
    - "Layouts": Layout options (2-column, 3-column, Stacked)
    - "Sections": Danh sách sections có thể include
  - Search bar phía trên
- **Center Canvas (60% width):**
  - Grid layout hiển thị fields đã đặt
  - Drag-drop fields từ palette vào grid cells
  - Resize fields (colSpan) bằng drag handle
  - Click field → highlight + show properties panel
  - Empty cells hiển thị "Drop field here" placeholder
  - Row/column indicators
  - Nút "+ Add Row" ở cuối grid
- **Right Panel (Field Properties — 20% width):**
  - Khi select field:
    - Property (PropertyPicker — read-only nếu đã bind)
    - Label (Text input)
    - Control Type (Dropdown)
    - Required (Toggle), Read Only (Toggle), Visible (Toggle)
    - Placeholder (Text), Tooltip (Text)
    - Visibility Condition (RuleReference — When rule)
    - Enable Condition (RuleReference — When rule)
    - Control Config (dynamic form theo control type)
    - OnChange Actions (Multi-select RuleReference)

**Tab Configuration:**
- `sectionFormat` (Dropdown)
- `layout.type` (Visual selector — grid previews)
- `layout.columns` (Number 1-4)
- Cho REPEATING_GRID: `repeatingConfig` form (sourcePageList, allowAdd, allowDelete, maxRows)

**Tab Expressions:**
- Bảng conditional sections: When Rule (RuleReference), Section (RuleReference)
- Bảng field visibility overrides

**Tab Preview:**
- Live preview section với mock data
- Toggle: Desktop / Tablet / Mobile view
- Toggle: Read mode / Edit mode

**Validation Rules:**
- Phải có ít nhất 1 field
- Field positions (row, column) không được overlap
- DROPDOWN/RADIO phải có options (static hoặc dataPageSource)
- SECTION_INCLUDE `sectionRef` phải tồn tại
- REPEATING_GRID phải có `repeatingConfig.sourcePageList`
- Visibility/enable conditions phải reference When rules tồn tại

---

### Yêu Cầu G19: Rule-HTML-Harness — Harness

**Rule Type:** `Rule-HTML-Harness`
**Nhóm:** User Interface
**Mục đích:** Định nghĩa container UI cho một màn hình hoàn chỉnh. Harness chứa các Sections và xác định layout tổng thể. Có 4 loại chính: PERFORM (form xử lý), REVIEW (xem chi tiết), CONFIRM (xác nhận), NEW (tạo mới).

> **Tham khảo Pega — Harness Instance List & Designer:**

![Dev Studio — Danh sách Harness instances](../../../screenshots/46-harness-instance-list.png)

*Hình: Harness Instance List — Danh sách các Harness rules với Purpose: Perform, Review, pyCreate*

![Harness Designer — Design tab](../../../screenshots/101-harness-designer-design-tab.png)

*Hình: Harness Designer — Tab Design hiển thị layout editor với Section references*

![Harness Designer — Display Options tab](../../../screenshots/102-harness-designer-display-options-tab.png)

*Hình: Harness Designer — Tab Display Options hiển thị: Scripts, Stylesheets, Display settings*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `harnessType` | ENUM(`PERFORM`, `REVIEW`, `CONFIRM`, `NEW`, `CUSTOM`) | Có | Loại harness |
| `harnessLayout` | ENUM(`SINGLE_COLUMN`, `TWO_COLUMN`, `THREE_COLUMN_CONSTELLATION`, `TABBED`, `WIZARD`) | Có | Layout tổng thể |
| `sections` | Array\<HarnessSection\> | Có | Danh sách sections trong harness |
| `sections[].id` | String | Có | ID |
| `sections[].sectionRef` | String | Có | Reference đến Section rule |
| `sections[].region` | ENUM(`MAIN`, `LEFT_SUMMARY`, `RIGHT_UTILITIES`, `HEADER`, `FOOTER`, `TAB`) | Có | Vùng đặt section |
| `sections[].tabName` | String | Không | Tên tab (khi region = TAB) |
| `sections[].tabOrder` | Integer | Không | Thứ tự tab |
| `sections[].visibilityCondition` | String | Không | When rule cho visibility |
| `headerConfig` | Object | Không | Cấu hình header |
| `headerConfig.showCaseId` | Boolean | Không | Hiển thị Case ID |
| `headerConfig.showStatus` | Boolean | Không | Hiển thị status badge |
| `headerConfig.showStagePath` | Boolean | Không | Hiển thị stage chevron stepper |
| `headerConfig.customTitle` | String | Không | Tiêu đề tùy chỉnh |
| `actionButtons` | Array\<ActionButton\> | Không | Nút action (Submit, Cancel...) |
| `actionButtons[].label` | String | Có | Nhãn |
| `actionButtons[].action` | ENUM(`SUBMIT`, `CANCEL`, `SAVE_DRAFT`, `CUSTOM`) | Có | Loại action |
| `actionButtons[].style` | ENUM(`PRIMARY`, `SECONDARY`, `DANGER`, `LINK`) | Có | Style |
| `actionButtons[].confirmMessage` | String | Không | Thông báo xác nhận |
| `actionButtons[].visibilityCondition` | String | Không | Điều kiện hiển thị |
| `utilitiesConfig` | Object | Không | Cấu hình panel utilities (phải) |
| `utilitiesConfig.showPulse` | Boolean | Không | Hiển thị Pulse/Comments |
| `utilitiesConfig.showAttachments` | Boolean | Không | Hiển thị Attachments |
| `utilitiesConfig.showHistory` | Boolean | Không | Hiển thị History |
| `utilitiesConfig.customTabs` | Array\<UtilityTab\> | Không | Tabs tùy chỉnh |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Layout** — Visual layout designer (giao diện chính)
- Tab 2: **Header** — Cấu hình header
- Tab 3: **Actions** — Cấu hình action buttons
- Tab 4: **Utilities** — Cấu hình panel phải
- Tab 5: **Preview** — Preview harness

**Layout Chi Tiết:**

**Tab Layout (giao diện chính):**
- **Layout selector** phía trên: Visual cards cho mỗi layout type (Single Column, Two Column, Three Column Constellation, Tabbed, Wizard)
- **Canvas** hiển thị layout đã chọn với các regions:
  - THREE_COLUMN_CONSTELLATION: Left Summary (25%) | Main (50%) | Right Utilities (25%)
  - Mỗi region là drop zone cho sections
  - Drag sections từ palette vào regions
  - Reorder sections trong region bằng drag-drop
- **Section Palette (Left Panel):**
  - Danh sách sections available (filter theo class)
  - Nút "+ Create New Section"
- **Section Properties (Right Panel):**
  - Khi select section: Section Ref (RuleReference), Region (Dropdown), Tab Name (nếu TAB), Visibility Condition (RuleReference)

**Tab Header:**
- `headerConfig.showCaseId` (Toggle), `headerConfig.showStatus` (Toggle), `headerConfig.showStagePath` (Toggle)
- `headerConfig.customTitle` (Text input)
- Preview header layout

**Tab Actions:**
- Bảng action buttons: Label, Action Type, Style (color preview), Confirm Message, Visibility Condition
- Nút "+ Add Button"
- Preview button bar

**Tab Utilities:**
- `utilitiesConfig.showPulse` (Toggle), `utilitiesConfig.showAttachments` (Toggle), `utilitiesConfig.showHistory` (Toggle)
- Custom tabs: Bảng — Tab Name, Section Ref, Icon

**Tab Preview:**
- Full preview harness với mock data
- Toggle: PERFORM / REVIEW / CONFIRM mode
- Responsive preview: Desktop / Tablet

**Validation Rules:**
- Phải có ít nhất 1 section trong MAIN region
- Section references phải tồn tại
- THREE_COLUMN_CONSTELLATION layout phải có sections trong cả 3 regions
- TABBED layout phải có ít nhất 2 sections với `tabName`
- Action buttons phải có ít nhất 1 PRIMARY button

---

### Yêu Cầu G20: Rule-UI-Theme — Theme/Skin

**Rule Type:** `Rule-UI-Theme`
**Nhóm:** User Interface
**Mục đích:** Định nghĩa bộ design tokens cho giao diện — colors, fonts, spacing, border radius, shadows. Theme áp dụng cho toàn bộ portal hoặc từng application.

> **Tham khảo Pega — Skin (Theme) Instance List & Designer:**

![Dev Studio — Danh sách Skin instances](../../../screenshots/107-skin-instance-list.png)

*Hình: Skin Instance List — Danh sách các Skin (Theme) rules*

![Skin Designer — Detail](../../../screenshots/108-skin-designer-detail.png)

*Hình: Skin Designer — Hiển thị design tokens: colors, fonts, spacing, component overrides*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `baseTheme` | ENUM(`CONSTELLATION_LIGHT`, `CONSTELLATION_DARK`, `CUSTOM`) | Có | Theme cơ sở |
| `colors` | Object | Có | Bảng màu |
| `colors.primary` | String | Có | Màu chính (HEX) |
| `colors.secondary` | String | Có | Màu phụ |
| `colors.accent` | String | Không | Màu nhấn |
| `colors.background` | String | Có | Màu nền |
| `colors.surface` | String | Có | Màu surface (card, panel) |
| `colors.text` | String | Có | Màu chữ chính |
| `colors.textSecondary` | String | Có | Màu chữ phụ |
| `colors.error` | String | Có | Màu lỗi |
| `colors.warning` | String | Có | Màu cảnh báo |
| `colors.success` | String | Có | Màu thành công |
| `colors.info` | String | Có | Màu thông tin |
| `typography` | Object | Có | Cấu hình typography |
| `typography.fontFamily` | String | Có | Font chính |
| `typography.fontFamilyMono` | String | Không | Font monospace |
| `typography.baseFontSize` | String | Có | Kích thước font cơ sở (VD: "14px") |
| `typography.headingScale` | Array\<String\> | Có | Scale cho H1-H6 |
| `spacing` | Object | Có | Spacing tokens |
| `spacing.unit` | Integer | Có | Đơn vị spacing cơ sở (px) |
| `spacing.scale` | Array\<Integer\> | Có | Scale multipliers |
| `borderRadius` | Object | Có | Border radius tokens |
| `borderRadius.small` | String | Có | Nhỏ (VD: "4px") |
| `borderRadius.medium` | String | Có | Trung bình |
| `borderRadius.large` | String | Có | Lớn |
| `borderRadius.full` | String | Có | Tròn ("50%") |
| `shadows` | Object | Không | Box shadow tokens |
| `shadows.small` | String | Không | Shadow nhỏ |
| `shadows.medium` | String | Không | Shadow trung bình |
| `shadows.large` | String | Không | Shadow lớn |
| `logoUrl` | String | Không | URL logo |
| `faviconUrl` | String | Không | URL favicon |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Colors** — Color palette editor
- Tab 2: **Typography** — Font settings
- Tab 3: **Spacing & Borders** — Spacing, border radius, shadows
- Tab 4: **Branding** — Logo, favicon
- Tab 5: **Preview** — Live preview

**Layout Chi Tiết:**

**Tab Colors:**
- `baseTheme` (Dropdown) — khi chọn, auto-fill tất cả color values
- Grid color pickers: mỗi color token là một card với color picker, HEX input, preview swatch
- Contrast ratio checker: tự động kiểm tra text/background contrast (WCAG AA)
- Dark mode toggle: preview dark variant

**Tab Typography:**
- `fontFamily` (Dropdown + custom input), `fontFamilyMono` (Dropdown)
- `baseFontSize` (Slider + input)
- Heading scale preview: H1-H6 hiển thị với kích thước thực

**Tab Spacing & Borders:**
- `spacing.unit` (Number), `spacing.scale` (Visual scale editor)
- Border radius: Visual sliders cho small/medium/large/full
- Shadows: Visual shadow editor với preview

**Tab Branding:**
- Logo upload (drag-drop), Favicon upload
- Preview header với logo

**Tab Preview:**
- Live preview toàn bộ theme trên mock UI (form, buttons, cards, tables, navigation)
- Split view: Light mode | Dark mode

**Validation Rules:**
- Color values phải là HEX hợp lệ (#RRGGBB hoặc #RGB)
- Text/background contrast ratio phải ≥ 4.5:1 (WCAG AA)
- `baseFontSize` phải trong khoảng 12px-20px
- `spacing.unit` phải trong khoảng 2-16

---

### Yêu Cầu G21: Rule-HTML-Property — Control Definition

**Rule Type:** `Rule-HTML-Property`
**Nhóm:** User Interface
**Mục đích:** Định nghĩa custom UI control — mở rộng bộ controls mặc định. Cho phép tạo controls phức tạp (VD: Address Picker, Organization Chart, Custom Chart) bằng React component.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `controlCategory` | ENUM(`INPUT`, `DISPLAY`, `LAYOUT`, `COMPOSITE`, `CHART`, `CUSTOM`) | Có | Nhóm control |
| `componentName` | String | Có | Tên React component (PascalCase) |
| `componentSource` | ENUM(`BUILT_IN`, `CUSTOM_JSX`, `EXTERNAL_LIBRARY`) | Có | Nguồn component |
| `jsxTemplate` | String | Không | JSX template (cho CUSTOM_JSX) |
| `externalPackage` | String | Không | NPM package (cho EXTERNAL_LIBRARY) |
| `props` | Array\<PropDef\> | Không | Danh sách props |
| `props[].name` | String | Có | Tên prop |
| `props[].type` | ENUM(`STRING`, `NUMBER`, `BOOLEAN`, `ARRAY`, `OBJECT`, `FUNCTION`) | Có | Kiểu prop |
| `props[].required` | Boolean | Có | Bắt buộc |
| `props[].defaultValue` | String | Không | Giá trị mặc định |
| `props[].description` | String | Không | Mô tả |
| `events` | Array\<EventDef\> | Không | Danh sách events |
| `events[].name` | String | Có | Tên event (VD: `onChange`, `onBlur`) |
| `events[].payload` | String | Không | Mô tả payload |
| `cssStyles` | String | Không | Custom CSS |
| `previewImage` | String | Không | URL ảnh preview |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Cấu hình control
- Tab 2: **Props** — Danh sách props
- Tab 3: **Events** — Danh sách events
- Tab 4: **Code** — JSX template / CSS
- Tab 5: **Preview** — Preview control

**Layout Chi Tiết:**

**Tab Definition:**
- `controlCategory` (Dropdown), `componentName` (Text — PascalCase validation)
- `componentSource` (Radio: Built-in / Custom JSX / External Library)
- `externalPackage` (Text — chỉ hiện khi External Library)

**Tab Props:**
- Bảng: Name, Type (Dropdown), Required (Toggle), Default Value, Description
- Nút "+ Add Prop"

**Tab Events:**
- Bảng: Event Name, Payload Description
- Nút "+ Add Event"

**Tab Code:**
- Split editor:
  - Bên trái: JSX template (Monaco Editor, JSX syntax highlighting)
  - Bên phải: CSS styles (Monaco Editor, CSS syntax highlighting)
- Toolbar: Format Code, Validate

**Tab Preview:**
- Live preview control với mock props
- Props editor panel: nhập giá trị cho mỗi prop
- Console panel: hiển thị events fired

**Validation Rules:**
- `componentName` phải là PascalCase hợp lệ
- CUSTOM_JSX phải có `jsxTemplate` không rỗng
- EXTERNAL_LIBRARY phải có `externalPackage`
- JSX template phải là JSX hợp lệ

---

### Yêu Cầu G22: Rule-Navigation — Navigation Rule

**Rule Type:** `Rule-Navigation`
**Nhóm:** User Interface
**Mục đích:** Định nghĩa quy tắc điều hướng — xác định màn hình tiếp theo sau khi user thực hiện action. Navigation rule quyết định redirect đến harness nào, case nào, hoặc URL nào.

> **Tham khảo Pega — Navigation Instance List & Designer:**

![Dev Studio — Danh sách Navigation instances](../../../screenshots/103-navigation-instance-list.png)

*Hình: Navigation Instance List — Danh sách các Navigation rules*

![Navigation Designer — Editor tab](../../../screenshots/104-navigation-designer-editor-tab.png)

*Hình: Navigation Designer — Tab Editor hiển thị menu items tree (label, icon, action, children)*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `navigationType` | ENUM(`OPEN_CASE`, `OPEN_HARNESS`, `OPEN_URL`, `OPEN_WORK_OBJECT`, `REFRESH_CURRENT`, `CLOSE_CURRENT`, `OPEN_REPORT`, `CUSTOM`) | Có | Loại điều hướng |
| `targetCaseType` | String | Không | Case type đích (cho OPEN_CASE) |
| `targetHarness` | String | Không | Harness đích (cho OPEN_HARNESS) |
| `targetUrl` | String | Không | URL đích (cho OPEN_URL) |
| `targetReport` | String | Không | Report đích (cho OPEN_REPORT) |
| `openMode` | ENUM(`SAME_TAB`, `NEW_TAB`, `MODAL`, `DRAWER`) | Có | Chế độ mở |
| `parameters` | Map\<String, String\> | Không | Tham số truyền đến target |
| `condition` | String | Không | When rule điều kiện |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Navigation** — Cấu hình (giao diện chính)

**Layout Chi Tiết:**

**Tab Navigation (giao diện chính):**
- Section "Navigation Type": `navigationType` (Dropdown với icon cho mỗi type)
- Section "Target" (dynamic theo type):
  - OPEN_CASE: `targetCaseType` (RuleReference)
  - OPEN_HARNESS: `targetHarness` (RuleReference)
  - OPEN_URL: `targetUrl` (Text input)
  - OPEN_REPORT: `targetReport` (RuleReference)
- Section "Open Mode": `openMode` (Radio với visual preview: Same Tab / New Tab / Modal / Drawer)
- Section "Parameters": Bảng key-value — Parameter Name, Value (PropertyPicker hoặc literal)
- Section "Condition": `condition` (RuleReference — When rule)

**Validation Rules:**
- Target field tương ứng với `navigationType` phải được điền
- OPEN_URL `targetUrl` phải là URL hợp lệ hoặc relative path
- References phải tồn tại

---

### Nhóm 6: Integration

---
