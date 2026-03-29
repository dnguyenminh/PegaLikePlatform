---
name: ui-constellation
description: Expert skill for building a Constellation-like UI framework with dynamic forms, portals, sections, and design system mirroring Pega Infinity 25 Constellation.
version: "1.0"
tags: [ui, constellation, forms, portal, design-system, pega-clone]
---

# UI Constellation Framework Skill

This skill enables the AI agent to build a **Constellation-like UI Framework** replicating **Pega Infinity '25 Constellation** architecture including dynamic form rendering, portal management, design tokens, and omni-channel support.

## 1. Core Concepts (Pega Mapping)

| Pega Concept | Our Implementation | Description |
|---|---|---|
| Constellation | Design System | Token-based theming and component library |
| Portal | `PortalDefinition` | Top-level application shell |
| Harness | `HarnessDefinition` | Full page layout for case work |
| Section | `SectionDefinition` | Reusable form fragment |
| View | `ViewDefinition` | Constellation replacement for section |
| Field Group | `FieldGroup` | Group of related fields |
| Layout | `LayoutDefinition` | Grid/Column/Tab arrangement |
| Dynamic Container | `DynamicContainer` | Runtime-resolved container |
| Repeating Dynamic Layout | `RepeatLayout` | For Page Lists |
| Action Set | `ActionSet` | Button/link action bindings |
| Skin | `ThemeDefinition` | CSS theme/token definitions |

## 2. Section/View Definition Schema

```java
public record SectionDefinition(
    String id,
    String name,
    String className,              // Class this section belongs to
    String rulesetName,
    String rulesetVersion,
    String templateType,           // "DEFAULT" | "LIST" | "DETAILS" | "CONFIRM"
    LayoutNode rootLayout,
    List<ActionDefinition> actions,
    String visibility,             // When rule for conditional display
    Map<String, Object> configOverrides
) {}

public sealed interface LayoutNode permits
    GridLayout, ColumnLayout, TabLayout, InlineLayout,
    RepeatLayout, DynamicContainerLayout {
    
    String id();
    String visibility();           // When condition
}

public record GridLayout(
    String id,
    String visibility,
    int columns,                   // 1, 2, 3, 4
    String columnWidths,           // "50-50", "33-67", "25-25-25-25"
    List<LayoutCell> cells
) implements LayoutNode {}

public record LayoutCell(
    int columnIndex,
    int rowIndex,
    int colSpan,
    List<FieldOrSection> contents
) {}

public sealed interface FieldOrSection permits
    FieldReference, EmbeddedSection, DynamicField {
    
    record FieldReference(
        String propertyRef,        // ".CustomerName"
        String displayMode,        // "EDIT" | "READ" | "AUTO"
        String controlType,        // "TEXT" | "DROPDOWN" | "DATE_PICKER" | "AUTOCOMPLETE"
        String label,
        boolean required,
        boolean readOnly,
        String helpText,
        String validationMessage,
        Map<String, Object> controlConfig
    ) implements FieldOrSection {}
    
    record EmbeddedSection(
        String sectionName,
        String contextPage,        // Page to use as data context
        String visibility
    ) implements FieldOrSection {}
    
    record DynamicField(
        String resolveExpression,  // Runtime expression to determine field
        Map<String, Object> defaultConfig
    ) implements FieldOrSection {}
}

public record TabLayout(
    String id,
    String visibility,
    List<TabDefinition> tabs
) implements LayoutNode {}

public record TabDefinition(
    String label,
    String icon,
    LayoutNode content,
    String visibility
) {}

public record RepeatLayout(
    String id,
    String visibility,
    String pageListRef,            // e.g., ".Addresses"
    String referenceClass,         // Class of each item
    LayoutNode itemTemplate,       // Layout for each row
    boolean allowAdd,
    boolean allowDelete,
    boolean allowReorder,
    String addLabel,
    int maxItems
) implements LayoutNode {}
```

## 3. Portal Definition Schema

```java
public record PortalDefinition(
    String id,
    String name,
    String type,                   // "WORKER" | "MANAGER" | "ADMIN" | "DEVELOPER"
    String accessGroup,            // Required access group
    PortalLayout layout,
    List<WidgetDefinition> widgets,
    ThemeReference theme,
    NavigationConfig navigation
) {}

public record PortalLayout(
    String headerSection,
    String sidebarSection,
    String mainContentArea,
    String footerSection,
    boolean sidebarCollapsible,
    int sidebarWidth
) {}

public record WidgetDefinition(
    String id,
    String type,                   // "WORKLIST" | "CHART" | "KPI" | "CALENDAR" | "CUSTOM"
    String title,
    String dataSource,             // Data page or API endpoint
    Map<String, Object> config,
    String visibility,
    GridPosition position          // Row, column, width, height
) {}

public record NavigationConfig(
    List<NavItem> items,
    String logoUrl,
    String appName
) {}

public record NavItem(
    String label,
    String icon,
    String route,                  // Client-side route
    String visibility,             // When rule
    List<NavItem> children         // Sub-menu items
) {}
```

## 4. Harness Definition Schema

```java
public record HarnessDefinition(
    String id,
    String name,
    String className,
    String harnessType,            // "PERFORM" | "REVIEW" | "CONFIRM" | "NEW"
    String rulesetName,
    String rulesetVersion,
    // Layout regions
    RegionLayout mainRegion,
    RegionLayout sideRegion,       // Optional right panel
    RegionLayout headerRegion,
    RegionLayout footerRegion,
    // Tabs configuration
    List<HarnessTab> tabs,
    // Actions
    List<ActionDefinition> topActions,
    List<ActionDefinition> bottomActions
) {}

public record HarnessTab(
    String label,
    String sectionName,
    String icon,
    String visibility,
    int order
) {}

public record RegionLayout(
    List<String> sectionNames,     // Sections to display in this region
    String style                   // CSS class/style
) {}
```

## 5. Action System

```java
public record ActionDefinition(
    String id,
    String label,
    String actionType,             // "SUBMIT" | "CANCEL" | "LOCAL_ACTION" | "CUSTOM"
    String icon,
    String style,                  // "PRIMARY" | "SECONDARY" | "DANGER" | "LINK"
    ActionBehavior behavior,
    String visibility,             // When rule
    String enableCondition         // When rule
) {}

public sealed interface ActionBehavior permits
    FlowActionBehavior, LocalActionBehavior, ScriptBehavior, NavigateBehavior {
    
    record FlowActionBehavior(
        String flowActionName,
        String postProcessing       // "REFRESH" | "NAVIGATE" | "CLOSE"
    ) implements ActionBehavior {}
    
    record LocalActionBehavior(
        String localActionName,
        String targetSection,       // Section to refresh
        boolean isModal
    ) implements ActionBehavior {}
    
    record ScriptBehavior(
        String scriptContent        // Client-side script
    ) implements ActionBehavior {}
    
    record NavigateBehavior(
        String targetUrl,
        boolean newTab
    ) implements ActionBehavior {}
}
```

## 6. Design Token System (Constellation Theme)

```java
public record ThemeDefinition(
    String id,
    String name,
    // Color tokens
    Map<String, String> colorTokens,    // e.g., "primary-500": "#0067F4"
    // Typography tokens
    Map<String, TypographyToken> typography,
    // Spacing tokens
    Map<String, String> spacing,         // e.g., "sm": "8px"
    // Border tokens
    Map<String, String> borders,
    // Shadow tokens
    Map<String, String> shadows,
    // Component-specific overrides
    Map<String, Map<String, String>> componentOverrides
) {}

public record TypographyToken(
    String fontFamily,
    String fontSize,
    String fontWeight,
    String lineHeight,
    String letterSpacing
) {}
```

## 7. Frontend Component Library

### Required React Components:
```
src/components/constellation/
├── core/
│   ├── DynamicForm.tsx          // JSON → Form renderer
│   ├── FieldRenderer.tsx        // Property → Input control
│   ├── SectionRenderer.tsx      // Section definition → Layout
│   ├── HarnessRenderer.tsx      // Full page case view
│   └── PortalShell.tsx          // Portal chrome/navigation
├── fields/
│   ├── TextField.tsx
│   ├── DropdownField.tsx
│   ├── DatePickerField.tsx
│   ├── AutocompleteField.tsx
│   ├── CheckboxField.tsx
│   ├── RadioGroupField.tsx
│   ├── CurrencyField.tsx
│   ├── FileUploadField.tsx
│   └── RichTextField.tsx
├── layouts/
│   ├── GridLayout.tsx
│   ├── ColumnLayout.tsx
│   ├── TabLayout.tsx
│   ├── RepeatLayout.tsx
│   └── DynamicContainer.tsx
├── widgets/
│   ├── WorklistWidget.tsx
│   ├── ChartWidget.tsx
│   ├── KPIWidget.tsx
│   └── CalendarWidget.tsx
└── themes/
    ├── ThemeProvider.tsx
    ├── tokens.ts
    └── defaultTheme.ts
```

## 8. REST API Contract

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/ui/sections/{name}` | Get section definition |
| POST | `/api/v1/ui/sections` | Create/update section |
| GET | `/api/v1/ui/portals/{name}` | Get portal definition |
| POST | `/api/v1/ui/portals` | Create/update portal |
| GET | `/api/v1/ui/harnesses/{name}` | Get harness definition |
| POST | `/api/v1/ui/harnesses` | Create/update harness |
| GET | `/api/v1/ui/themes/{name}` | Get theme definition |
| POST | `/api/v1/ui/themes` | Create/update theme |
| GET | `/api/v1/ui/render/{caseid}` | Get rendered form for case |

## 9. Event Hooks

- `ui.section.rendered` → Track form analytics
- `ui.field.changed` → Trigger validations and declare expressions
- `ui.action.clicked` → Execute action behavior
- `ui.form.submitted` → Validate and process flow action
- `ui.portal.loaded` → Initialize widgets and data pages
- `ui.theme.applied` → Apply design tokens to DOM