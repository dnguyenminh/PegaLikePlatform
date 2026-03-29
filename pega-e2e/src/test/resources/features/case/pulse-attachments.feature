# language: vi
@api @case
Tính năng: Pulse Comments và Attachments
  Là một BPM Platform
  Tôi muốn collaboration trên cases qua Pulse và Attachments

  # Pulse
  Tình huống: Post comment trên case
    Cho tôi đã tạo case "C-10001"
    Khi tôi post comment "Đang xử lý hồ sơ" trên case
    Thì comment xuất hiện trong danh sách comments
    Và comment có createdBy là operator hiện tại

  Tình huống: Reply to comment (threaded)
    Cho case có comment gốc
    Khi tôi reply comment gốc với "Đã nhận, cảm ơn"
    Thì reply có parentId trỏ đến comment gốc

  Tình huống: Private comment chỉ visible cho tagged users
    Khi tôi post private comment mention "operator002"
    Thì "operator002" thấy comment
    Và "operator003" KHÔNG thấy comment

  # Attachments
  Tình huống: Upload file attachment
    Cho tôi đã tạo case "C-10001"
    Khi tôi upload file "contract.pdf" category "Document"
    Thì attachment xuất hiện trong danh sách
    Và attachment có fileName "contract.pdf"

  Tình huống: Download attachment
    Cho case có attachment "contract.pdf"
    Khi tôi download attachment
    Thì response trả về file content

  Tình huống: Attachment category kiểm soát access
    Cho attachment category "Confidential" chỉ cho role "Manager"
    Khi operator với role "CaseWorker" cố download
    Thì response status là 403
