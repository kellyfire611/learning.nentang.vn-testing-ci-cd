# Roadmap giảng dạy chi tiết

Tài liệu này dùng để hỗ trợ giảng dạy repo `ai-cicd-testing-demo` theo từng buổi. Mục tiêu là giúp học viên mới làm quen với CI/CD và automated testing vẫn theo được nhịp học, có checklist rõ ràng và có bài tập đủ cụ thể để thực hành ngay trên repo.

Tài liệu đi kèm:

- [docs/slide-outline.md](docs/slide-outline.md): dàn ý slide ngắn theo block 10-15 phút.
- [docs/speaker-notes.md](docs/speaker-notes.md): ghi chú nói chi tiết theo từng block.
- [docs/student-exercises.md](docs/student-exercises.md): bài tập giao cho học viên theo từng buổi.
- [docs/grading-rubric.md](docs/grading-rubric.md): rubric chấm bài theo từng buổi và project cuối khóa.

## Tổng quan khóa học

- Chủ đề: Kiểm thử thông minh với AI trong quy trình CI/CD
- Repo demo: Product Management Demo
- Mức độ: Beginner đến lower-intermediate
- Hình thức phù hợp: 6 buổi, mỗi buổi 90 đến 120 phút

## Chuẩn bị trước khóa học

Checklist cho giảng viên:

- Cài sẵn Node.js 22 hoặc LTS mới.
- Cài npm.
- Đảm bảo máy demo chạy được `npm install`.
- Đảm bảo Playwright browsers đã cài nếu cần demo nhanh.
- Kiểm tra các lệnh `npm run build`, `npm run test:unit`, `npm run test:api`, `npm run test:e2e`.
- Chuẩn bị sẵn một branch riêng để cố tình tạo lỗi test trong lúc dạy.

Checklist cho học viên:

- Có Git.
- Có Node.js.
- Biết lệnh terminal cơ bản.
- Biết JavaScript hoặc TypeScript ở mức đọc hiểu cơ bản.
- Biết khái niệm HTTP request/response là một lợi thế nhưng không bắt buộc.

## Mục tiêu đầu ra toàn khóa

Sau khi học xong, học viên nên làm được:

- Chạy ứng dụng local bằng Next.js + Prisma + SQLite.
- Hiểu khác nhau giữa unit test, API/integration test và E2E test.
- Viết và chỉnh sửa test trên một repo thực tế nhỏ.
- Hiểu vai trò của CI pipeline trong việc chặn lỗi trước khi merge.
- Biết cách dùng AI để gợi ý test case, debug test fail và review quality.

## Buổi 1: Làm quen repo và flow ứng dụng

### Mục tiêu buổi học

- Hiểu cấu trúc repo.
- Chạy được ứng dụng local.
- Nắm flow login, CRUD sản phẩm, seed data và API routes.

### Checklist trước giờ học

- Đã clone repo.
- Đã có file `.env` từ `.env.example`.
- Đã chạy `npm install`.

### Kịch bản giảng dạy gợi ý

1. Giới thiệu mục tiêu khóa học và phạm vi repo.
2. Mở cấu trúc thư mục chính: `app`, `components`, `lib`, `prisma`, `tests`, `.github/workflows`.
3. Chạy các lệnh:

```bash
npm install
cp .env.example .env
npm run db:migrate
npm run db:seed
npm run dev
```

4. Demo flow:

- đăng nhập đúng và sai
- xem danh sách sản phẩm seed
- thêm sản phẩm
- sửa sản phẩm
- xóa sản phẩm

5. Chỉ ra dữ liệu nằm ở đâu: Prisma schema, migration, seed.

### File nên mở khi giảng

- `app/login/page.tsx`
- `app/products/page.tsx`
- `app/api/products/route.ts`
- `app/api/products/[id]/route.ts`
- `prisma/schema.prisma`
- `prisma/seed.ts`

### Câu hỏi gợi mở cho học viên

- Login ở repo này là auth thật hay giả lập?
- Vì sao dùng SQLite cho repo demo?
- Vì sao tách `app`, `lib`, `components`, `tests`?

### Bài tập trên lớp

- Đổi một sản phẩm seed.
- Thêm một sản phẩm mới từ UI.
- Tìm sản phẩm theo SKU.

### Kết quả mong đợi

- Học viên chạy được app.
- Học viên hiểu bề mặt chức năng của repo.

## Buổi 2: Validation và unit test

### Mục tiêu buổi học

- Hiểu Zod schema đang kiểm tra gì.
- Hiểu vì sao validation nên được dùng chung cho form và backend.
- Viết và chạy được unit test đơn giản.

### Checklist trước giờ học

- Repo chạy local ổn.
- Học viên đã xem qua form thêm sản phẩm.

### Kịch bản giảng dạy gợi ý

1. Mở `lib/validations/product.schema.ts`.
2. Giải thích từng rule:

- `name` bắt buộc, tối thiểu 3 ký tự
- `sku` bắt buộc, tối thiểu 3 ký tự
- `price` không âm
- `stock` là số nguyên không âm
- `status` chỉ `active` hoặc `inactive`

3. Mở `tests/unit/product.schema.test.ts`.
4. Chạy:

```bash
npm run test:unit
```

5. Cố tình sửa schema để một test fail.
6. Sửa lại để test pass.
7. Mở thêm `lib/format.ts` và `tests/unit/price-format.test.ts`.

### File nên mở khi giảng

- `lib/validations/product.schema.ts`
- `tests/unit/product.schema.test.ts`
- `lib/format.ts`
- `tests/unit/price-format.test.ts`

### Bài tập trên lớp

- Thêm test cho SKU dưới 3 ký tự.
- Thêm test cho trường description quá dài.
- Đổi message lỗi và quan sát test cần cập nhật gì.

### Prompt AI gợi ý

```text
Hãy đọc product schema này và đề xuất thêm 5 test case unit quan trọng còn thiếu.
```

```text
Hãy giải thích vì sao test validation nên chạy nhanh và độc lập với database.
```

### Kết quả mong đợi

- Học viên hiểu unit test kiểm tra logic nhỏ, nhanh, độc lập.

## Buổi 3: API/service test cho CRUD

### Mục tiêu buổi học

- Hiểu service layer giúp test dễ hơn như thế nào.
- Chạy được test CRUD với SQLite test database riêng.
- Hiểu lỗi validation và duplicate SKU được test ở đâu.

### Checklist trước giờ học

- Học viên đã hiểu schema validation.
- Đã chạy được `npm run test:unit`.

### Kịch bản giảng dạy gợi ý

1. Mở `lib/services/product.service.ts`.
2. Chỉ ra các hàm:

- `getProducts`
- `getProductById`
- `createProduct`
- `updateProduct`
- `deleteProduct`

3. Giải thích tại sao test service nhanh và ít nhiễu hơn test HTTP thuần.
4. Mở `tests/api/products-api.test.ts`.
5. Chạy:

```bash
npm run test:api
```

6. Phân tích từng case test:

- create product
- get list products
- update product
- delete product
- thiếu `name`
- duplicate `sku`

7. Chỉ ra `.env.test` và test DB riêng.

### File nên mở khi giảng

- `lib/services/product.service.ts`
- `tests/api/products-api.test.ts`
- `.env.test`
- `prisma/schema.prisma`

### Bài tập trên lớp

- Thêm test `getProductById` với ID không tồn tại.
- Thêm test search theo SKU.
- Thêm test cập nhật bị trùng SKU với sản phẩm khác.

### Prompt AI gợi ý

```text
Hãy đọc product service và đề xuất các test case integration còn thiếu liên quan đến update và delete.
```

```text
Hãy giải thích vì sao test API/service nên dùng database test riêng thay vì dùng database local chung.
```

### Kết quả mong đợi

- Học viên hiểu integration test nằm giữa unit test và E2E test.

## Buổi 4: E2E với Playwright

### Mục tiêu buổi học

- Hiểu E2E test mô phỏng hành vi người dùng thật.
- Chạy được Playwright test.
- Biết cách tìm locator và kiểm tra flow hoàn chỉnh.

### Checklist trước giờ học

- Máy đã cài Playwright browser.
- Repo build được.

### Kịch bản giảng dạy gợi ý

1. Mở `playwright.config.ts`.
2. Giải thích `baseURL`, `webServer`, `testDir`.
3. Mở `tests/e2e/login.spec.ts` và `tests/e2e/products.spec.ts`.
4. Chạy:

```bash
npm run test:e2e
```

5. Phân tích các flow hiện có:

- login fail
- login success
- xem list sản phẩm seed
- tạo sản phẩm
- validation form rỗng
- tìm kiếm sản phẩm
- xóa sản phẩm

6. Demo Playwright UI nếu muốn:

```bash
npm run test:e2e:ui
```

### File nên mở khi giảng

- `playwright.config.ts`
- `tests/e2e/login.spec.ts`
- `tests/e2e/products.spec.ts`

### Bài tập trên lớp

- Thêm test sửa sản phẩm.
- Thêm test logout.
- Thêm assert kiểm tra thông báo thành công sau update.

### Prompt AI gợi ý

```text
Hãy đề xuất locator Playwright ổn định hơn cho flow xóa sản phẩm trong bảng.
```

```text
Hãy viết thêm một test E2E cho flow sửa sản phẩm dựa trên repo này.
```

### Kết quả mong đợi

- Học viên hiểu E2E test chậm hơn nhưng kiểm tra flow toàn hệ thống.

## Buổi 5: GitHub Actions CI pipeline

### Mục tiêu buổi học

- Hiểu CI pipeline đang kiểm tra điều gì.
- Biết cách đọc một workflow YAML cơ bản.
- Biết lý do cần chặn merge khi test fail.

### Checklist trước giờ học

- Học viên đã chạy được ít nhất unit test và API test local.
- Có tài khoản GitHub nếu muốn demo push thực tế.

### Kịch bản giảng dạy gợi ý

1. Mở `.github/workflows/ci.yml`.
2. Giải thích trigger `push` và `pull_request`.
3. Giải thích 2 job:

- `quality-check`
- `e2e-test`

4. Đi qua thứ tự step và lý do của từng step.
5. Cố tình làm một test fail.
6. Cho học viên quan sát: local fail, CI cũng fail.
7. Khôi phục test và push lại.

### File nên mở khi giảng

- `.github/workflows/ci.yml`
- `package.json`

### Bài tập trên lớp

- Thêm một step `npm run build` vào `quality-check` rồi thảo luận có cần hay không.
- Đổi một test thành fail và dự đoán job nào sẽ fail trước.
- Thêm badge CI vào README nếu muốn mở rộng.

### Prompt AI gợi ý

```text
Hãy giải thích workflow GitHub Actions này bằng ngôn ngữ đơn giản cho người mới học CI/CD.
```

```text
Hãy đề xuất 3 cách tối ưu pipeline này mà vẫn giữ repo dễ dạy.
```

### Kết quả mong đợi

- Học viên hiểu CI không chỉ để chạy test, mà còn để chuẩn hóa chất lượng trước khi merge.

## Buổi 6: Dùng AI hỗ trợ kiểm thử

### Mục tiêu buổi học

- Biết dùng AI như một trợ lý kỹ thuật thay vì thay thế tư duy kiểm thử.
- Biết viết prompt có ngữ cảnh repo cụ thể.
- Biết đánh giá phản hồi của AI đúng hay sai.

### Checklist trước giờ học

- Học viên đã hiểu ba tầng test trong repo.
- Có môi trường AI assistant hoặc Copilot để demo.

### Kịch bản giảng dạy gợi ý

1. Chọn một file test hiện có.
2. Yêu cầu AI đề xuất test case còn thiếu.
3. Chọn một lỗi fail giả lập trong CI.
4. Yêu cầu AI phân tích nguyên nhân và đề xuất cách sửa.
5. So sánh đề xuất của AI với code thật trong repo.
6. Chỉ ra những chỗ cần kiểm chứng lại, không tin mù quáng.

### Bài tập trên lớp

- Nhờ AI viết thêm unit test cho một helper mới.
- Nhờ AI đề xuất thêm E2E scenario cho products.
- Nhờ AI review workflow CI và cắt bớt bước không cần thiết.

### Prompt AI gợi ý

```text
Đây là product service và bộ test hiện tại. Hãy chỉ ra 5 tình huống lỗi chưa được kiểm thử và giải thích vì sao chúng quan trọng.
```

```text
Đây là workflow CI hiện tại. Hãy đề xuất cách rút ngắn thời gian chạy nhưng vẫn đảm bảo chất lượng cho repo đào tạo này.
```

```text
Đây là một test E2E đang fail. Hãy phân tích 3 nguyên nhân khả dĩ nhất dựa trên codebase này và đề xuất cách kiểm tra từng nguyên nhân.
```

### Kết quả mong đợi

- Học viên hiểu AI giúp tăng tốc, nhưng người kỹ sư vẫn phải kiểm tra logic, dữ liệu và rủi ro thực tế.

## Gợi ý phân bổ thời lượng mỗi buổi

- 15 phút: mở bài và nhắc lại kiến thức buổi trước
- 25 phút: walkthrough code
- 25 phút: demo trực tiếp
- 20 phút: học viên thực hành
- 10 phút: chữa bài và tổng kết

Nếu lớp nhanh hơn dự kiến, có thể thêm phần mở rộng:

- test cho update UI
- test cho not found page
- cải tiến message lỗi
- tối ưu workflow cache

## Checklist kết thúc khóa học

- Học viên chạy được app local.
- Học viên chạy được unit test.
- Học viên chạy được API test.
- Học viên chạy được E2E test.
- Học viên đọc được workflow CI.
- Học viên biết ít nhất 3 cách dùng AI để hỗ trợ kiểm thử.

## Gợi ý triển khai thực tế sau khóa học

- Thay login giả lập bằng auth thật.
- Thay SQLite bằng PostgreSQL trên staging.
- Tách test theo smoke và regression suite.
- Thêm coverage report cho Vitest.
- Tích hợp preview deployment trước khi chạy E2E.