# language: vi
@api @core
Tính năng: Class Hierarchy
  Là một developer BPM Platform
  Tôi muốn quản lý class hierarchy
  Để tổ chức business logic theo OOP

  Tình huống: Tạo class mới thành công
    Khi tôi tạo class "Work-E2E-Test" với type CONCRETE inherits từ "@baseclass"
    Thì response status là 201

  Tình huống: Tạo class con inherits từ class cha
    Cho có class "Work-E2E-Parent" trong hệ thống
    Khi tôi tạo class "Work-E2E-Child" inherits từ "Work-E2E-Parent"
    Thì response status là 201
    Và class "Work-E2E-Child" có inheritsFrom là "Work-E2E-Parent"

  # Property 9: Class Hierarchy Reachability
  Tình huống: Mọi class đều reachable đến @baseclass
    Cho có class hierarchy: "Work-E2E-A" → "Work-E2E-B" → "@baseclass"
    Khi tôi lấy inheritance chain của "Work-E2E-A"
    Thì chain kết thúc bằng "@baseclass"

  Tình huống: Tạo class với inheritsFrom không tồn tại bị reject
    Khi tôi tạo class "Work-E2E-Orphan" inherits từ "NonExistent-Class"
    Thì response status là 400

  Tình huống: Circular inheritance bị detect
    Cho có class "Work-E2E-X" inherits từ "Work-E2E-Y"
    Khi tôi cập nhật class "Work-E2E-Y" inherits từ "Work-E2E-X"
    Thì response status là 400
    Và response chứa lỗi circular inheritance
