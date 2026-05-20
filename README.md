# ai-cicd-testing-demo

Repo mẫu dùng để giảng dạy khóa học **“Kiểm thử thông minh với AI trong quy trình CI/CD”**.

Ứng dụng demo là **Product Management Demo** với các tính năng vừa đủ để học viên thực hành toàn bộ vòng đời kiểm thử: từ validation, unit test, API test, E2E test cho đến GitHub Actions pipeline.

## 1. Chức năng chính

- Đăng nhập giả lập.
- CRUD sản phẩm.
- Validation form bằng React Hook Form + Zod.
- API routes theo App Router.
- Seed database với Prisma.
- Unit test.
- API / integration test.
- E2E test với Playwright.
- GitHub Actions CI pipeline.

## 2. Công nghệ sử dụng

- Next.js 16
- App Router
- TypeScript
- Tailwind CSS
- React Hook Form
- Zod
- Prisma ORM
- SQLite
- Vitest
- Playwright
- GitHub Actions
- Docker / Docker Compose

## 3. Cài đặt local

```bash
npm install
cp .env.example .env
npm run db:migrate
npm run db:seed
npm run dev
```

Truy cập: `http://localhost:3000`

## 4. Tài khoản demo

- Email: `admin@example.com`
- Password: `123456`

## 5. Chạy test

```bash
npm run test:unit
npm run test:api
npm run test:e2e
```

## 6. Chạy toàn bộ test Vitest

```bash
npm run test
```

## 7. Chạy Playwright UI

```bash
npm run test:e2e:ui
```

## 8. Chạy bằng Docker

```bash
docker compose up --build
```

## 9. Giải thích CI pipeline

Pipeline nằm tại `.github/workflows/ci.yml` với 2 job:

- `quality-check`: checkout, setup Node.js, cài dependency, generate Prisma client, lint, typecheck, unit test, API test.
- `e2e-test`: checkout, setup Node.js, cài dependency, cài Playwright browsers, migrate DB, seed DB, build app, chạy E2E test.

Pipeline chạy khi:

- push vào `main`
- pull request vào `main`

Nếu test fail thì pull request không nên merge.

## 10. Cấu trúc chính của repo

```text
app/
components/
lib/
prisma/
tests/
.github/workflows/
```

## 11. Roadmap giảng dạy

README này giữ phần hướng dẫn chạy repo. Phiên bản roadmap chi tiết theo từng buổi, checklist lên lớp, bài tập thực hành và gợi ý prompt AI nằm ở:

- [docs/teaching-roadmap.md](docs/teaching-roadmap.md)
- [docs/slide-outline.md](docs/slide-outline.md)
- [docs/speaker-notes.md](docs/speaker-notes.md)
- [docs/student-exercises.md](docs/student-exercises.md)
- [docs/grading-rubric.md](docs/grading-rubric.md)

Tóm tắt 6 buổi:

### Buổi 1: Làm quen repo và flow ứng dụng

- Cài dependency.
- Migrate và seed database.
- Chạy app local.
- Đi qua flow login và CRUD sản phẩm.

### Buổi 2: Validation và unit test

- Đọc schema Zod.
- Chạy unit test.
- Sửa schema để quan sát test fail/pass.

### Buổi 3: API/service test

- Giải thích service layer.
- Chạy API test.
- Thêm case duplicate SKU hoặc not found.

### Buổi 4: E2E với Playwright

- Chạy test login và products.
- Phân tích locator, submit form, confirm delete.
- Thêm một flow E2E mới.

### Buổi 5: GitHub Actions CI

- Đọc workflow.
- Hiểu từng job và bước chạy.
- Cố tình làm fail test để xem pipeline phản hồi.

### Buổi 6: Dùng AI hỗ trợ kiểm thử

- Sinh test case bằng AI.
- Phân tích lỗi test bằng AI.
- Review coverage còn thiếu.
- Tối ưu CI pipeline và quy ước test.

## 12. Ghi chú giảng dạy

- Repo ưu tiên dễ đọc hơn là nhiều kỹ thuật nâng cao.
- Validation schema được dùng lại ở frontend và backend để dễ minh họa.
- API test dùng SQLite test database riêng nên không phụ thuộc máy local của học viên.
- `npm run test:e2e` sẽ tự chuẩn bị migrate + seed trước khi chạy Playwright.
- Với Next.js 16, repo dùng `eslint .` thay cho `next lint` để phù hợp CLI hiện tại.
