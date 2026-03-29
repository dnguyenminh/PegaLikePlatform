# Project Conventions

Các quy tắc bắt buộc áp dụng cho toàn bộ codebase. AI agent phải tuân thủ tuyệt đối.

## Java Package Naming

Tất cả Java packages theo pattern: `vn.com.fecredit.bpm.<module>`

| Module | Package gốc |
|--------|-------------|
| pega-core | `vn.com.fecredit.bpm.core` |
| pega-case | `vn.com.fecredit.bpm.case_` |
| pega-workflow | `vn.com.fecredit.bpm.workflow` |
| pega-decision | `vn.com.fecredit.bpm.decision` |
| pega-data | `vn.com.fecredit.bpm.data` |
| pega-integration | `vn.com.fecredit.bpm.integration` |
| pega-sla | `vn.com.fecredit.bpm.sla` |
| pega-security | `vn.com.fecredit.bpm.security` |
| pega-reporting | `vn.com.fecredit.bpm.reporting` |
| pega-ui | `vn.com.fecredit.bpm.ui` |
| pega-notification | `vn.com.fecredit.bpm.notification` |
| pega-agentic | `vn.com.fecredit.bpm.agentic` |
| pega-app | `vn.com.fecredit.bpm.app` |
| pega-devops | `vn.com.fecredit.bpm.devops` |

**KHÔNG dùng** `com.antigravity`, `com.example`, hay bất kỳ prefix nào khác.

## Testing

- **KHÔNG dùng `@MockBean`** — deprecated từ Spring Boot 3.4.
- **Dùng `@MockitoBean`** thay thế trong tất cả Spring test classes.

```java
// SAI
@MockBean
private CaseService caseService;

// ĐÚNG
@MockitoBean
private CaseService caseService;
```

## Java Version

- Java 21, Spring Boot 3.5+
- Bật `--enable-preview` cho tất cả compile và test tasks (đã cấu hình trong root `build.gradle`)
- Ưu tiên dùng: Records, Sealed Classes, Pattern Matching, Virtual Threads

## Gradle

- **KHÔNG dùng shell scripts** (`.sh`, `.ps1`, `.bat`) cho build tasks — phải dùng Gradle thuần (cross-platform)
- Dùng `project.exec` với npm detect cross-platform — **KHÔNG dùng** `NpmTask` class reference trực tiếp (gây lỗi classloader trong script files)
- Pattern chuẩn cho npm tasks trong Gradle script:

```groovy
def isWindows = System.getProperty('os.name').toLowerCase().contains('windows')
def npmCmd = isWindows ? ['cmd', '/c', 'npm'] : ['npm']

tasks.register('buildFrontend') {
    doLast {
        exec {
            workingDir file('frontend')
            commandLine npmCmd + ['run', 'build']
        }
    }
}
```

## Case Type Conventions
Xem chi tiết tại [case-type-conventions.md](case-type-conventions.md) đối với mọi thiết kế liên quan tới Case Type (Vòng đời, Trạng thái, Lưu trữ dữ liệu JSONB).

## Rule Resolution & Versioning (Cross-cutting)

Tất cả rule definitions (Flow, Decision, View, SLA, Connector, Notification Template, Data Transform, Agent) đều tuân theo cơ chế versioning và resolution thống nhất.

### Ruleset

```java
record Ruleset(
    UUID id,
    String rulesetName,         // VD: "MyApp", "MyApp-Int"
    int majorVersion,
    int minorVersion,
    int patchVersion,           // → "01-02-03"
    RulesetStatus status        // OPEN, LOCKED, ACTIVE
) {}

enum RulesetStatus { OPEN, LOCKED, ACTIVE }
```

### Resolution Algorithm

Khi cần resolve một rule theo tên:
```
1. Tìm tất cả versions của rule trong các rulesets thuộc application
2. Lọc: chỉ giữ rules có status = ACTIVE
3. Lọc: circumstance matching (nếu có) — rule có circumstance match context ưu tiên hơn rule chung
4. Sắp xếp: ruleset version giảm dần (cao nhất trước)
5. Trả về rule đầu tiên (highest priority match)
```

### Circumstance Template

```java
record CircumstanceTemplate(
    String propertyPath,        // VD: ".Customer.Region"
    String matchValue           // VD: "VN"
) {}
```

Mọi rule definition đều có field optional:
- `String rulesetName` — thuộc ruleset nào
- `int rulesetVersion` — version trong ruleset
- `List<CircumstanceTemplate> circumstances` — nullable, dùng cho context-specific rules
