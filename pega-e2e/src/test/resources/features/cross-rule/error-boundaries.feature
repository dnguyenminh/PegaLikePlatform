# language: vi
@cross-rule @error-boundaries
Tính năng: Cross-Rule Error Handling — lỗi lan truyền giữa các rule types

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Activity Call chain fails midway — step 2 fails, step 3 skipped
    Cho đã có Activity "Step1OK" thành công
    Và đã có Activity "Step2Fail" sẽ throw exception
    Và đã có Activity "Parent" với steps: Call Step1OK, Call Step2Fail, Call Step3OK
    Khi tôi execute Activity "Parent"
    Thì Activity "Step1OK" đã execute thành công
    Và Activity "Step2Fail" đã fail
    Và Activity "Step3OK" KHÔNG execute (Activity abort vì continueOnError=false)

  Tình huống: Connector circuit breaker OPEN — Activity nhận fallback
    Cho đã có Connector REST "UnstableAPI" đã fail 5 lần liên tiếp (circuit OPEN)
    Và đã có Activity "CallUnstable" với step Connect-REST "UnstableAPI"
    Khi tôi execute Activity "CallUnstable"
    Thì Connector trả về 503 (circuit breaker OPEN)
    Và Activity step status là FAIL

  Tình huống: DataPage source timeout — trả về empty thay vì crash
    Cho đã có Connector REST "SlowAPI" với timeout 1 giây nhưng API mất 10 giây
    Và đã có DataPage "D_SlowData" sourced từ Connector "SlowAPI"
    Khi tôi load DataPage "D_SlowData"
    Thì DataPage trả về empty (không crash)
    Và warning được log

  Tình huống: Flow DecisionShape — When Rule NOT FOUND
    Cho đã có Flow "BrokenFlow" với DecisionShape referencing When Rule "NonExistent"
    Khi tôi start Flow "BrokenFlow" cho case
    Thì FlowInstance status là ERROR
    Và execution_log chứa "Rule not found: NonExistent"

  Tình huống: Nested DataTransform fails — parent DT continues
    Cho đã có DataTransform "ChildDT" sẽ fail (invalid expression)
    Và đã có DataTransform "ParentDT" với actions: SET ".A=1", Apply-DataTransform "ChildDT", SET ".B=2"
    Khi tôi execute DataTransform "ParentDT"
    Thì property ".A" có giá trị "1" (trước nested call)
    Và property ".B" có giá trị "2" (sau nested call — DT actions independent)

  Tình huống: SLA escalation Activity fails — SLA vẫn tracking
    Cho đã có Activity "BrokenNotify" sẽ throw exception
    Và đã có SLA "EscSLA" với escalation onGoal RunActivity "BrokenNotify"
    Khi SLA goal exceeded
    Thì escalation Activity fails
    Nhưng SLA vẫn active (không bị cancel)
    Và urgency vẫn tăng

  Tình huống: Declare Trigger BEFORE fails — case save bị cancel
    Cho đã có Declare Trigger "BeforeValidate" timing BEFORE sẽ throw exception
    Khi tôi save case
    Thì case save bị rollback
    Và case data không thay đổi

  Tình huống: Circular Declare Expression dependency — detect at save time
    Cho đã có Declare Expression "ExprA" target ".A" dependsOn ".B"
    Và đã có Declare Expression "ExprB" target ".B" dependsOn ".A"
    Khi tôi save cả 2 expressions
    Thì hệ thống detect circular dependency
    Và reject với error message

  Tình huống: Concurrent case update + SLA timing
    Cho đã có case với SLA active và 2 operators cùng mở
    Khi operator A complete assignment (SLA stops)
    Và operator B cố complete cùng assignment
    Thì operator B nhận conflict error
    Và SLA đã stopped (không double-count)

  Tình huống: Child case resolved — parent auto-advance + SLA resume
    Cho đã có parent case với child case và SLA paused
    Khi child case resolved
    Thì parent case auto-advance đến step tiếp theo
    Và parent SLA resume tracking
