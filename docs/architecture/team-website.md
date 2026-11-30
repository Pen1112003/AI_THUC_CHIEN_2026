# Design: AI_THUC_CHIEN_2026 Team Website

**Date:** 2026-11-30
**Status:** accepted
**Stack:** Go 1.20+ (stdlib `net/http`) + Next.js (App Router) + React + TypeScript (`strict: true`) + Tailwind CSS + Zod + Docker Compose

## Problem
Đội ngũ 4 thành viên (`PM`, `BA`, `FE`, `BE`) cần một website giới thiệu tập trung để đối tác, khách hàng tiềm năng và nhà tuyển dụng xem thông tin tổng quan của team, lọc thành viên theo vai trò, và xem hồ sơ chi tiết kèm kênh liên hệ. Dữ liệu hồ sơ phải được quản lý động từ Backend API thay vì hardcode trên Frontend.

## Design
Hệ thống gồm 2 service tách biệt chạy trong Docker Compose hoặc độc lập khi dev:
1. **Backend API (`backend/`, Go):** Nạp dữ liệu chuẩn từ `docs/product/team-members-seed.json` (hoặc đường dẫn cấu hình qua `SEED_FILE_PATH`), cung cấp REST JSON API với CORS, validation và xử lý lỗi nhất quán.
2. **Frontend Web (`frontend/`, Next.js + React + Tailwind CSS):** Giao diện responsive (Desktop 2/4 cột, Mobile 1 cột) gồm Hero/About section, Role Filter (`All`, `PM`, `BA`, `FE`, `BE`), Team Members Grid (với Skeleton loading & Error retry), và Member Detail Modal. Mọi dữ liệu từ API đều được parse qua `zod` schema tại boundary.

```mermaid
flowchart LR
    Visitor["Visitor Browser (Desktop / Mobile)"] -->|"HTTP :3000"| FE["Next.js + React + Tailwind (frontend/)"]
    FE -->|"GET /api/members?role=...\nGET /api/members/:id\n(Zod validated)"| BE["Go HTTP API (backend/) :8080"]
    BE -->|"Read & Cache on Startup"| Seed["docs/product/team-members-seed.json"]
```

## Language choices
| Component | Language | Why this one | Type gate in CI |
|---|---|---|---|
| `backend` | Go 1.20+ | Default cho backend services trong `open-sdlc-skills`; stdlib `net/http` gọn nhẹ, hiệu năng cao, zero external dependencies | `go vet ./...` & `go test -race ./...` |
| `frontend` | TypeScript 5.x | Bắt buộc cho browser + React/Next.js; kết hợp `zod` parse dữ liệu API tại runtime | `tsc --noEmit` & `npm test` |

## Contracts
Boundary giữa `frontend` và `backend` dùng REST JSON API với schema đồng nhất:

- `GET /api/health`
  - `200 OK`: `{ "status": "ok" }`
- `GET /api/members` (hỗ trợ query `?role=PM|BA|FE|BE|All`)
  - `200 OK`:
    ```json
    {
      "team": {
        "name": "string",
        "slogan": "string",
        "description": "string",
        "contactEmail": "string"
      },
      "members": [
        {
          "id": "string",
          "name": "string",
          "role": "PM | BA | FE | BE",
          "roleTitle": "string",
          "avatarUrl": "string",
          "shortBio": "string",
          "skills": ["string"],
          "experience": "string",
          "featuredProjects": [
            { "name": "string", "role": "string", "summary": "string" }
          ],
          "contactLinks": {
            "email": "string",
            "linkedin": "string",
            "github": "string"
          }
        }
      ]
    }
    ```
  - `400 Bad Request` (khi `role` không hợp lệ): `{ "error": "invalid role filter", "code": "INVALID_ROLE" }`
- `GET /api/members/:id`
  - `200 OK`: trả về object `Member` đầy đủ.
  - `404 Not Found` (khi `id` không tồn tại): `{ "error": "member not found", "code": "NOT_FOUND" }`

## Test strategy
- **Backend (`backend/`):**
  - Table-driven unit tests (`internal/store/store_test.go`, `internal/handler/members_test.go`) kiểm tra: load seed data 4 thành viên, lọc theo role (`PM`, `BA`, `FE`, `BE`, case-insensitive, invalid role -> 400), lấy chi tiết theo `id` (200 OK, 404 Not Found), CORS headers, và health endpoint.
  - Chạy với `go test -race -cover ./...`.
- **Frontend (`frontend/`):**
  - Zod schema contract tests kiểm tra parse dữ liệu hợp lệ và reject dữ liệu sai schema.
  - Component tests (Vitest + `@testing-library/react`) cho Hero section (`US-02`), Members grid + Loading skeleton + Error retry (`US-03`), Role filter (`US-04`), và Member detail modal (`US-05`).
  - Type check gate: `npx tsc --noEmit`.
- **E2E Verification:**
  - Chạy thực tế Backend (`:8080`) và Frontend (`:3000`), kiểm tra toàn bộ luồng trên trình duyệt thật (Desktop & Mobile viewport) và lưu báo cáo tại `e2e/E2E-REPORT.md`.

## Delivery slices
1. **#1 `[US-01][BE]`**: Go Backend API (`GET /api/health`, `GET /api/members`, `GET /api/members/:id`) + seed loader + table-driven tests.
2. **#2 `[US-02][FE]`**: Next.js scaffold + Hero / About section + CTA navigation + unit test.
3. **#3 `[US-03][FE]`**: Team Members Grid + dynamic API fetch (Zod) + Loading skeleton + Error retry state + unit tests. (Depends on `#1`).
4. **#4 `[US-04][FE]`**: Role Filter (`All`, `PM`, `BA`, `FE`, `BE`) + active state + unit tests. (Depends on `#3`).
5. **#5 `[US-05][FE]`**: Member Detail Modal (`GET /api/members/:id`) + featured projects + safe contact links (`mailto:`, `target="_blank" rel="noopener noreferrer"`) + unit tests. (Depends on `#1`, `#3`).

## Deviations from the default stack
- **REST/JSON + Zod thay vì protobuf/gRPC + grpc-gateway:** Dự án MVP chỉ có 1 service đọc dữ liệu tĩnh từ seed JSON và 1 Next.js frontend. Dùng REST/JSON với Zod validation ở Frontend và struct typing ở Go giữ nguyên tính type-safe ở boundary mà không cần cài đặt `protoc`/codegen pipeline phức tạp cho giai đoạn MVP.
