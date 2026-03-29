# language: vi
@api @security
Tính năng: Tenant Data Isolation
  Là một multi-tenant BPM Platform
  Tôi muốn đảm bảo dữ liệu giữa các tenant được cách ly hoàn toàn
  Để ngăn chặn cross-tenant data leakage

  # Property 25: Tenant Data Isolation
  Tình huống: Query trong context tenant A chỉ trả về data tenant A
    Cho tenant "tenant-A" có 3 cases
    Và tenant "tenant-B" có 2 cases
    Khi tôi đăng nhập với tenant "tenant-A"
    Và tôi lấy danh sách cases
    Thì kết quả chỉ chứa cases của tenant "tenant-A"
    Và không chứa cases của tenant "tenant-B"

  Tình huống: Cross-tenant access bị từ chối
    Cho tôi đăng nhập với tenant "tenant-A"
    Khi tôi truy cập case thuộc tenant "tenant-B"
    Thì response status là 403
