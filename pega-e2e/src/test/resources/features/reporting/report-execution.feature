# language: vi
@api @reporting
Tính năng: Reporting — Execute, Filter, Export
  Là một BPM Platform
  Tôi muốn chạy reports và export kết quả

  Tình huống: Execute report trả về dữ liệu phân trang
    Cho hệ thống đã có Report Definition "OpenCases" cho class "Work-Loan"
    Khi tôi gọi POST /api/v1/reports/OpenCases/execute với page=0, size=10
    Thì response chứa danh sách cases
    Và response có pagination info (totalElements, totalPages)

  Tình huống: Report với filter conditions
    Cho Report "OpenCases" có filter status = "Open"
    Khi tôi execute report
    Thì tất cả kết quả có status "Open"

  Tình huống: Report với sorting
    Cho Report "OpenCases" có sort createdAt DESC
    Khi tôi execute report
    Thì kết quả sắp xếp theo createdAt giảm dần

  Tình huống: Report với aggregation SUM
    Cho Report "LoanSummary" có aggregate SUM trên column "LoanAmount"
    Khi tôi execute report
    Thì response chứa tổng LoanAmount

  Tình huống: Export report CSV
    Cho Report "OpenCases" có kết quả
    Khi tôi export report dạng CSV
    Thì response content-type là "text/csv"
    Và file chứa header row và data rows
