# Slide outline theo từng buổi

Tài liệu này dùng cho giảng viên khi lên lớp. Mỗi buổi được chia thành các block ngắn khoảng 10 đến 15 phút để dễ nói, dễ kiểm soát thời gian và thuận tiện chuyển giữa lý thuyết, demo và thực hành.

Tài liệu đi kèm:

- [docs/speaker-notes.md](docs/speaker-notes.md): bản nói chi tiết hơn cho từng block.

## Gợi ý cách dùng

- Mỗi block tương ứng 1 đến 3 slide.
- Không cần nói hết từng bullet, chỉ dùng như cue card.
- Sau mỗi 2 block nên có một đoạn demo ngắn hoặc hỏi đáp.

## Buổi 1: Làm quen repo và flow ứng dụng

### Block 1: Mục tiêu khóa học

- Repo này dùng để học kiểm thử trong CI/CD, không phải để xây hệ thống production phức tạp.
- Mục tiêu của khóa là hiểu vòng đời từ code, test đến pipeline.
- Trong repo có đủ ba tầng test: unit, API/integration, E2E.

### Block 2: Tổng quan ứng dụng demo

- Ứng dụng là Product Management Demo.
- Có login giả lập, CRUD sản phẩm, search, validation.
- Dữ liệu lưu bằng Prisma và SQLite để setup nhanh.

### Block 3: Cấu trúc repo

- `app`: UI pages và API routes.
- `components`: form, table, dialog, navbar.
- `lib`: schema, service, helper.
- `prisma`: schema, migration, seed.
- `tests`: unit, API, E2E.

### Block 4: Chạy ứng dụng local

- `npm install`
- `cp .env.example .env`
- `npm run db:migrate`
- `npm run db:seed`
- `npm run dev`

### Block 5: Demo flow người dùng

- Login fail và login success.
- Xem danh sách sản phẩm seed.
- Thêm, sửa, xóa sản phẩm.
- Search theo tên hoặc SKU.

### Block 6: Kết nối giữa UI, API và DB

- Form gọi API route.
- API route gọi service.
- Service gọi Prisma.
- Prisma thao tác SQLite.

## Buổi 2: Validation và unit test

### Block 1: Vì sao cần validation

- Không tin dữ liệu từ người dùng.
- Validation giúp lỗi rõ ràng và nhất quán.
- Cùng một schema có thể dùng ở frontend và backend.

### Block 2: Đọc product schema

- `name`, `sku`, `price`, `stock`, `status`, `description`.
- Rule đơn giản nhưng đủ để minh họa nhiều case test.
- Đây là nơi tốt để dạy tư duy “test theo business rule”.

### Block 3: Unit test là gì

- Test nhanh, nhỏ, độc lập.
- Không cần browser, không cần DB.
- Dùng để khóa logic nhỏ nhưng quan trọng.

### Block 4: Demo test validation

- Chạy `npm run test:unit`.
- Chỉ ra test pass/fail.
- Sửa schema nhỏ để thấy test fail ngay.

### Block 5: Helper test

- `formatCurrency` là ví dụ của helper đơn giản.
- Logic nhỏ nhưng vẫn nên test nếu dùng nhiều nơi.
- Dạy học viên không phải chỉ component mới cần test.

### Block 6: Tổng kết buổi 2

- Unit test bảo vệ logic nhỏ.
- Schema là nơi rất phù hợp để bắt đầu viết test.
- Test càng nhỏ thì càng nhanh và dễ debug.

## Buổi 3: API/service test cho CRUD

### Block 1: Vì sao tách service layer

- Giảm phụ thuộc vào HTTP khi test.
- Dễ test CRUD hơn.
- Logic nghiệp vụ tập trung ở một chỗ.

### Block 2: Đọc product service

- `getProducts`
- `getProductById`
- `createProduct`
- `updateProduct`
- `deleteProduct`

### Block 3: Validation và business rule trong service

- Validate schema.
- Check duplicate SKU.
- Ném lỗi rõ ràng để API route trả response thống nhất.

### Block 4: Demo API/service test

- Chạy `npm run test:api`.
- Giải thích vì sao đây là integration test.
- Chỉ ra test DB riêng qua `.env.test`.

### Block 5: Các tình huống lỗi cần kiểm tra

- Thiếu name.
- SKU trùng.
- ID không tồn tại.
- Search không ra kết quả.

### Block 6: Tổng kết buổi 3

- API/service test chậm hơn unit test nhưng nhanh hơn E2E.
- Đây là tầng rất cân bằng giữa tốc độ và độ tin cậy.

## Buổi 4: E2E với Playwright

### Block 1: E2E test là gì

- Mô phỏng hành vi người dùng thật.
- Chạy qua UI, API, DB cùng lúc.
- Giá trị cao nhưng chậm hơn các tầng khác.

### Block 2: Đọc Playwright config

- `testDir`
- `baseURL`
- `webServer`
- `projects`

### Block 3: Đọc login spec

- Case login fail.
- Case login success.
- Cách assert URL và thông báo lỗi.

### Block 4: Đọc products spec

- List sản phẩm.
- Create sản phẩm.
- Validation form.
- Search sản phẩm.
- Delete sản phẩm.

### Block 5: Demo chạy E2E

- Chạy `npm run test:e2e`.
- Nếu cần, mở `npm run test:e2e:ui`.
- Giải thích locator nên ổn định, dễ đọc.

### Block 6: Tổng kết buổi 4

- E2E không thay thế unit/API test.
- Nên dùng để khóa các flow quan trọng nhất.

## Buổi 5: GitHub Actions CI pipeline

### Block 1: CI là gì

- Tự động kiểm tra chất lượng khi push hoặc tạo pull request.
- Mục tiêu là phát hiện lỗi sớm.
- CI giúp đội ngũ merge code tự tin hơn.

### Block 2: Đọc workflow hiện tại

- Trigger `push` và `pull_request`.
- Hai job: `quality-check` và `e2e-test`.
- Các step được sắp theo mức rẻ đến đắt.

### Block 3: Quality check job

- Cài dependency.
- Generate Prisma client.
- Lint.
- Typecheck.
- Unit test.
- API test.

### Block 4: E2E job

- Cài browser Playwright.
- Migrate DB.
- Seed DB.
- Build app.
- Chạy Playwright test.

### Block 5: Demo pipeline fail

- Cố tình đổi một test thành fail.
- Dự đoán job nào fail trước.
- Phân tích log CI.

### Block 6: Tổng kết buổi 5

- CI là tuyến phòng thủ trước khi merge.
- Test local và test CI phải nhất quán.

## Buổi 6: Dùng AI hỗ trợ kiểm thử

### Block 1: Vai trò thật của AI

- AI là trợ lý kỹ thuật.
- AI giúp tăng tốc tìm test case và debug.
- AI không thay thế việc kiểm chứng của kỹ sư.

### Block 2: Dùng AI để sinh test case

- Đưa schema hoặc service vào prompt.
- Yêu cầu AI đề xuất case còn thiếu.
- So sánh với test hiện có.

### Block 3: Dùng AI để debug test fail

- Cung cấp log lỗi.
- Cung cấp file code liên quan.
- Yêu cầu AI nêu nguyên nhân và cách kiểm tra từng giả thuyết.

### Block 4: Dùng AI để review pipeline

- Nhờ AI giải thích workflow.
- Nhờ AI đề xuất tối ưu cache hoặc thứ tự step.
- So sánh tính hợp lý với mục tiêu repo đào tạo.

### Block 5: Sai lầm thường gặp khi dùng AI

- Tin luôn output mà không kiểm tra code thật.
- Prompt quá ngắn, thiếu ngữ cảnh repo.
- Chọn lời giải quá phức tạp cho bài toán dạy học cơ bản.

### Block 6: Tổng kết buổi 6

- AI hữu ích nhất khi người dùng có tiêu chí rõ ràng.
- Repo nhỏ như repo này rất phù hợp để tập dùng AI đúng cách.

## Slide kết thúc khóa học

- Nhìn lại ba tầng test.
- Nhìn lại CI pipeline.
- Nhìn lại các chỗ AI hỗ trợ hiệu quả.
- Gợi ý học viên mở rộng repo sau khóa học.