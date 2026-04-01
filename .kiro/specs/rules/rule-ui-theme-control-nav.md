# Rule-UI-Theme, Control & Navigation

## Requirements

### Yêu Cầu A12: Nhóm 11 — UX & Localization (3 Rule Types)

**User Story:** Là một UX Designer, tôi muốn quản lý giá trị hiển thị, văn bản đa ngôn ngữ, và menu hệ thống bằng metadata, để hỗ trợ bản địa hóa và tùy chỉnh giao diện.

> **Tham khảo Pega — Records Panel User Interface Category:**
![Dev Studio Records — Nhóm User Interface (tiếp) hiển thị thêm các Rule Types UI](../../../screenshots/113-records-ui-expanded-scrolled.png)

> **Tham khảo Pega — Navigation Instance List & Designer:**
![Navigation Designer — Tab Editor hiển thị menu items tree (label, icon, action, children)](../../../screenshots/104-navigation-designer-editor-tab.png)

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-FieldValue` — Giá trị hiển thị đa ngôn ngữ với appliesTo, fieldName, fieldValue, localizedValue, và language code (vi_VN, en_US...).
2. THE BPM_Platform SHALL hỗ trợ `Rule-HTML-Paragraph` — Văn bản Rich-text tái sử dụng với name, content (HTML), và category (Legal, Marketing, System).
3. THE BPM_Platform SHALL hỗ trợ `Rule-Navigation` — Menu hệ thống với name và items tree (label, icon, action: OPEN_URL/CREATE_CASE/RUN_ACTIVITY, children).

---

### Yêu Cầu A18: Nhóm 17 — Advanced UI & Theming (2 Rule Types)

**User Story:** Là một UX Designer, tôi muốn định nghĩa theme và control formatting bằng metadata, để tùy chỉnh giao diện theo thương hiệu doanh nghiệp.

> **Tham khảo Pega — Skin (Theme) Instance List & Designer:**
![Skin Designer — Hiển thị design tokens: colors, fonts, spacing, component overrides](../../../screenshots/108-skin-designer-detail.png)

> **Tham khảo Pega — View Instance List & Designer:**
![View Designer — Hiển thị view configuration và layout](../../../screenshots/110-view-designer-detail.png)

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-UI-Theme` — Design System/Skin với baseTheme, tokens (color.primary, color.secondary, font.family.base...), và componentOverrides (Button, Input, Card...).
2. THE BPM_Platform SHALL hỗ trợ `Rule-HTML-Property` — Control Definition với name, formatting (symbol, position, thousandsSeparator, decimalSeparator), và behavior (NumberInput, TextInput, DatePicker...).

---

### Yêu Cầu G20: Rule-UI-Theme — Theme/Skin

**Rule Type:** `Rule-UI-Theme`
**Nhóm:** User Interface
**Mục đích:** Định nghĩa bộ design tokens cho giao diện — colors, fonts, spacing, border radius, shadows. Theme áp dụng cho toàn bộ portal hoặc từng application.

> **Tham khảo Pega — Skin (Theme) Instance List & Designer:**
![Skin Designer — Hiển thị design tokens: colors, fonts, spacing, component overrides](../../../screenshots/108-skin-designer-detail.png)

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
![Navigation Designer — Tab Editor hiển thị menu items tree (label, icon, action, children)](../../../screenshots/104-navigation-designer-editor-tab.png)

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

## Design

# Rule-UI-Theme-Control-Navigation — UI Theme, Control, Navigation

> Extracted from design.md §25 (G20-G22). Module: `pega-ui`

## Rule Types
- `Rule-UI-Theme` (G20) — Design tokens
- `Rule-UI-Control` (G21) — Custom control definitions
- `Rule-UI-Navigation` (G22) — Navigation rules

## Theme (G20)

```java
public record ThemeContent(
    String baseTheme, ColorTokens colors, TypographyTokens typography,
    SpacingTokens spacing, BorderRadiusTokens borderRadius,
    ShadowTokens shadows, String logoUrl, String faviconUrl
) {}
// baseTheme: CONSTELLATION_LIGHT, CONSTELLATION_DARK, CUSTOM

public record ColorTokens(String primary, String secondary, String accent,
    String background, String surface, String text, String textSecondary,
    String error, String warning, String success, String info) {}
```

## Control Definition (G21)

```java
public record ControlDefinitionContent(
    String controlCategory, String componentName, String componentSource,
    String jsxTemplate, String externalPackage,
    List<PropDef> props, List<EventDef> events, String cssStyles
) {}
// controlCategory: INPUT, DISPLAY, LAYOUT, COMPOSITE, CHART, CUSTOM
```

## Navigation (G22)

```java
public record NavigationContent(
    String navigationType, String targetCaseType, String targetHarness,
    String targetUrl, String targetReport, String openMode,
    Map<String,String> parameters, String condition
) {}
// navigationType: OPEN_CASE, OPEN_HARNESS, OPEN_URL, OPEN_WORK_OBJECT,
//   REFRESH_CURRENT, CLOSE_CURRENT, OPEN_REPORT, CUSTOM
// openMode: SAME_TAB, NEW_TAB, MODAL, DRAWER
```

## Constellation DX API

```java
@RestController @RequestMapping("/api/dx")
public class ConstellationDXController {
    @GetMapping("/view/{name}")
    public DXViewResponse getView(@PathVariable String name, @RequestParam(required = false) String caseId);

    @PostMapping("/case/{id}/view")
    public DXViewResponse submitAndAdvance(@PathVariable String id, @RequestBody DXSubmitRequest request);
}

public record DXViewResponse(DXMetadata metadata, Map<String, Object> data, List<DXAction> actions) {}
```

## Related Properties
- Property 19: Portal URL Namespace Enforcement
- Property 20: UI Manifest Portal Filtering
- Property 30: DX API Metadata-Data Consistency


---

## Cross-Rule Interactions

### Theme
- Applied globally to Shell SPA and all module UIs
- Color tokens, typography, spacing, border-radius

### Control
- Custom UI controls registered in control registry
- Referenced by Section field controlType

### Navigation
#### Outbound
| Target | Mechanism |
|--------|-----------|
| **When Rule** | Navigation condition — show/hide nav link |
| **CaseType** | Navigation target — open case/harness |

#### Inbound
| Caller | When |
|--------|------|
| **Shell SPA** | Sidebar navigation routing |
| **Harness** | Action button navigation |

### E2E Coverage
- `features/shell/navigation.feature`

### E2E Test Coverage
- Per-spec tests: `features/cross-rule-per-spec/rule-ui-theme-control-nav-cross-rule.feature`
