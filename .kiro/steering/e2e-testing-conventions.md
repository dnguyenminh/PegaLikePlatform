# E2E Testing Conventions — MANDATORY

## Rule #1: NO API CALLS IN E2E TESTS

E2E tests (pega-e2e module) test USER BEHAVIOR through the BROWSER.

**NEVER** write E2E steps that:
- Call REST APIs directly (RestAssured, api().post(), etc.)
- Assert HTTP status codes (200, 201, 400, etc.)
- Send JSON payloads to endpoints

**ALWAYS** write E2E steps that:
- Open a browser page (navigate to URL)
- Click buttons, fill forms, select dropdowns
- Verify visible text, elements, error messages on screen
- Use `data-testid` attributes to locate elements

## Rule #2: API Tests Belong in Unit/Integration Tests

| Test Type | Where | How |
|-----------|-------|-----|
| API CRUD | `pega-*/src/test/` (unit tests per module) | @WebMvcTest, MockMvc, @MockitoBean |
| API Integration | `pega-app/src/test/` (in-process) | @SpringBootTest + Serenity Screenplay REST |
| **E2E / UAT** | **`pega-e2e/`** | **Browser (Selenium/Playwright) ONLY** |

## Rule #3: E2E Feature File Template

```gherkin
# language: vi
@ui @designer @{rule-type}
Tính năng: {Title} trong Dev Studio
  Là một System Architect, tôi muốn {goal}

  Bối cảnh:
    Cho tôi đã đăng nhập Dev Studio

  Tình huống: Tạo {Rule} mới
    Khi tôi điều hướng đến "/studio/{designer-path}"
    Và tôi nhập "value" vào [data-testid="field-name"]
    Và tôi nhấn nút [data-testid="save-button"]
    Thì tôi thấy thông báo "Lưu thành công"
```

**WRONG** (API call — NEVER do this in pega-e2e):
```gherkin
  Khi tôi gửi POST request tới "/api/v1/rules" với payload:
  Thì response status là 201
```

## Rule #4: Step Definitions Use WebDriver

```java
// ✅ CORRECT — browser interaction
@Khi("tôi nhấn nút [data-testid={string}]")
public void clickButton(String testId) {
    driver().findElement(By.cssSelector("[data-testid='" + testId + "']")).click();
}

// ❌ WRONG — API call (belongs in unit test, NOT here)
@Khi("tôi gửi POST request tới {string}")
public void postApi(String path, String body) {
    ApiHelper.api().body(body).post(path);
}
```

## Rule #5: Test Data Setup

Test data setup CAN use API calls, but ONLY in `@Before` hooks or `Cho` (Given) steps — never in `Khi` (When) or `Thì` (Then).

```java
@Cho("đã có rule {string} trong hệ thống")
public void seedRule(String name) {
    // OK to use API here for setup only
    ApiHelper.api().body(...).post("/api/v1/rules");
}
```

## Rule #6: Where Each Test Type Lives

```
pega-core/src/test/          → Unit tests for Rule CRUD, Resolution
pega-case/src/test/          → Unit tests for Case lifecycle
pega-workflow/src/test/      → Unit tests for Flow execution
pega-decision/src/test/      → Unit tests for Decision evaluation
pega-app/src/test/           → Integration tests (in-process, API + Serenity)
pega-e2e/src/test/           → UAT ONLY (browser, user journeys)
```

## Violations

If you see any of these in `pega-e2e/`, it is WRONG and must be fixed:
- `api().post()` in a `@Khi` or `@Thì` step
- `resp().statusCode()` assertions
- `RestAssured` usage in When/Then steps
- Feature files with "POST request", "GET request", "response status"
- Feature files without `@ui` tag
