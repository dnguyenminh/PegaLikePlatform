# Private Edit Feature — Technical Design

> Pega '25 parity. Sources: KB #2148 (checking-out-rule), KB #2145 (checking-in-rule), KB #2146 (bulk-checkin), KB #2147 (checkout-to-branch), KB performing-private-edit.

## Pega Behavior Summary

Pega has 3 checkout modes:

| Mode | When | Target | Locks Original? | Others See Changes? |
|------|------|--------|-----------------|---------------------|
| Standard Checkout | Rule in **unlocked** ruleset | Personal Ruleset | YES — locked for others | No (only checkout operator) |
| Private Edit | Rule in **locked** ruleset | Personal Ruleset | NO — others unaffected | No (only editing operator) |
| Branch Checkout | Any ruleset with branches | Branch Ruleset | NO | Yes (all branch developers) |

Key behaviors from Pega docs:
- Private Edit copies rule to operator's **Personal Ruleset** (`{operatorId}:PERSONAL`)
- Original rule stays untouched — other operators resolve the original version
- On check-in, operator chooses destination: unlocked Ruleset OR Branch
- Caution: private edit check-in may overwrite other developers' changes
- Discard removes copy from Personal Ruleset; original unaffected
- Bulk check-in supports standard checkout only, NOT private edits

## Existing Infrastructure

Already in `Rule` entity:
- `checkout_by` (String) — operator who checked out
- `checkout_at` (Instant) — when checked out
- `RuleStatus.CHECKED_OUT` — status enum value

Already in `RuleResolutionService`:
- Ruleset priority: Application → Framework → System
- Circumstance evaluation
- Cache with invalidation

## Design

### 1. EditMode Enum

```java
// vn.com.fecredit.bpm.core.domain
public enum EditMode {
    STANDARD,    // Standard checkout — locks rule for others
    PRIVATE,     // Private edit — no lock, personal copy only
    BRANCH       // Branch checkout — copy to branch ruleset
}
```

### 2. Rule Entity Changes

Add `edit_mode` column:

```sql
ALTER TABLE rules ADD COLUMN edit_mode VARCHAR(20);
-- NULL = not checked out
-- 'STANDARD' / 'PRIVATE' / 'BRANCH'
```

```java
// In Rule entity — add field:
@Column(name = "edit_mode")
@Enumerated(EnumType.STRING)
private EditMode editMode;
```

### 3. Personal Ruleset

Each operator auto-gets a Personal Ruleset named `{operatorId}:PERSONAL`.

When a rule is checked out (standard or private), the system:
1. Copies the rule to Personal Ruleset with same (ruleType, name, appliesTo, version)
2. Sets `checkout_by`, `checkout_at`, `edit_mode` on the **copy**
3. For STANDARD: also sets `status = CHECKED_OUT` on the **original** (locks it)
4. For PRIVATE: original stays unchanged (no lock)

### 4. Rule Resolution Priority Change

```
Current: Application Ruleset → Framework → System → @baseclass

New (per-operator):
  Step 0: Personal Ruleset of current operator (highest priority)
  Step 1: Branch Rulesets (if operator has active branch)
  Step 2-5: Existing resolution (exact → pattern → directed → empty)
```

Only the editing operator sees their Personal Ruleset rules. Other operators skip Step 0 for that operator's Personal Ruleset.

Implementation: In `RuleResolutionService.resolve()`, prepend personal ruleset check when `ResolutionContext.operatorId` is set.

### 5. REST API

```
POST /api/v1/rules/{id}/checkout
  Body: { "mode": "STANDARD" }
  Precondition: Rule's ruleset must be OPEN (unlocked)
  Effect: Copy to personal ruleset, lock original

POST /api/v1/rules/{id}/checkout
  Body: { "mode": "PRIVATE" }
  Precondition: None (works on locked rulesets too)
  Effect: Copy to personal ruleset, do NOT lock original

POST /api/v1/rules/{id}/checkout
  Body: { "mode": "BRANCH", "branchName": "FEAT-123" }
  Precondition: Branch exists in application
  Effect: Copy to branch ruleset, checkout within branch

POST /api/v1/rules/{id}/checkin
  Body: { "destination": "RULESET", "rulesetName": "MyApp", "rulesetVersion": "01.02", "comments": "..." }
  OR:   { "destination": "BRANCH", "branchName": "FEAT-123", "comments": "..." }
  Effect: Move rule from personal ruleset to destination, clear checkout fields
  Warning: For private edits, warn if rule was modified by others since checkout

POST /api/v1/rules/{id}/discard
  Effect: Delete copy from personal ruleset, clear checkout fields on original (if standard)

GET /api/v1/rules/my-checkouts
  Returns: All rules checked out by current operator (standard + private + branch)

POST /api/v1/rules/bulk-checkin
  Body: { "ruleIds": [...], "destination": "RULESET", "rulesetName": "...", "comments": "..." }
  Precondition: Only standard checkouts (not private edits)
```

### 6. Service Layer

```java
// vn.com.fecredit.bpm.core.service
public interface RuleCheckoutService {
    Rule checkout(UUID ruleId, EditMode mode, @Nullable String branchName);
    Rule checkin(UUID ruleId, CheckinRequest request);
    void discard(UUID ruleId);
    List<Rule> getMyCheckouts(String operatorId);
    int bulkCheckin(List<UUID> ruleIds, CheckinRequest request);
}

public record CheckinRequest(
    CheckinDestination destination,  // RULESET or BRANCH
    @Nullable String rulesetName,
    @Nullable String rulesetVersion,
    @Nullable String branchName,
    String comments
) {}

public enum CheckinDestination { RULESET, BRANCH }
```

### 7. Checkout Flow

```
checkout(ruleId, STANDARD):
  1. Load rule → verify ruleset is OPEN
  2. Verify rule not already checked out by another operator
  3. Create copy in personal ruleset (same key, different ruleset)
  4. Set original: status=CHECKED_OUT, checkout_by=operator, checkout_at=now, edit_mode=STANDARD
  5. Invalidate rule resolution cache
  6. Publish event: rule.checked_out

checkout(ruleId, PRIVATE):
  1. Load rule → no ruleset status check needed
  2. Create copy in personal ruleset
  3. Set COPY: checkout_by=operator, checkout_at=now, edit_mode=PRIVATE
  4. Original stays UNCHANGED (no lock, no status change)
  5. Invalidate cache for this operator only
  6. Publish event: rule.private_edited

checkin(ruleId, request):
  1. Load checked-out copy from personal ruleset
  2. Validate destination ruleset is OPEN (or branch exists)
  3. If private edit: check if original was modified since checkout_at → warn
  4. Move/copy rule to destination ruleset
  5. Delete copy from personal ruleset
  6. If standard: clear checkout fields on original, set status back
  7. Invalidate cache
  8. Publish event: rule.checked_in

discard(ruleId):
  1. Load checked-out copy from personal ruleset
  2. Delete copy from personal ruleset
  3. If standard: clear checkout fields on original, restore status
  4. Invalidate cache
  5. Publish event: rule.checkout_discarded
```

### 8. Conflict Detection (Private Edit Check-in)

Since private edit doesn't lock the original, another developer could modify the same rule. On check-in:

```java
if (editMode == PRIVATE) {
    Rule original = findOriginal(rule);
    if (original.getUpdatedAt().isAfter(copy.getCheckoutAt())) {
        // Rule was modified after private edit started
        throw new BpmConflictException("BPM-4091",
            "Rule was modified by " + original.getUpdatedBy() +
            " at " + original.getUpdatedAt() +
            ". Review changes before checking in.");
    }
}
```

### 9. Events

| Event | Payload |
|-------|---------|
| `rule.checked_out` | ruleId, operatorId, editMode=STANDARD |
| `rule.private_edited` | ruleId, operatorId, editMode=PRIVATE |
| `rule.branch_checked_out` | ruleId, operatorId, branchName |
| `rule.checked_in` | ruleId, operatorId, destination, comments |
| `rule.checkout_discarded` | ruleId, operatorId |

### 10. UI Behavior

**Rule form toolbar (Dev Studio):**

| Ruleset Status | Already Checked Out? | Button Shown |
|---------------|---------------------|--------------|
| OPEN | No | "Check out" (standard) |
| OPEN | By me | "Check in" + "Discard" |
| OPEN | By other | Read-only banner: "Checked out by {name}" |
| LOCKED | No | "Private edit" (dropdown: "Check out to Branch") |
| LOCKED | By me (private) | "Check in" + "Discard" |
| LOCKED | N/A | "Private edit" always available |

**Check-in dialog (after private edit):**
```
┌─────────────────────────────────────────┐
│ Check In                                │
│                                         │
│ Destination:                            │
│   ○ Ruleset: [MyApp ▼] [01.02 ▼]      │
│   ○ Branch:  [FEAT-123 ▼]             │
│                                         │
│ ⚠ Warning: Checking in a private edit  │
│   may overwrite changes from other      │
│   developers.                           │
│                                         │
│ Comments: [________________________]    │
│                                         │
│           [Cancel]  [Check in]          │
└─────────────────────────────────────────┘
```

### 11. Module & Package

| Component | Module | Package |
|-----------|--------|---------|
| `EditMode` enum | `pega-core` | `vn.com.fecredit.bpm.core.domain` |
| `RuleCheckoutService` | `pega-core` | `vn.com.fecredit.bpm.core.service` |
| `RuleCheckoutController` | `pega-core` | `vn.com.fecredit.bpm.core.api` |
| Rule Resolution change | `pega-core` | `vn.com.fecredit.bpm.core.service.RuleResolutionServiceImpl` |

### 12. Migration

```sql
-- V049__add_edit_mode_to_rules.sql
ALTER TABLE rules ADD COLUMN edit_mode VARCHAR(20);
CREATE INDEX idx_rules_checkout ON rules (checkout_by) WHERE checkout_by IS NOT NULL;
```

### 13. Acceptance Criteria

- [ ] AC-1: Developer can perform private edit on rule in locked ruleset
- [ ] AC-2: Private edit does NOT lock the original rule for other developers
- [ ] AC-3: Only the editing operator sees the private edit copy during rule resolution
- [ ] AC-4: Check-in allows choosing destination: unlocked Ruleset or Branch
- [ ] AC-5: Check-in warns if original was modified since private edit started
- [ ] AC-6: Discard removes personal copy without affecting original
- [ ] AC-7: Standard checkout still locks rule for other developers
- [ ] AC-8: Bulk check-in works for standard checkouts only
- [ ] AC-9: My Checkouts page shows all checkouts (standard + private + branch)
