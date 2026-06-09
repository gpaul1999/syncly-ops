# CLAUDE.md — Project Memory File

> Đây là file Claude đọc đầu tiên mỗi session. Cập nhật liên tục sau mỗi thay đổi lớn.

---

## 1. Project Overview

| Field | Value |
|---|---|
| **Project name** | [Tên project] |
| **Description** | [1-2 câu mô tả mục đích] |
| **Domain** | [e.g. Fintech / E-commerce / SaaS / Internal tool] |
| **Stage** | [Planning / MVP / Production] |

---

## 2. Tech Stack

```
Backend:    [e.g. NestJS + PostgreSQL + Redis]
Frontend:   [e.g. Next.js 14 App Router + TailwindCSS]
ORM:        [e.g. TypeORM / Prisma]
Auth:       [e.g. JWT + Refresh Token / NextAuth]
Storage:    [e.g. S3 / Cloudinary]
Queue:      [e.g. BullMQ / SQS]
Deploy:     [e.g. Docker + EC2 / Vercel + Railway]
CI/CD:      [e.g. GitHub Actions]
```

---

## 3. Project Structure

```
project/
├── apps/
│   ├── api/          # NestJS backend
│   └── web/          # Next.js frontend
├── packages/
│   └── shared/       # Shared types, constants
├── docs/
│   ├── decisions/    # Architecture Decision Records
│   └── api/          # API documentation
├── CLAUDE.md         # ← You are here
└── DEVLOG.md         # Change history
```

---

## 4. Architecture Decisions

> Những quyết định quan trọng đã được thống nhất. KHÔNG thay đổi mà không review.

- **Soft delete**: Mọi entity dùng `deleted_at`, không hard delete
- **API response format**: Mọi response wrap trong `{ data, meta, error }`
- **Pagination**: Dùng keyset pagination (cursor-based), không dùng OFFSET
- **Timezone**: Mọi timestamp store UTC, convert ở tầng presentation
- **Error handling**: Custom exception filter, error code dạng `DOMAIN_ERROR_CODE`
- [Thêm các quyết định khác...]

---

## 5. Naming Conventions

### Code
```
Files:          kebab-case       (user-profile.service.ts)
Classes:        PascalCase       (UserProfileService)
Variables:      camelCase        (userId, createdAt)
Constants:      UPPER_SNAKE      (MAX_RETRY_COUNT)
DB tables:      snake_case       (fee_types, user_profiles)
DB columns:     snake_case       (created_at, fee_type_code)
Env vars:       UPPER_SNAKE      (DATABASE_URL, JWT_SECRET)
```

### Git
```
Branches:       feat/[ticket]-short-desc
                fix/[ticket]-short-desc
                chore/short-desc

Commits:        feat: add user authentication
                fix: handle null fee type
                chore: update dependencies
                refactor: extract payment service
                docs: update API docs
```

---

## 6. API Conventions

```
Base URL:       /api/v1/
Auth:           Bearer token in Authorization header
Content-Type:   application/json

Response OK:
{
  "data": { ... },
  "meta": { "page": 1, "limit": 20, "total": 100 }
}

Response Error:
{
  "error": {
    "code": "FEE_TYPE_NOT_FOUND",
    "message": "Fee type does not exist",
    "details": { ... }
  }
}
```

---

## 7. Database Conventions

```sql
-- Mọi table phải có các cột này
id          UUID PRIMARY KEY DEFAULT gen_random_uuid()
created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
deleted_at  TIMESTAMPTZ  -- NULL = active

-- Search columns: normalize trước khi lưu
fee_type_name            VARCHAR(255)  -- original, hiển thị
fee_type_name_normalized VARCHAR(255)  -- lowercase + no diacritics, dùng để search

-- Index pattern
CREATE INDEX idx_{table}_{columns} ON {table}({col1}, {col2});
-- e.g. idx_fee_types_status_method ON fee_types(status, charge_method)
```

---

## 8. Module Status

```
✅ Done         🚧 In Progress      ❌ Not Started      ⚠️ Has Issues
```

| Module | Status | Notes |
|---|---|---|
| Auth (login/register/refresh) | ✅ | JWT + Refresh token |
| User management | ✅ | CRUD + soft delete |
| Fee types | 🚧 | Query cần optimize |
| Payment integration | ❌ | Chờ quyết định provider |
| Notification | ❌ | - |
| Report / Export | ❌ | - |

---

## 9. Known Issues & Tech Debt

| Issue | Priority | Notes |
|---|---|---|
| fee_types query dùng OFFSET pagination | High | Đổi sang keyset |
| DATE() wrap trên created_at mất index | High | Fix range query |
| Chưa có rate limiting | Medium | Dùng throttler |
| Thiếu index trên fee_types | Medium | Cần review |

---

## 10. Environment Variables

```bash
# Database
DATABASE_URL=postgresql://user:pass@host:5432/dbname

# Auth
JWT_SECRET=
JWT_EXPIRES_IN=15m
JWT_REFRESH_SECRET=
JWT_REFRESH_EXPIRES_IN=7d

# App
NODE_ENV=development
PORT=3000
```

---

## 11. Session Start Checklist

Paste prompt này vào đầu mỗi session mới:

```
Đọc CLAUDE.md và DEVLOG.md rồi tiếp tục task:
[Mô tả task ngắn gọn]

Context cần biết:
- [Thông tin bổ sung nếu có]
```
