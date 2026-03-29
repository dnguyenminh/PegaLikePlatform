# language: vi
@api @background
Tính năng: Background Processing — Job Scheduler và Queue Processor
  Là một BPM Platform
  Tôi muốn chạy batch jobs và xử lý queued items

  # Job Scheduler
  Tình huống: Job Scheduler chạy theo CRON expression
    Cho hệ thống đã có Job Schedule "CleanupJob" với CRON "*/5 * * * * *"
    Khi job scheduler trigger
    Thì activity được thực thi
    Và lastRunAt được cập nhật

  Tình huống: Job Scheduler disabled không chạy
    Cho Job Schedule "DisabledJob" có enabled = false
    Khi CRON trigger time đến
    Thì job KHÔNG được thực thi

  # Queue Processor
  Tình huống: Queue item được xử lý thành công
    Cho tôi enqueue item vào queue "NotificationQueue"
    Khi queue processor xử lý item
    Thì item có status COMPLETED

  Tình huống: Queue item thất bại chuyển vào DLQ sau max retries
    Cho queue item xử lý thất bại
    Và maxRetries = 3
    Khi item đã retry 3 lần
    Thì item có status DLQ
