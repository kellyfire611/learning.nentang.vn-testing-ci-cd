# Bài tập học viên theo từng buổi

Tài liệu này tách riêng với roadmap giảng viên để có thể gửi trực tiếp cho học viên. Mỗi buổi có mục tiêu, yêu cầu bắt buộc, phần mở rộng và đầu ra mong đợi.

Tài liệu đi kèm:

- [docs/grading-rubric.md](docs/grading-rubric.md): rubric chấm bài gợi ý cho từng buổi và project cuối khóa.

## Cách làm bài

- Ưu tiên làm xong phần bắt buộc trước.
- Có thể làm trực tiếp trên branch riêng.
- Sau khi làm xong, học viên nên chạy lại test liên quan trước khi nộp.

## Buổi 1: Làm quen repo và flow ứng dụng

### Mục tiêu

- Chạy được ứng dụng local.
- Hiểu luồng login và CRUD sản phẩm.

### Bài tập bắt buộc

1. Clone repo và chạy được ứng dụng local.
2. Seed lại database thành công.
3. Đăng nhập bằng tài khoản demo.
4. Tạo một sản phẩm mới từ giao diện.
5. Tìm sản phẩm vừa tạo bằng tên hoặc SKU.

### Bài tập mở rộng

1. Thay đổi một sản phẩm trong `prisma/seed.ts` rồi seed lại.
2. Chụp màn hình trang `/products` sau khi đã thêm sản phẩm mới.

### Đầu ra mong đợi

- Ảnh màn hình app chạy local.
- Danh sách lệnh đã chạy.

## Buổi 2: Validation và unit test

### Mục tiêu

- Hiểu schema validation.
- Chạy được unit test.

### Bài tập bắt buộc

1. Đọc `lib/validations/product.schema.ts` và mô tả ngắn ý nghĩa của từng trường.
2. Chạy `npm run test:unit`.
3. Thêm một test mới cho trường `sku` dưới 3 ký tự.
4. Thêm một test mới cho `description` quá dài.

### Bài tập mở rộng

1. Tạo thêm một helper nhỏ mới trong `lib/` và viết unit test cho helper đó.
2. Đổi message lỗi của một rule rồi cập nhật test cho phù hợp.

### Đầu ra mong đợi

- Test mới được thêm.
- `npm run test:unit` vẫn pass.

## Buổi 3: API/service test

### Mục tiêu

- Hiểu service layer.
- Viết thêm integration test cho CRUD.

### Bài tập bắt buộc

1. Chạy `npm run test:api`.
2. Thêm test cho `getProductById` với ID không tồn tại.
3. Thêm test search theo SKU.
4. Thêm test update bị trùng SKU với sản phẩm khác.

### Bài tập mở rộng

1. Thêm test delete cho trường hợp xóa ID không tồn tại.
2. Viết ngắn 3 đến 5 câu giải thích vì sao test API/service dùng database riêng.

### Đầu ra mong đợi

- File test có thêm case mới.
- `npm run test:api` vẫn pass.

## Buổi 4: E2E với Playwright

### Mục tiêu

- Chạy được E2E test.
- Hiểu cách viết locator và assert theo flow người dùng.

### Bài tập bắt buộc

1. Chạy `npm run test:e2e`.
2. Thêm một test E2E cho flow sửa sản phẩm.
3. Thêm một assert kiểm tra thông báo thành công sau khi sửa.

### Bài tập mở rộng

1. Thêm test logout.
2. Cải thiện locator ở một đoạn test hiện có để ổn định hơn.

### Đầu ra mong đợi

- Có thêm ít nhất một file test hoặc một test case mới.
- `npm run test:e2e` vẫn pass.

## Buổi 5: GitHub Actions CI

### Mục tiêu

- Đọc được workflow.
- Hiểu thứ tự job và step.

### Bài tập bắt buộc

1. Mở `.github/workflows/ci.yml` và mô tả ngắn vai trò của 2 job.
2. Chỉ ra step nào đang chạy unit test, step nào chạy API test, step nào chạy E2E test.
3. Cố tình làm một unit test fail và dự đoán điều gì sẽ xảy ra trên pipeline.

### Bài tập mở rộng

1. Đề xuất một cách tối ưu pipeline mà không làm repo khó dạy hơn.
2. Nếu dùng GitHub thật, tạo pull request demo và quan sát kết quả CI.

### Đầu ra mong đợi

- Một đoạn mô tả ngắn về workflow.
- Nếu có chỉnh sửa code thử nghiệm, cần hoàn nguyên để repo quay lại trạng thái pass.

## Buổi 6: Dùng AI hỗ trợ kiểm thử

### Mục tiêu

- Biết dùng AI để đề xuất test case và debug lỗi.
- Biết kiểm chứng output của AI.

### Bài tập bắt buộc

1. Dùng AI để đề xuất thêm 5 test case còn thiếu cho product service hoặc Playwright flow.
2. Chọn 2 đề xuất hợp lý nhất và giải thích vì sao.
3. Dùng AI để phân tích một lỗi test giả lập.
4. Viết ngắn 5 đến 7 câu: khi nào nên tin AI, khi nào phải kiểm tra lại bằng code và test thật.

### Bài tập mở rộng

1. Nhờ AI đề xuất tối ưu workflow CI.
2. Nhờ AI viết nháp cho một test mới, sau đó tự review và chỉnh lại trước khi dùng.

### Đầu ra mong đợi

- Danh sách prompt đã dùng.
- Tóm tắt ngắn những đề xuất nào của AI hữu ích, những đề xuất nào chưa phù hợp.

## Tiêu chí chấm tham khảo

- Chạy được repo và test liên quan.
- Hiểu đúng mục tiêu từng tầng test.
- Sửa hoặc viết test theo yêu cầu mà không làm hỏng flow có sẵn.
- Biết giải thích lựa chọn của mình, không chỉ chép theo AI.

## Gợi ý cách nộp bài

- Nộp link branch hoặc file diff.
- Kèm ảnh chụp màn hình nếu bài yêu cầu demo UI.
- Ghi rõ các lệnh đã chạy và kết quả test cuối cùng.