# language: vi
@cross-rule @command-trace
Tính năng: Command Pattern Trace — theo dõi chuỗi cross-rule invocation

  Bối cảnh:
    Cho hệ thống đã seed test data cho cross-rule tests

  Tình huống: Activity gọi DataTransform — trace ghi nhận 2 commands
    Cho đã có Activity "TraceTest" với step Apply-DataTransform "TraceTestDT"
    Và đã có DataTransform "TraceTestDT" cho class "Work-Loan"
    Khi tôi execute Activity "TraceTest" cho class "Work-Loan"
    Thì trace chứa 2 entries: InvokeActivityCommand và InvokeDataTransformCommand

  Tình huống: Flow gọi Activity qua UtilityShape — trace ghi nhận
    Cho đã có Flow với UtilityShape referencing "TraceActivity"
    Khi Flow đến UtilityShape
    Thì trace chứa InvokeActivityCommand entry

  Tình huống: GET trace API trả về execution chain
    Khi tôi gọi GET "/api/v1/tracer"
    Thì response chứa danh sách traces
