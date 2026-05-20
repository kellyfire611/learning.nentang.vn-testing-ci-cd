# Rubric chấm bài cho học viên

Tài liệu này dùng để chấm bài theo từng buổi hoặc dùng cho project cuối khóa. Mục tiêu là giữ tiêu chí chấm rõ ràng, công bằng và bám đúng mục tiêu học tập của repo.

## Cách dùng rubric

- Có thể chấm theo từng buổi nếu lớp học có bài nộp hằng tuần.
- Có thể chấm theo project cuối khóa nếu muốn gom toàn bộ yêu cầu vào một lần nộp.
- Nên chấm theo minh chứng: code, test pass, mô tả ngắn, ảnh chụp màn hình hoặc pull request.

## Thang điểm gợi ý

- 0 điểm: chưa làm hoặc làm sai hoàn toàn.
- 1 điểm: có làm nhưng chưa đúng mục tiêu, còn nhiều lỗi.
- 2 điểm: đạt mức tối thiểu, còn thiếu hoặc chưa chắc chắn.
- 3 điểm: đạt tốt, đúng yêu cầu chính.
- 4 điểm: làm tốt, giải thích rõ, có thêm cải tiến hợp lý.

## Phần A: Chấm theo từng buổi

## Buổi 1: Chạy repo và hiểu flow ứng dụng

### Tiêu chí 1: Setup môi trường

- 0: không chạy được repo.
- 1: chạy được một phần nhưng lỗi migrate hoặc seed.
- 2: chạy được app nhưng cần trợ giúp đáng kể.
- 3: chạy được app, migrate, seed ổn định.
- 4: chạy được app và giải thích được vai trò của từng bước setup.

### Tiêu chí 2: Hiểu flow chức năng

- 0: không mô tả được flow.
- 1: mô tả rất mơ hồ.
- 2: mô tả được login hoặc CRUD nhưng còn thiếu.
- 3: mô tả được login, list, create, search, delete.
- 4: mô tả được flow và liên hệ với API, DB, seed data.

### Tiêu chí 3: Thực hành thao tác trên app

- 0: không thao tác được.
- 1: thao tác được một phần nhỏ.
- 2: thao tác được nhưng còn sai hoặc thiếu bước.
- 3: hoàn thành các thao tác bắt buộc.
- 4: hoàn thành tốt và có thêm phần mở rộng hợp lý.

Điểm gợi ý buổi 1: 12 điểm.

## Buổi 2: Validation và unit test

### Tiêu chí 1: Hiểu schema validation

- 0: không giải thích được schema.
- 1: giải thích sai nhiều phần.
- 2: hiểu các trường cơ bản nhưng chưa rõ business rule.
- 3: giải thích đúng phần lớn rule.
- 4: giải thích rõ rule, message lỗi và lý do cần dùng shared schema.

### Tiêu chí 2: Viết thêm unit test

- 0: không viết được test.
- 1: viết test nhưng không chạy được.
- 2: có test mới nhưng assert chưa tốt.
- 3: thêm test đúng yêu cầu và test pass.
- 4: thêm test đúng yêu cầu, tên test rõ, case hợp lý.

### Tiêu chí 3: Giữ repo ổn định sau thay đổi

- 0: làm hỏng test hiện có.
- 1: còn nhiều test fail.
- 2: test pass không ổn định hoặc phải sửa tay nhiều.
- 3: `npm run test:unit` pass ổn định.
- 4: test pass ổn định và học viên giải thích được tại sao test bảo vệ logic này.

Điểm gợi ý buổi 2: 12 điểm.

## Buổi 3: API/service test

### Tiêu chí 1: Hiểu service layer

- 0: không phân biệt được service với route.
- 1: hiểu rất mơ hồ.
- 2: biết tên hàm nhưng chưa giải thích được vai trò.
- 3: giải thích được vì sao test service dễ hơn test HTTP thuần.
- 4: giải thích tốt, có liên hệ với validation và DB test riêng.

### Tiêu chí 2: Bổ sung integration test

- 0: không có test mới.
- 1: có test nhưng không đúng mục tiêu.
- 2: có test mới nhưng còn thiếu assert hoặc setup chưa ổn.
- 3: thêm đúng case yêu cầu và test pass.
- 4: thêm đúng case, sạch, dễ đọc và có reasoning rõ.

### Tiêu chí 3: Dùng test database đúng cách

- 0: test đụng vào DB sai môi trường.
- 1: chưa hiểu vì sao cần DB riêng.
- 2: dùng được DB riêng nhưng chưa giải thích rõ.
- 3: dùng đúng DB test và biết reset trước test.
- 4: giải thích rõ lợi ích của cô lập dữ liệu test trong CI.

Điểm gợi ý buổi 3: 12 điểm.

## Buổi 4: E2E với Playwright

### Tiêu chí 1: Hiểu flow E2E

- 0: không chạy được E2E.
- 1: chạy được nhưng không hiểu test đang kiểm tra gì.
- 2: hiểu sơ bộ các flow.
- 3: giải thích được flow login, create, validation, search, delete.
- 4: giải thích được thêm locator, assert và dữ liệu test tạm thời.

### Tiêu chí 2: Viết thêm E2E test

- 0: không có test mới.
- 1: test mới lỗi hoặc rất mong manh.
- 2: test chạy được nhưng assert chưa tốt.
- 3: test mới đúng yêu cầu và pass.
- 4: test mới ổn định, dễ đọc, locator hợp lý.

### Tiêu chí 3: Giữ suite E2E ổn định

- 0: suite fail sau khi sửa.
- 1: suite rất flaky.
- 2: suite pass nhưng không ổn định.
- 3: `npm run test:e2e` pass ổn định.
- 4: suite pass ổn định và học viên giải thích được vì sao test đó có giá trị cao.

Điểm gợi ý buổi 4: 12 điểm.

## Buổi 5: GitHub Actions CI

### Tiêu chí 1: Đọc hiểu workflow

- 0: không hiểu YAML workflow.
- 1: chỉ đọc được tên job.
- 2: hiểu sơ thứ tự bước.
- 3: mô tả được vai trò từng job và step chính.
- 4: giải thích được vì sao tách quality-check và e2e-test.

### Tiêu chí 2: Phân tích tình huống fail

- 0: không dự đoán được pipeline fail ở đâu.
- 1: dự đoán sai hoàn toàn.
- 2: dự đoán được một phần.
- 3: dự đoán đúng job hoặc step fail.
- 4: dự đoán đúng và giải thích được nguyên nhân theo thứ tự pipeline.

### Tiêu chí 3: Đề xuất cải tiến hợp lý

- 0: không có đề xuất.
- 1: đề xuất không phù hợp repo.
- 2: có đề xuất nhưng chưa rõ lợi ích.
- 3: đề xuất hợp lý và giữ repo dễ dạy.
- 4: đề xuất tốt, cân bằng giữa hiệu năng và tính dễ hiểu.

Điểm gợi ý buổi 5: 12 điểm.

## Buổi 6: Dùng AI hỗ trợ kiểm thử

### Tiêu chí 1: Chất lượng prompt

- 0: prompt quá mơ hồ, không dùng được.
- 1: prompt thiếu nhiều ngữ cảnh.
- 2: prompt dùng được nhưng còn chung chung.
- 3: prompt rõ mục tiêu, có ngữ cảnh repo.
- 4: prompt rõ, ngắn gọn, có tiêu chí đánh giá đầu ra.

### Tiêu chí 2: Chọn lọc output của AI

- 0: chấp nhận output mà không kiểm tra.
- 1: kiểm tra rất sơ sài.
- 2: có kiểm tra nhưng chưa sâu.
- 3: biết chọn đề xuất hợp lý và bỏ đề xuất không phù hợp.
- 4: giải thích rõ vì sao giữ hoặc bỏ từng đề xuất quan trọng.

### Tiêu chí 3: Tư duy kiểm chứng

- 0: không chạy lại test hoặc không kiểm chứng.
- 1: kiểm chứng rất hạn chế.
- 2: có chạy lại test nhưng chưa liên hệ với code thật.
- 3: kiểm chứng bằng code và test thật.
- 4: kiểm chứng tốt và rút ra bài học rõ về giới hạn của AI.

Điểm gợi ý buổi 6: 12 điểm.

## Phần B: Chấm theo project cuối khóa

Nếu muốn gom điểm cuối khóa theo project, có thể dùng khung 100 điểm dưới đây.

### Tiêu chí 1: Chạy được ứng dụng và setup đúng môi trường, 15 điểm

- Migrate, seed, dev server chạy ổn.
- Không phụ thuộc vào chỉnh sửa tay khó lặp lại.

### Tiêu chí 2: Chất lượng validation và unit test, 20 điểm

- Có test cho rule quan trọng.
- Test rõ ràng, đúng mục tiêu.
- Không làm vỡ suite hiện có.

### Tiêu chí 3: Chất lượng API/service test, 20 điểm

- Có đủ case chính và case lỗi quan trọng.
- Dùng DB test riêng đúng cách.
- Không phụ thuộc dữ liệu local ngẫu nhiên.

### Tiêu chí 4: Chất lượng E2E test, 20 điểm

- Flow chọn đúng trọng tâm nghiệp vụ.
- Locator tương đối ổn định.
- Suite chạy pass và không quá mong manh.

### Tiêu chí 5: Hiểu và giải thích CI workflow, 10 điểm

- Đọc được workflow.
- Giải thích đúng job, step và thứ tự ưu tiên.

### Tiêu chí 6: Khả năng dùng AI có kiểm chứng, 15 điểm

- Prompt có ngữ cảnh.
- Có biết chọn lọc đầu ra.
- Có kiểm chứng bằng code và test thật.

## Mẫu xếp loại gợi ý

- 90 đến 100: rất tốt, hiểu đúng bản chất và làm chắc tay.
- 80 đến 89: tốt, đạt mục tiêu khóa học.
- 65 đến 79: đạt, nhưng cần củng cố thêm ở phần test hoặc CI.
- 50 đến 64: mới đạt một phần.
- dưới 50: chưa đạt mục tiêu chính của khóa.

## Lưu ý khi chấm

- Ưu tiên tính đúng và khả năng giải thích hơn là số lượng code viết thêm.
- Nếu học viên dùng AI, nên chấm cả chất lượng kiểm chứng chứ không chỉ nhìn kết quả cuối.
- Với lớp mới học, nên xem rubric như công cụ phản hồi, không chỉ là công cụ cho điểm.