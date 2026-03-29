# language: vi
@api @data
Tính năng: Data Page và Data Transform
  Là một BPM Platform
  Tôi muốn quản lý Data Pages và Data Transforms
  Để virtualize và transform dữ liệu theo Pega Data model

  # Data Page — Refresh Strategies
  Tình huống: Data Page RELOAD_ONCE chỉ load 1 lần
    Cho hệ thống đã có Data Page "D_CustomerList" với refreshStrategy RELOAD_ONCE
    Khi tôi load Data Page "D_CustomerList" 2 lần
    Thì data source chỉ được gọi 1 lần (cache hit lần 2)

  Tình huống: Data Page RELOAD_ON_INTERVAL refresh sau interval
    Cho hệ thống đã có Data Page "D_Rates" với refreshStrategy RELOAD_ON_INTERVAL interval 1 giây
    Khi tôi load Data Page, chờ 2 giây, rồi load lại
    Thì data source được gọi 2 lần

  Tình huống: Data Page NO_CACHE luôn load mới
    Cho hệ thống đã có Data Page "D_RealTime" với refreshStrategy NO_CACHE
    Khi tôi load Data Page 3 lần
    Thì data source được gọi 3 lần

  # Data Page — Scope
  Tình huống: Data Page scope REQUESTOR cache per session
    Cho Data Page "D_UserPrefs" có scope REQUESTOR
    Khi 2 requests khác session load cùng Data Page
    Thì mỗi session có cache riêng

  # Data Page — Data Source types
  Tình huống: Data Page sourced từ REST Connector
    Cho Data Page "D_ExternalData" có dataSource type CONNECTOR
    Khi tôi load Data Page
    Thì data được load từ connector và trả về đúng structure

  # Data Transform — Actions
  Tình huống: Data Transform SET action gán giá trị
    Cho hệ thống đã có Data Transform "InitLoan"
    Khi tôi execute Data Transform với target page
    Thì target page có property values được set đúng

  Tình huống: Data Transform APPEND action thêm vào PageList
    Cho Data Transform có APPEND action cho ".Documents"
    Khi tôi execute Data Transform
    Thì PageList ".Documents" có thêm 1 item

  Tình huống: Data Transform REMOVE action xóa property
    Cho Data Transform có REMOVE action cho ".TempData"
    Khi tôi execute Data Transform
    Thì property ".TempData" không tồn tại trên target page

  Tình huống: Nested Data Transform (Apply-DataTransform)
    Cho Data Transform "Parent" gọi Apply-DataTransform "Child"
    Khi tôi execute "Parent"
    Thì cả "Parent" và "Child" actions đều được thực thi

  Tình huống: Conditional Data Transform (When action)
    Cho Data Transform có When condition ".LoanAmount > 1000000"
    Khi tôi execute với LoanAmount = 2000000
    Thì then-actions được thực thi
    Khi tôi execute với LoanAmount = 500000
    Thì else-actions được thực thi
