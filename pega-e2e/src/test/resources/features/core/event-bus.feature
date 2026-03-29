# language: vi
@api @core
Tính năng: Event Bus — Outbox, Idempotent Consumer, DLQ
  Là một BPM Platform
  Tôi muốn publish và consume domain events một cách tin cậy

  Tình huống: Domain event được lưu vào outbox trong cùng transaction
    Khi tôi tạo case mới
    Thì outbox_events table chứa event "case.created"
    Và event có status PENDING

  Tình huống: Outbox publisher gửi event sang Kafka
    Cho outbox có event PENDING
    Khi outbox publisher chạy
    Thì event có status PUBLISHED
    Và publishedAt được set

  Tình huống: Idempotent consumer skip duplicate event
    Cho event "evt-001" đã được xử lý
    Khi cùng event "evt-001" được nhận lại
    Thì event bị skip (không xử lý lần 2)

  Tình huống: Failed event chuyển vào DLQ sau max retries
    Cho event xử lý thất bại
    Và maxRetries = 3
    Khi event đã retry 3 lần
    Thì event chuyển vào dead_letter_queue
    Và DLQ item có status FAILED
