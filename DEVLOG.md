# DEVLOG.md — Development Log

> Ghi lại những gì đã làm theo ngày. Claude đọc file này để biết context gần nhất.
> Format: ngắn gọn, đủ để Claude hiểu mà không cần đọc code.

---

## Template mỗi ngày

```markdown
## YYYY-MM-DD

### ✅ Completed
- [Mô tả ngắn việc đã làm]
- [Kèm file/module nào bị ảnh hưởng]

### 🚧 In Progress
- [Việc đang làm dở, sẽ tiếp tục]

### ⚠️ Blockers / Decisions Needed
- [Vấn đề chưa giải quyết]
- [Quyết định cần thống nhất]

### 📝 Notes
- [Bất kỳ context quan trọng nào]
```

---

## 2026-06-07

### ✅ Completed
- Khởi tạo project, setup Docker Compose (PostgreSQL + Redis)
- Config TypeORM, migration đầu tiên
- Review `fee_types` query — phát hiện 3 vấn đề lớn:
  - Optional filter pattern gây full table scan
  - `DATE(created_at)` wrap làm mất index
  - OFFSET pagination chậm ở page lớn
- Tạo bộ tài liệu chuẩn (CLAUDE.md, DEVLOG.md, ADR templates)

### 🚧 In Progress
- Fix `fee_types` query:
  - Đổi sang dynamic query building
  - Fix `DATE()` wrap → range query
  - Đổi sang keyset pagination

### ⚠️ Decisions Needed
- Queue system: BullMQ (self-hosted) vs SQS (AWS managed)?
- Payment provider: Stripe vs local gateway?

### 📝 Notes
- DB đang chạy local port 5432, chưa có staging environment
- Chưa setup CI/CD, mọi thứ đang chạy local
