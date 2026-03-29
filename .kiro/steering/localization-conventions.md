# Localization & Internationalization Conventions

Các quy tắc bắt buộc áp dụng cho toàn bộ platform về đa ngôn ngữ (i18n) và bản địa hóa (l10n), dựa trên mô hình Localization của Pega Infinity '25. Kiro phải tuân thủ tuyệt đối khi sinh code.

## 1. Core Concepts

Platform hỗ trợ đa ngôn ngữ ở 2 tầng:
- **System UI**: Labels, buttons, messages của platform (shell, navigation, common components).
- **Application Content**: Labels, field names, instructions, notification templates do business user cấu hình cho từng Case Type.

## 2. Locale Definition

```java
record LocaleDefinition(
    String localeCode,          // BCP 47: "en-US", "vi-VN", "ja-JP"
    String displayName,         // "English (US)", "Tiếng Việt"
    String direction,           // "LTR" hoặc "RTL"
    String dateFormat,          // "MM/dd/yyyy", "dd/MM/yyyy"
    String timeFormat,          // "HH:mm", "hh:mm a"
    String numberFormat,        // "#,###.##", "#.###,##"
    String currencyCode,        // "USD", "VND", "JPY"
    boolean active
) {}
```

## 3. Translation Schema

### 3.1. Field-Level Translations

```java
record FieldLocalization(
    UUID id,
    String entityType,          // "CASE_TYPE", "PROPERTY", "VIEW", "STAGE", "STEP"
    String entityId,            // FK → entity tương ứng
    String fieldName,           // "displayLabel", "description", "instructionText"
    String localeCode,          // "vi-VN"
    String translatedValue
) {}
```

### 3.2. System Message Bundle

```java
record MessageBundle(
    String bundleId,            // "system", "case", "workflow", "decision"
    String messageKey,          // "case.status.new", "button.submit", "error.required"
    String localeCode,
    String translatedValue
) {}
```

## 4. Frontend i18n

### 4.1. Quy tắc
- Shell SPA và mỗi module frontend dùng **react-intl** hoặc **i18next**.
- Mỗi module có thư mục `frontend/src/locales/` chứa JSON translation files:
  ```
  frontend/src/locales/
    en-US.json
    vi-VN.json
  ```
- KHÔNG hardcode text trong JSX. Mọi user-facing string phải qua translation key.
- Locale hiện tại lưu trong user preferences và truyền qua React Context.

### 4.2. Dynamic Content
Labels, instructions từ backend (ViewDefinition, PropertyDefinition) được resolve theo locale:
```
GET /api/views/{id}?locale=vi-VN
→ Response trả về translated labels thay vì default
```

## 5. Backend i18n

### 5.1. Quy tắc
- Error messages, validation messages dùng Spring `MessageSource` với resource bundles.
- API responses chứa `Accept-Language` header → resolve locale.
- Notification templates hỗ trợ multi-locale: mỗi template có thể có nhiều bản dịch.

### 5.2. Date/Number Formatting
- Mọi date/time trả về API ở format **ISO 8601** (`2025-03-28T10:30:00Z`).
- Frontend format theo locale của user.
- Number/Currency format theo `LocaleDefinition` settings.

## 6. Data Persistence

| Entity | Storage | Mô tả |
|--------|---------|-------|
| `LocaleDefinition` | Table | Danh sách locales hỗ trợ |
| `FieldLocalization` | Table | Translations cho business content |
| `MessageBundle` | Table | System UI translations |

## 7. Locale Admin UI

- **Locale Manager:** CRUD locales, set default locale.
- **Translation Editor:** Bảng 2 cột (default language | target language), filter theo module/entity type.
- **Import/Export:** Hỗ trợ import/export translations dạng CSV hoặc XLIFF.
- **Coverage Report:** Hiển thị % translated cho mỗi locale.
