# PRD / SRS: Website giới thiệu Team (PM, BA, FE, BE)

**Date:** 2026-11-30
**Status:** accepted
**Owner:** Stakeholder / PM / BA (Pen1112003)
**Source:** [user-story-team-website.md](../../user-story-team-website.md)
**GitHub Project:** https://github.com/users/Pen1112003/projects/21/

---

## 1. Problem
Hiện tại đội ngũ gồm 4 thành viên (`PM`, `BA`, `FE`, `BE`) chưa có một website tập trung, chuyên nghiệp để giới thiệu định hướng chung của team và hồ sơ năng lực chi tiết của từng cá nhân. Khi đối tác, khách hàng tiềm năng hoặc nhà tuyển dụng muốn tìm hiểu năng lực và liên hệ hợp tác, thông tin bị phân tán và thiếu đồng bộ.

## 2. Target User
- **Khách truy cập bên ngoài:** Đối tác, khách hàng tiềm năng, nhà tuyển dụng cần xem nhanh năng lực tổng thể của team, vai trò chuyên môn của từng thành viên (`PM`, `BA`, `FE`, `BE`) và kênh liên hệ hợp tác.

## 3. Success Metrics
| Metric | Baseline | Target |
|---|---|---|
| Tỉ lệ tải thành công dữ liệu 4 hồ sơ từ Backend API | 0% (chưa có web) | ≥ 99% phiên truy cập không lỗi layout/API |
| Thời gian tải nội dung chính (LCP trên Desktop/Mobile) | N/A | < 2.5s |
| Tỉ lệ tương tác xem chi tiết thành viên hoặc click liên hệ | 0% | ≥ 20% phiên truy cập |

---

## 4. MVP Scope — Core Journey
**Core Journey:** Khách truy cập mở website → đọc phần Hero/About tổng quan về team và nhấn nút CTA → xem danh sách 4 thành viên (`PM`, `BA`, `FE`, `BE`) tải động từ Backend API → lọc nhanh theo vai trò (`All`, `PM`, `BA`, `FE`, `BE`) → nhấn **Xem chi tiết** một thành viên để xem kinh nghiệm, dự án tiêu biểu và nhấn link liên hệ (`Email`, `LinkedIn`, `GitHub`).

### P0 User Stories (MVP)

#### US-01: [BE] API quản lý & cung cấp danh sách và chi tiết thành viên
- **Story:** As a Frontend client / Visitor, I want the Backend API to serve dynamic team member profiles and role filtering so that member data is never hardcoded on the UI and can be updated easily.
- **Role Owner:** BE
- **Priority:** P0 (MVP) | **Size:** M
- **Acceptance criteria:**
  - [ ] Endpoint `GET /api/members` trả về danh sách đầy đủ 4 thành viên (`PM`, `BA`, `FE`, `BE`), hỗ trợ query lọc `?role=PM|BA|FE|BE`.
  - [ ] Endpoint `GET /api/members/:id` trả về chi tiết thành viên gồm: `id`, `name`, `role`, `avatarUrl`, `shortBio`, `skills[]`, `experience`, `featuredProjects[]`, `contactLinks` (`email`, `linkedin`, `github`).
  - [ ] Có seed data chuẩn cho 4 thành viên (`PM`, `BA`, `FE`, `BE`) trong database/data source của Backend.
  - [ ] Trả về HTTP `404` chuẩn khi `id` không tồn tại và HTTP `200` với JSON schema nhất quán.

#### US-02: [FE] Hero / About Section & Điều hướng tổng quan Team
- **Story:** As a visitor, I want to see the team's name, slogan, brief overview, and a clear CTA on arrival so that I immediately understand who the team is and navigate to members or contact.
- **Role Owner:** FE
- **Priority:** P0 (MVP) | **Size:** S
- **Acceptance criteria:**
  - [ ] Hiển thị tên team, slogan và mô tả ngắn gọn về định hướng làm việc của nhóm.
  - [ ] Có nút CTA (Call-to-Action) dẫn mượt xuống khu vực danh sách thành viên hoặc khu vực liên hệ.
  - [ ] Hiển thị gọn gàng, không vỡ layout trên cả Desktop và Mobile.

#### US-03: [FE] Danh sách 4 thành viên (Team Members Section) & Trạng thái Loading/Error
- **Story:** As a visitor, I want to view the 4 team member cards loaded dynamically from the Backend API with graceful loading and error states so that I can scan each member's role and key skills reliably.
- **Role Owner:** FE
- **Priority:** P0 (MVP) | **Size:** M
- **Acceptance criteria:**
  - [ ] Gọi `GET /api/members` để lấy dữ liệu động (không hardcode danh sách thành viên trên FE).
  - [ ] Hiển thị đầy đủ 4 thẻ thành viên tương ứng 4 vai trò: `PM`, `BA`, `FE`, `BE`.
  - [ ] Mỗi thẻ hiển thị tối thiểu: Ảnh đại diện, Họ tên, Vai trò (Role), Giới thiệu ngắn (Bio), Danh sách kỹ năng nổi bật (Tags).
  - [ ] Hiển thị trạng thái Loading (skeleton/spinner) khi API đang tải và thông báo lỗi thân thiện kèm nút thử lại khi API lỗi, không bị vỡ layout.
  - [ ] Responsive: Desktop hiển thị lưới 2 hoặc 4 cột; Mobile hiển thị 1 cột, dễ cuộn và thao tác.

#### US-04: [FE] Lọc danh sách thành viên theo vai trò (Role Filter)
- **Story:** As a visitor, I want to filter team members by role (`All`, `PM`, `BA`, `FE`, `BE`) so that I can quickly focus on the specific expertise I am looking for.
- **Role Owner:** FE
- **Priority:** P0 (MVP) | **Size:** S
- **Acceptance criteria:**
  - [ ] Cung cấp bộ lọc với 5 lựa chọn: `All`, `PM`, `BA`, `FE`, `BE` (mặc định `All`).
  - [ ] Khi chọn một vai trò, danh sách cập nhật chỉ hiển thị thành viên có vai trò tương ứng và highlight trạng thái đang chọn.
  - [ ] Bộ lọc dễ thao tác trên cả Desktop và Mobile.

#### US-05: [FE] Xem chi tiết hồ sơ thành viên & Kênh liên hệ
- **Story:** As a visitor, I want to open a member's detailed profile (experience, featured projects, contact links) so that I can evaluate their capabilities and reach out directly.
- **Role Owner:** FE
- **Priority:** P0 (MVP) | **Size:** M
- **Acceptance criteria:**
  - [ ] Khi nhấn vào một thành viên hoặc nút **Xem chi tiết**, hiển thị đầy đủ: kinh nghiệm, dự án tiêu biểu, link liên hệ (`LinkedIn`, `GitHub`, `Email`).
  - [ ] Dữ liệu chi tiết lấy từ `GET /api/members/:id` (có xử lý trạng thái loading/error).
  - [ ] Các link liên hệ hoạt động đúng (`mailto:` cho Email; mở tab mới an toàn cho LinkedIn/GitHub).
  - [ ] Cho phép đóng giao diện chi tiết dễ dàng trên Desktop và Mobile.

---

## 5. Later Phases (P1 / P2)

### US-06: [FE/BE] Form gửi tin nhắn liên hệ trực tiếp trên Website
- **Priority:** P1 (Fast follow) | **Size:** M
- **Rationale:** Hỗ trợ khách hàng gửi yêu cầu hợp tác trực tiếp thay vì chỉ mở app email/mạng xã hội (Câu hỏi mở #1).

### US-07: [FE/BE] Mục Dự án tiêu biểu của Team (Team Portfolio)
- **Priority:** P1 (Fast follow) | **Size:** M
- **Rationale:** Bổ sung trang/khu vực trưng bày các dự án chung của cả team để tăng độ tin cậy (Câu hỏi mở #2).

### US-08: [FE/BE] Trang quản trị (Admin) cập nhật thông tin thành viên
- **Priority:** P2 (Later) | **Size:** L
- **Rationale:** Cho phép tự cập nhật hồ sơ qua giao diện thay vì chỉnh sửa seed data/database trực tiếp (Câu hỏi mở #3).

---

## 6. Out of Scope (MVP)
- **Admin CMS / Authentication:** Giai đoạn MVP cập nhật dữ liệu thành viên qua database/seed data để rút ngắn thời gian ra mắt.
- **Đa ngôn ngữ (i18n) & Blog:** Không nằm trong mục tiêu giới thiệu nhanh năng lực team ở giai đoạn đầu.

---

## 7. Decided
1. **Q1 — Kênh liên hệ trên MVP:** Hiển thị Gmail trực tiếp (`nguyenductuan1101@gmail.com`) thay cho form gửi tin nhắn trực tiếp (Form liên hệ giữ ở P1 — US-06). *Decided by User.*
2. **Q2 — Dự án tiêu biểu của Team:** Lấy chính dự án **Profile website giới thiệu Team (`AI_THUC_CHIEN_2026`)** làm dự án tiêu biểu trong hồ sơ thành viên (mục Team Portfolio mở rộng giữ ở P1 — US-07). *Decided by User.*
3. **Q3 — Nguồn dữ liệu MVP:** Dùng dữ liệu mẫu (seed data) dựa trên project này tại `docs/product/team-members-seed.json` thay cho trang quản trị Admin (Admin UI giữ ở P2 — US-08). *Decided by User.*

## 8. Open Questions & Assumptions
- Không còn câu hỏi mở chặn giai đoạn MVP; các thành viên có thể cập nhật lại họ tên/ảnh đại diện thật trong `docs/product/team-members-seed.json` khi triển khai.
