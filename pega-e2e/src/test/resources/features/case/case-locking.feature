# language: vi
@api @case
Tính năng: Case Locking — Optimistic và Pessimistic
  Là một BPM Platform
  Tôi muốn quản lý concurrent access trên cases

  Tình huống: Pessimistic lock — chỉ 1 user edit
    Cho CaseType có lockStrategy PESSIMISTIC
    Và operator "user1" mở case
    Khi operator "user2" mở cùng case
    Thì "user2" chỉ xem read-only

  Tình huống: Pessimistic lock timeout tự giải phóng
    Cho case bị lock bởi "user1" với timeout 1 giây
    Khi chờ 2 giây
    Thì lock được tự động giải phóng
    Và operator khác có thể edit

  Tình huống: Optimistic lock — version conflict khi save
    Cho CaseType có lockStrategy OPTIMISTIC
    Và "user1" và "user2" cùng mở case (version 1)
    Khi "user1" save thành công (version → 2)
    Và "user2" cố save với version 1
    Thì response status là 409 (version conflict)
