# AI_THUC_CHIEN_2026 — Team Introduction Website

Website giới thiệu thông tin tổng quan của team và hồ sơ chi tiết 4 thành viên (`PM`, `BA`, `FE`, `BE`), được xây dựng theo quy trình `open-sdlc-skills`.

## Kiến trúc & Công nghệ

- **Backend (`backend/`)**: Go 1.20+ (`net/http`), nạp dữ liệu chuẩn từ [`docs/product/team-members-seed.json`](docs/product/team-members-seed.json).
- **Frontend (`frontend/`)**: Next.js 15 (App Router), React 19, TypeScript (`strict: true`), Tailwind CSS, Zod validation.
- **Testing & Quality Gates**:
  - Backend: `go vet ./...` và `go test -race -cover ./...`
  - Frontend: `npm run typecheck` (`tsc --noEmit`), `npm test` (Vitest + Testing Library), `npm run build`
- **Tài liệu SDLC**:
  - PRD / SRS: [`docs/product/team-website.md`](docs/product/team-website.md)
  - Architecture Design: [`docs/architecture/team-website.md`](docs/architecture/team-website.md)

## Chạy local

### 1. Chạy Backend API (`:8080`)
```bash
cd backend
go run ./cmd/server
```

### 2. Chạy Frontend Web (`:3000`)
```bash
cd frontend
npm install
npm run dev
```

Mở trình duyệt tại `http://localhost:3000`.

### 3. Hoặc chạy bằng Docker Compose
```bash
docker compose up --build
```

## API Endpoints

- `GET /api/health` — Kiểm tra trạng thái Backend.
- `GET /api/members` — Lấy thông tin team và danh sách 4 thành viên (`?role=PM|BA|FE|BE`).
- `GET /api/members/:id` — Lấy hồ sơ chi tiết thành viên (trả về `404` nếu không tồn tại).
