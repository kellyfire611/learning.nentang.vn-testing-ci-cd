# Speaker notes chi tiết theo từng block

Tài liệu này dành cho giảng viên. Mục tiêu là biến [docs/slide-outline.md](docs/slide-outline.md) thành ghi chú nói thực tế hơn khi lên lớp. Mỗi block dưới đây tương ứng khoảng 10 đến 15 phút, có phần ý chính cần nói, ví dụ minh họa, câu hỏi gợi mở và lưu ý khi demo.

## Cách dùng speaker notes

- Không cần đọc nguyên văn, chỉ dùng như khung nói.
- Nên mở sẵn file code liên quan trước mỗi block để giảm thời gian chuyển màn hình.
- Nếu lớp chậm, bỏ bớt phần mở rộng và giữ chắc phần mục tiêu cốt lõi.

## Buổi 1: Làm quen repo và flow ứng dụng

### Block 1: Mục tiêu khóa học

Ý chính cần nói:

- Repo này không cố xây một kiến trúc lớn mà cố giữ vừa đủ để học test và CI/CD.
- Học viên cần nhìn thấy toàn bộ vòng đời: viết code, chạy app, viết test, để pipeline kiểm tra tự động.
- Đây là repo phù hợp để học tư duy kiểm thử theo từng tầng.

Ví dụ minh họa:

- Chỉ ra nhanh ba tầng test đang có trong repo: unit, API/service, E2E.

Câu hỏi gợi mở:

- Khi một form bị lỗi validation, mình nên bắt lỗi ở đâu trước: UI, API hay E2E?

Lưu ý giảng dạy:

- Tránh sa đà vào lịch sử framework hoặc theory CI/CD quá dài ở block đầu.

### Block 2: Tổng quan ứng dụng demo

Ý chính cần nói:

- Ứng dụng là quản lý sản phẩm, đủ đơn giản để ai cũng hiểu nghiệp vụ.
- Login chỉ là giả lập để phục vụ demo flow và E2E test.
- Mọi lựa chọn công nghệ đều hướng tới dễ setup và dễ giải thích.

Ví dụ minh họa:

- Nói rõ tài khoản demo `admin@example.com / 123456`.
- Chỉ ra các màn hình: login, danh sách, tạo, sửa.

Câu hỏi gợi mở:

- Vì sao repo đào tạo lại nên dùng domain đơn giản như quản lý sản phẩm?

Lưu ý giảng dạy:

- Nhấn mạnh đơn giản không có nghĩa là sơ sài; vẫn có đủ vấn đề thực tế để dạy.

### Block 3: Cấu trúc repo

Ý chính cần nói:

- `app` là nơi chứa page và route handler theo App Router.
- `components` là phần UI tái sử dụng.
- `lib` là phần logic chia sẻ: schema, service, helper.
- `prisma` chứa định nghĩa dữ liệu và seed.
- `tests` tách rõ ba nhóm để học viên đỡ rối.

Ví dụ minh họa:

- Mở cây thư mục và chỉ nhanh từng vùng trách nhiệm.

Câu hỏi gợi mở:

- Nếu nhét hết code vào `app`, việc viết test có khó hơn không?

Lưu ý giảng dạy:

- Chỉ giải thích đúng phần repo đang dùng, tránh lan sang kiến trúc enterprise.

### Block 4: Chạy ứng dụng local

Ý chính cần nói:

- Đây là block giúp cả lớp vào cùng trạng thái làm việc.
- `.env`, migration và seed là ba bước nền trước khi nói về test.
- Nếu môi trường local không thống nhất thì các buổi sau sẽ rất dễ lỗi dây chuyền.

Ví dụ minh họa:

- Chạy lần lượt `npm install`, `cp .env.example .env`, `npm run db:migrate`, `npm run db:seed`, `npm run dev`.

Câu hỏi gợi mở:

- Nếu quên seed database thì giao diện sẽ khác gì?

Lưu ý giảng dạy:

- Nên chuẩn bị sẵn một máy đã chạy ổn để phòng lúc demo trực tiếp gặp lỗi mạng hoặc cài đặt.

### Block 5: Demo flow người dùng

Ý chính cần nói:

- Đây là lúc cho học viên thấy sản phẩm cuối cùng trước khi đào sâu vào code.
- Flow người dùng là nền để sau này hiểu E2E test đang mô phỏng cái gì.

Ví dụ minh họa:

- Login sai để thấy thông báo lỗi.
- Login đúng để vào danh sách sản phẩm.
- Tạo một sản phẩm mới.
- Tìm kiếm sản phẩm vừa tạo.
- Xóa sản phẩm.

Câu hỏi gợi mở:

- Trong flow vừa demo, bước nào dễ phát sinh bug nhất?

Lưu ý giảng dạy:

- Nên dùng một sản phẩm tên riêng để học viên theo dõi xuyên suốt buổi.

### Block 6: Kết nối giữa UI, API và DB

Ý chính cần nói:

- Form phía UI không làm việc trực tiếp với database.
- API route là lớp giao tiếp HTTP.
- Service là nơi giữ logic nghiệp vụ.
- Prisma là cầu nối với SQLite.

Ví dụ minh họa:

- Đi từ form tạo sản phẩm đến route rồi xuống service và Prisma.

Câu hỏi gợi mở:

- Nếu sau này đổi từ SQLite sang PostgreSQL, lớp nào sẽ chịu ảnh hưởng nhiều nhất?

Lưu ý giảng dạy:

- Đây là block phù hợp để gieo nền cho các buổi test sau, không cần phân tích quá sâu implementation chi tiết.

## Buổi 2: Validation và unit test

### Block 1: Vì sao cần validation

Ý chính cần nói:

- Mọi dữ liệu người dùng nhập vào đều có thể sai hoặc thiếu.
- Validation giúp thông báo lỗi rõ, tránh dữ liệu bẩn đi vào DB.
- Dùng chung schema giữa frontend và backend giúp giảm sai lệch logic.

Ví dụ minh họa:

- Nhập tên quá ngắn hoặc để trống giá rồi submit form.

Câu hỏi gợi mở:

- Nếu chỉ validate ở frontend mà không validate ở backend thì có đủ không?

Lưu ý giảng dạy:

- Nhấn mạnh validation là bảo vệ nghiệp vụ, không chỉ là “đẹp UX”.

### Block 2: Đọc product schema

Ý chính cần nói:

- Schema là bản mô tả hợp đồng dữ liệu cho sản phẩm.
- Mỗi rule tương ứng một business rule đơn giản.
- Chính vì schema rõ nên unit test rất dễ viết.

Ví dụ minh họa:

- Đi lần lượt qua `name`, `sku`, `price`, `stock`, `status`, `description`.

Câu hỏi gợi mở:

- Rule nào ở đây là rule kỹ thuật, rule nào là rule nghiệp vụ?

Lưu ý giảng dạy:

- Đừng biến block này thành lecture về toàn bộ Zod API; chỉ bám sát file của repo.

### Block 3: Unit test là gì

Ý chính cần nói:

- Unit test kiểm tra logic nhỏ, chạy nhanh, ít phụ thuộc.
- Khi unit test fail, thường dễ truy ra nguyên nhân hơn E2E.
- Unit test phù hợp để khóa validation và helper.

Ví dụ minh họa:

- So sánh unit test schema với một E2E test: cùng bắt lỗi nhưng chi phí khác nhau.

Câu hỏi gợi mở:

- Khi đổi message lỗi của schema, test nào nên fail đầu tiên?

Lưu ý giảng dạy:

- Giúp học viên hiểu “nhanh và nhỏ” là điểm mạnh, không phải là giới hạn.

### Block 4: Demo test validation

Ý chính cần nói:

- Chạy test để chứng minh rule đang được bảo vệ tự động.
- Nếu schema bị sửa sai, test sẽ báo ngay.

Ví dụ minh họa:

- Chạy `npm run test:unit`.
- Tạm chỉnh một rule rồi chạy lại để thấy test fail.

Câu hỏi gợi mở:

- Nếu không có test này, bug sẽ bị phát hiện ở giai đoạn nào muộn hơn?

Lưu ý giảng dạy:

- Chỉ thay đổi nhỏ và dễ hoàn nguyên để tránh mất nhịp bài giảng.

### Block 5: Helper test

Ý chính cần nói:

- Helper nhỏ như format tiền vẫn đáng test nếu được dùng nhiều nơi.
- Không nên chỉ chăm chăm test component hoặc API.

Ví dụ minh họa:

- Mở `formatCurrency` và test tương ứng.

Câu hỏi gợi mở:

- Một helper đơn giản đến mức nào thì không cần test?

Lưu ý giảng dạy:

- Đây là chỗ tốt để nói về chi phí và lợi ích của test.

### Block 6: Tổng kết buổi 2

Ý chính cần nói:

- Validation rõ thì test dễ.
- Unit test là điểm khởi đầu tốt nhất cho người mới.
- Viết test nhỏ trước giúp tự tin hơn khi chạm vào code lớn.

Lưu ý giảng dạy:

- Có thể kết thúc buổi bằng một mini challenge thêm 1 test case mới.

## Buổi 3: API/service test cho CRUD

### Block 1: Vì sao tách service layer

Ý chính cần nói:

- Service layer giúp logic nghiệp vụ không bị dính chặt vào HTTP.
- Khi cần test CRUD, ta test service sẽ rẻ và rõ hơn test browser.

Ví dụ minh họa:

- Chỉ ra route handler khá mỏng, còn logic chính nằm ở service.

Câu hỏi gợi mở:

- Nếu toàn bộ logic nằm hết trong route handler thì test có bất tiện gì?

### Block 2: Đọc product service

Ý chính cần nói:

- Mỗi hàm service tương ứng một thao tác CRUD hoặc truy vấn.
- Tên hàm rõ giúp test cũng rõ hơn.

Ví dụ minh họa:

- Đi qua `createProduct`, `updateProduct`, `deleteProduct`.

Câu hỏi gợi mở:

- Hàm nào dễ phát sinh bug nhất khi có thay đổi business rule?

### Block 3: Validation và business rule trong service

Ý chính cần nói:

- Service không chỉ gọi DB mà còn bảo vệ rule như duplicate SKU.
- Error được chuẩn hóa giúp route trả response thống nhất.

Ví dụ minh họa:

- Chỉ ra chỗ validate schema và chỗ check trùng SKU.

Câu hỏi gợi mở:

- Duplicate SKU nên bắt ở DB, ở service, hay ở cả hai?

### Block 4: Demo API/service test

Ý chính cần nói:

- Đây là integration test vì đã đụng đến DB thật của môi trường test.
- Nó thực tế hơn unit test nhưng vẫn rẻ hơn E2E.

Ví dụ minh họa:

- Chạy `npm run test:api`.
- Chỉ ra `.env.test` và reset DB trước test.

Câu hỏi gợi mở:

- Vì sao không dùng chung DB local hàng ngày để chạy API test?

### Block 5: Các tình huống lỗi cần kiểm tra

Ý chính cần nói:

- Test tốt không chỉ kiểm tra case đẹp.
- Case lỗi mới là nơi business rule hay bị bỏ quên.

Ví dụ minh họa:

- Thiếu name.
- SKU trùng.
- ID không tồn tại.
- Search không ra dữ liệu.

Câu hỏi gợi mở:

- Với CRUD, case lỗi nào nên viết trước nếu thời gian ít?

### Block 6: Tổng kết buổi 3

Ý chính cần nói:

- Service test là tầng rất đáng đầu tư.
- Nó giúp khóa logic quan trọng mà không tốn quá nhiều chi phí chạy test.

## Buổi 4: E2E với Playwright

### Block 1: E2E test là gì

Ý chính cần nói:

- E2E mô phỏng góc nhìn người dùng thật.
- Nó trả lời câu hỏi “toàn bộ flow có chạy được không”.
- Vì chạy chậm hơn nên không nên biến mọi thứ thành E2E.

Ví dụ minh họa:

- So sánh một unit test validation với một E2E test submit form.

Câu hỏi gợi mở:

- Case nào chỉ E2E mới cho mình đủ tự tin?

### Block 2: Đọc Playwright config

Ý chính cần nói:

- Config quyết định test chạy ở đâu, bằng browser nào và khởi động app ra sao.
- Đây là chỗ rất quan trọng khi đưa test lên CI.

Ví dụ minh họa:

- Giải thích `baseURL`, `webServer`, `projects`.

Câu hỏi gợi mở:

- Nếu `webServer` không khởi động được thì E2E có fail theo kiểu nào?

### Block 3: Đọc login spec

Ý chính cần nói:

- Login spec là ví dụ ngắn, dễ hiểu nhất cho người mới.
- Có cả case fail và case success.

Ví dụ minh họa:

- Chỉ ra locator và assert URL sau khi login.

Câu hỏi gợi mở:

- Vì sao test login fail cũng quan trọng như login success?

### Block 4: Đọc products spec

Ý chính cần nói:

- Đây là spec giàu tình huống hơn: list, create, validation, search, delete.
- Nó minh họa rất rõ cách kết hợp nhiều thao tác người dùng trong một suite.

Ví dụ minh họa:

- Chỉ ra cách tạo data tạm bằng timestamp trong test create/delete.

Câu hỏi gợi mở:

- Khi nào nên tách một spec dài thành nhiều file nhỏ hơn?

### Block 5: Demo chạy E2E

Ý chính cần nói:

- Khi E2E chạy, thực chất đang đi qua đủ UI, API và DB.
- Đây là test đắt nhất nhưng thuyết phục nhất với góc nhìn người dùng.

Ví dụ minh họa:

- Chạy `npm run test:e2e`.
- Nếu còn thời gian, mở `npm run test:e2e:ui`.

Câu hỏi gợi mở:

- Nếu chỉ được giữ lại 3 E2E test, bạn sẽ giữ flow nào?

### Block 6: Tổng kết buổi 4

Ý chính cần nói:

- E2E là lớp kiểm tra cuối cùng, không phải lớp duy nhất.
- Muốn pipeline nhanh, phải chọn đúng số lượng E2E cần thiết.

## Buổi 5: GitHub Actions CI pipeline

### Block 1: CI là gì

Ý chính cần nói:

- CI là tự động hóa việc kiểm tra chất lượng mỗi khi code thay đổi.
- Nó giúp phát hiện lỗi sớm trước khi merge vào nhánh chính.

Ví dụ minh họa:

- Nói lại chuỗi local: lint, typecheck, test, build và CI làm lại những bước này tự động.

Câu hỏi gợi mở:

- Vì sao “máy em chạy được” vẫn chưa đủ để merge code?

### Block 2: Đọc workflow hiện tại

Ý chính cần nói:

- Workflow này đủ nhỏ để người mới đọc được, nhưng vẫn đủ thực tế.
- Hai job được tách theo chi phí và mục tiêu.

Ví dụ minh họa:

- Mở `.github/workflows/ci.yml` và đi từ trên xuống.

Câu hỏi gợi mở:

- Vì sao không nhét hết mọi thứ vào một job duy nhất?

### Block 3: Quality check job

Ý chính cần nói:

- Đây là lớp lọc rẻ hơn và nhanh hơn E2E.
- Nếu lint hoặc typecheck fail thì không nên tốn thời gian chạy E2E nữa.

Ví dụ minh họa:

- Đi qua từng step: install, generate, lint, typecheck, unit, API.

Câu hỏi gợi mở:

- Step nào rẻ nhất nhưng bắt được lỗi sớm nhất?

### Block 4: E2E job

Ý chính cần nói:

- E2E job đắt hơn vì cần browser, DB chuẩn bị và build app.
- Chỉ nên chạy sau khi quality-check đã qua.

Ví dụ minh họa:

- Chỉ ra thứ tự install browser, migrate, seed, build, test.

Câu hỏi gợi mở:

- Nếu bỏ bước seed thì E2E nào có thể fail?

### Block 5: Demo pipeline fail

Ý chính cần nói:

- Mục tiêu của demo fail là giúp học viên học cách đọc log, không chỉ nhìn dấu đỏ.

Ví dụ minh họa:

- Cố tình làm fail một unit test rồi dự đoán job fail.

Câu hỏi gợi mở:

- Làm sao biết lỗi nằm ở code, ở môi trường hay ở workflow?

### Block 6: Tổng kết buổi 5

Ý chính cần nói:

- Pipeline tốt không cần quá cầu kỳ; chỉ cần đúng thứ tự và đúng mục tiêu.
- Repo đào tạo nên ưu tiên pipeline dễ đọc hơn là tối ưu quá mức.

## Buổi 6: Dùng AI hỗ trợ kiểm thử

### Block 1: Vai trò thật của AI

Ý chính cần nói:

- AI mạnh ở việc gợi ý, tổng hợp, mở rộng ý tưởng.
- AI yếu ở chỗ có thể tự tin nhưng sai ngữ cảnh repo.
- Người kỹ sư vẫn là người chịu trách nhiệm cuối cùng.

Ví dụ minh họa:

- Nêu một ví dụ AI đề xuất hợp lý nhưng quá phức tạp với repo này.

Câu hỏi gợi mở:

- Khi nào nên dùng AI, khi nào nên tự đọc code trước?

### Block 2: Dùng AI để sinh test case

Ý chính cần nói:

- Muốn AI gợi ý tốt thì phải đưa đủ ngữ cảnh: schema, service, test hiện có.
- Đầu ra tốt nhất thường là danh sách scenario, không phải code hoàn chỉnh ngay.

Ví dụ minh họa:

- Dùng prompt xin thêm case cho product service.

Câu hỏi gợi mở:

- Làm sao nhận ra đề xuất nào của AI đáng viết trước?

### Block 3: Dùng AI để debug test fail

Ý chính cần nói:

- AI có thể giúp đưa ra giả thuyết nhanh.
- Nhưng log, code và test thật mới là bằng chứng chính.

Ví dụ minh họa:

- Đưa một log fail giả lập và yêu cầu AI nêu 3 nguyên nhân khả dĩ.

Câu hỏi gợi mở:

- Một prompt debug tốt nên có những gì?

### Block 4: Dùng AI để review pipeline

Ý chính cần nói:

- AI giúp giải thích workflow và đề xuất tối ưu.
- Tuy nhiên phải cân đối giữa tối ưu và độ dễ dạy của repo.

Ví dụ minh họa:

- Hỏi AI xem có nên tách thêm job hay cache gì không.

Câu hỏi gợi mở:

- Vì sao lời giải “xịn hơn” chưa chắc phù hợp hơn cho repo đào tạo?

### Block 5: Sai lầm thường gặp khi dùng AI

Ý chính cần nói:

- Prompt quá mơ hồ.
- Tin output mà không chạy test lại.
- Chọn giải pháp over-engineering.

Ví dụ minh họa:

- Nêu một prompt xấu và một prompt tốt cho cùng bài toán.

Câu hỏi gợi mở:

- Nếu AI viết test pass nhưng bỏ sót case quan trọng thì mình phát hiện bằng cách nào?

### Block 6: Tổng kết buổi 6

Ý chính cần nói:

- AI tốt nhất khi được dùng như trợ lý tăng tốc tư duy.
- Người học nên rèn kỹ năng đặt prompt và kỹ năng kiểm chứng song song.

## Ghi chú kết thúc khóa học

- Nhắc lại ba tầng test và vai trò từng tầng.
- Nhắc lại CI là nơi kiểm tra tự động trước khi merge.
- Nhắc lại AI chỉ hữu ích khi có ngữ cảnh và tiêu chí rõ.
- Gợi ý học viên tự mở rộng repo sau khóa học như thêm update E2E, coverage report hoặc auth thật.