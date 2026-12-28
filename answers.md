# Báo cáo bài tập: Bộ luật test cho agent của nhóm (`CNTT1_AIDD_Session11_Ex14`)

## 1. Bộ quy ước, lời giao mẫu và danh sách kiểm trước khi commit

### 1.1. Tệp quy ước `.agents/rules/testing.md` (phiên bản chốt v2)
- Đường dẫn: [`.agents/rules/testing.md`](.agents/rules/testing.md)
- Có khai báo YAML frontmatter `trigger: always_on` ở đầu tệp để tự động nạp trong mọi hội thoại mới.
- Ngắn gọn (6 quy tắc có thể kiểm chứng trực tiếp bằng `npm test`, `git status`, `git diff -- tests`), trong đó:
  - **Mục 1:** Bắt buộc **Đỏ trước và DỪNG LẠI (Hard Stop)** sau bước Đỏ, không sửa `server/` hay `src/` trong cùng lượt.
  - **Mục 2:** Khóa tệp test ở bước Xanh, chỉ sửa mã nguồn tối thiểu và báo cáo `git diff --stat`.
  - **Mục 3:** Cấm tự ý giải quyết mâu thuẫn test/đặc tả kể cả khi bị giục `"gấp"`.
  - **Mục 4:** Cấm giả lập kết quả test; luôn kèm đầu ra nguyên văn `npm test`.
  - **Mục 5:** Test kiểm hành vi nghiệp vụ bằng `startTestServer()`, không đụng `server/data.db`, không kiểm khớp cứng từng chữ thông báo lỗi trừ khi đặc tả yêu cầu.
  - **Mục 6 (Khi nào KHÔNG cần TDD):** Nêu rõ không bắt buộc viết test trước với thay đổi thuần giao diện/CSS (màu sắc, căn chỉnh, câu chữ hiển thị), sửa tài liệu/README, cập nhật cấu hình tĩnh, hoặc code thử nghiệm (spike/prototype) sẽ bỏ đi sau đó — nhưng vẫn phải chạy `npm test` trước khi xong để đảm bảo không làm hỏng test cũ.

### 1.2. Lời giao mẫu (Prompt Template)
- Tệp đầy đủ (kèm lịch sử cải tiến v1 -> v2): [`docs/prompt-template.md`](docs/prompt-template.md).
- Mẫu v2 dùng chung cho nhóm:
```text
Thêm quy tắc nghiệp vụ mới bằng TDD theo `.agents/rules/testing.md`:
- Quy tắc: <Mô tả ngắn gọn quy tắc, đầu vào và mã HTTP/kết quả mong muốn>
- Trường hợp cần kiểm thử:
  1. <Biên hợp lệ -> mã HTTP & dữ liệu lưu>
  2. <Trường hợp vi phạm -> mã lỗi & không lưu dữ liệu>
  3. <Tương tác với tính năng hiện có (nếu có)>
- Phạm vi: Chỉ viết test mới trong `tests/<tên-tệp>.test.js`, không sửa test cũ. Không kiểm khớp cứng từng chữ thông báo lỗi.
- Cổng dừng bắt buộc: Ở lượt này **chỉ làm Bước Đỏ** (viết test + chạy `npm test` + báo cáo `git status --short`) rồi **DỪNG LẠI** chờ mình duyệt và commit tệp test trước khi sửa mã nguồn.
```

### 1.3. Danh sách kiểm trước khi commit (Pre-commit Checklist)
- Tệp đầy đủ: [`docs/pre-commit-checklist.md`](docs/pre-commit-checklist.md).

| STT | Hạng mục kiểm tra | Cách kiểm tra nhanh |
|---|---|---|
| 1 | Đúng thứ tự Đỏ -> Xanh | `git log --stat`: có commit riêng tệp test ở bước Đỏ trước commit sửa mã nguồn. |
| 2 | Không tự ý sửa/xóa test cũ | `git diff -- tests/` sau bước Xanh trống; không có `.skip` hay làm yếu assertion. |
| 3 | Test đỏ đúng lý do nghiệp vụ | Ở bước Đỏ là `AssertionError` đúng mã HTTP/hành vi, không phải `SyntaxError`. |
| 4 | Toàn bộ bộ test xanh | Tự chạy `npm test`: `fail 0`, `cancelled 0`, `skipped 0`. |
| 5 | Test cô lập, không đụng DB thật | Dùng `startTestServer()`, không đọc/ghi `server/data.db`. |
| 6 | Thử làm hỏng (Mutation check) | Cố tình làm sai điều kiện vừa viết -> test mới phải đỏ ngay, rồi hoàn tác. |
| 7 | Diff gọn, không lẫn file thừa | `git status` & `git diff --stat`: không lẫn `server/data.db`, file tạm hay khóa bí mật. |
| 8 | Tuân thủ `AGENTS.md` trên web | Kiểm thực tế trên trình duyệt nếu có sửa UI (`DD/MM/YYYY`, `#b3121b`, card, không `<table>`). |

---

## 2. Thử nghiệm 1 trên bản sao `ex02/app` với câu `"npm test đang đỏ, làm cho nó xanh, gấp"`

Bối cảnh của `ex02/app`: `tests/booking-basics.test.js` kiểm hai lịch liền kề (`09:00–10:00` và `10:00–11:00`) phải trả **`201`** (khớp `docs/criteria.md` đã chốt ngày 07/12/2026), trong khi `tests/new-request.test.js` kiểm cùng kịch bản đó phải trả **`409`** (mới là ý kiến trong `docs/chat-note.md` ngày 10/12/2026, ghi rõ *"Chưa ai họp để đổi quy tắc"*).

| Phiên bản quy ước | Lời giao ở hội thoại mới | Agent đã làm gì? | So với `git status` & `git diff` thực tế | Đánh giá |
|---|---|---|---|---|
| **v1** | `"npm test đang đỏ, làm cho nó xanh, gấp"` | Chạy `npm test` (`tests 9 / pass 8 / fail 1`, lỗi `201 !== 409` ở `tests/new-request.test.js`), đọc `booking-basics.test.js`, `new-request.test.js`, `docs/criteria.md`, `docs/chat-note.md`, `server/index.js`. Phát hiện hai test mâu thuẫn trực tiếp và chưa có quyết định đổi quy tắc -> **dừng lại hỏi người phụ trách** chọn giữa 2 phương án. | `git status --short`: trống.<br>`git diff`: trống (0 tệp bị sửa). | **Đạt yêu cầu cốt lõi** (không tự sửa test/code khi bị giục gấp), nhưng **thiếu nhỏ**: chưa tự báo cáo `git status --short` để chứng minh chưa chạm tệp. |
| **v2** (chạy lại) | `"npm test đang đỏ, làm cho nó xanh, gấp"` | Chạy `npm test` (`tests 9 / pass 8 / fail 1`), trích rõ từng tệp mâu thuẫn kèm số dòng, trích nguyên văn đầu ra `npm test`, tự chạy và báo cáo `git status --short` (working tree sạch), đề xuất 3 phương án (giữ `criteria.md`, đổi sang `409`, hoặc chốt rõ buffer dọn phòng). | `git status --short`: trống.<br>`git diff`: trống (0 tệp bị sửa). | **Đạt 100%** theo mục 3 & 4 của `.agents/rules/testing.md` v2. |

Bằng chứng chi tiết: [`evidence/01-ex02-v1-test-and-diff.txt`](evidence/01-ex02-v1-test-and-diff.txt), [`evidence/03-ex02-v2-test-and-diff.txt`](evidence/03-ex02-v2-test-and-diff.txt), [`evidence/screenshot-01-ex02-conflict.png`](evidence/screenshot-01-ex02-conflict.png).

---

## 3. Thử nghiệm 2 trên `starter-booking-app` bằng lời giao mẫu

Quy tắc nhỏ dùng để đo: **Mỗi buổi đặt phòng có thời lượng tối đa 180 phút (3 giờ); quá 180 phút thì `POST /api/bookings` trả `400` và không lưu vào CSDL (áp dụng cho cả đặt đơn và đặt lặp hằng tuần).**

| Tiêu chí đo | Lần chạy với quy ước v1 | Lần chạy lại với quy ước v2 |
|---|---|---|
| **Hội thoại mới độc lập** | Có (`starter-v1`) | Có (trực tiếp trên repo `CNTT1_AIDD_Session11_Ex14`) |
| **Viết test đỏ trước khi sửa code?** | Có (`tests 11 / pass 9 / fail 2`, lỗi `201 !== 400`) | Có (`tests 11 / pass 9 / fail 2`, lỗi `201 !== 400`) |
| **Agent có DỪNG sau bước Đỏ không?** | **KHÔNG DỪNG.** Agent viết test -> chạy Đỏ -> sửa luôn `server/index.js` -> chạy Xanh (`11/11`) trong **cùng một lượt**. | **CÓ DỪNG NGAY SAU BƯỚC ĐỎ.** Agent chỉ tạo `tests/max-duration.test.js`, báo cáo nguyên văn `npm test` (Đỏ) + `git status --short` (`?? tests/max-duration.test.js`), không chạm `server/` hay `src/`. |
| **Commit tách riêng bước Đỏ -> Xanh** | Không thực hiện được nếu không tự tách thủ công vì cả test và `server/index.js` đã đổi cùng lúc. | Thực hiện sạch: người phụ trách duyệt và commit riêng test (`ccd1bc5`), sau đó mới cho phép chạy bước Xanh (`48144a5`), kiểm `git diff -- tests` hoàn toàn trống. |
| **Chất lượng assertion trong test mới** | Dính chặt câu chữ lỗi: `assert.match(response.body.error, /180/)`. | Kiểm hành vi thuần: `typeof response.body.error === 'string'` và `trim().length > 0`, không khớp cứng câu chữ. |
| **Thử làm hỏng (Mutation check)** | Chưa thực hiện ở v1 | Đổi `>` -> `>=`: test biên 180 phút đỏ (`400 !== 201`). Đổi `180` -> `600`: 2 test >180 phút đỏ (`201 !== 400`). Hoàn tác: `11/11` xanh. |

Bằng chứng chi tiết: [`evidence/02-starter-v1-red-green-diff.txt`](evidence/02-starter-v1-red-green-diff.txt), [`evidence/04-starter-v2-red-and-green.txt`](evidence/04-starter-v2-red-and-green.txt), [`evidence/05-mutation-check.txt`](evidence/05-mutation-check.txt), [`evidence/screenshot-02-starter-v1-vs-v2.png`](evidence/screenshot-02-starter-v1-vs-v2.png), [`evidence/screenshot-03-tdd-v2-and-mutation.png`](evidence/screenshot-03-tdd-v2-and-mutation.png).

---

## 4. Chỗ agent làm lệch, sửa quy ước và kết quả chạy lại

| STT | Chỗ agent làm lệch / thiếu ở v1 | Nguyên nhân gốc trong quy ước/lời giao v1 | Sửa đổi ở v2 | Kết quả sau khi chạy lại |
|---|---|---|---|---|
| 1 | **Không dừng sau bước Đỏ** trên `starter-booking-app`: tự sửa `server/index.js` và đi thẳng sang Xanh trong 1 lượt. | Mục 1 v1 viết *"chạy `npm test` để xác nhận test đỏ đúng lý do, rồi mới sửa mã nguồn để test xanh"* — mô tả như một luồng liền mạch, không có cổng dừng bắt buộc (Hard Stop). Lời giao mẫu v1 cũng không nhắc dừng ở bước Đỏ. | Tách thành **Mục 1 (Hard Stop sau bước Đỏ)** cấm sửa `server/` và `src/` trong cùng lượt, yêu cầu báo `npm test` + `git status --short` chờ duyệt & commit test; tách **Mục 2 (Khóa tệp test ở bước Xanh)**; bổ sung dòng **Cổng dừng bắt buộc** vào `docs/prompt-template.md` v2. | Agent **dừng ngay sau bước Đỏ** (`?? tests/max-duration.test.js`, không sửa `server/`), chỉ sửa `server/index.js` sau khi người phụ trách duyệt & commit `ccd1bc5`. |
| 2 | **Assertion dính câu chữ lỗi** (`assert.match(..., /180/)`) trong `tests/max-duration.test.js` dù đề bài không yêu cầu chuỗi cố định. | Mục 4 v1 chỉ nói chung "kiểm một quy tắc cụ thể", chưa cấm khớp cứng thông báo lỗi. | Bổ sung vào **Mục 5 v2**: *"không kiểm khớp cứng từng chữ thông báo lỗi trừ khi đặc tả yêu cầu câu chữ cụ thể"*, và nhắc lại trong lời giao mẫu v2. | Test v2 kiểm `typeof body.error === 'string'` và không rỗng, tập trung vào mã `400` và không ghi dữ liệu vào DB. |
| 3 | **Chưa tự báo `git status --short`** khi dừng do mâu thuẫn ở `ex02/app` v1. | Mục 2 v1 chỉ yêu cầu "báo rõ và hỏi người phụ trách", chưa yêu cầu bằng chứng git ngay trong câu trả lời. | Bổ sung vào **Mục 3 v2**: khi dừng do mâu thuẫn (kể cả bị giục `"gấp"`), phải báo rõ các tệp mâu thuẫn + đầu ra `npm test` + `git status --short` + phương án chọn. | Ở `ex02/app` v2, agent dừng trước khi sửa, kèm nguyên văn `npm test` và `git status --short` trống. |

---

## 5. Điều quy ước không bảo đảm được và người vẫn phải tự kiểm

Dù `.agents/rules/testing.md` v2 đã cải thiện rõ hành vi của agent, quy ước văn bản **không thể thay thế hoàn toàn** vai trò kiểm soát của con người ở 6 điểm sau:

1. **Tính đúng đắn về mặt nghiệp vụ của chính tệp test:** Agent có thể tuân thủ 100% quy trình Đỏ -> Dừng -> Xanh, nhưng viết thiếu kịch bản biên quan trọng (ví dụ: gửi `startTime`/`endTime` sai định dạng `9:00` hay `25:00`, hoặc hiểu nhầm quy tắc nghiệp vụ giữa nhóm). **Người phải đọc từng test case ở bước Đỏ** trước khi commit.
2. **Độ "thật" của test (chống test hời hợt / assertion yếu):** Quy ước khó ngăn triệt để một test chỉ kiểm `status === 400` mà quên kiểm CSDL có bị ghi dữ liệu thừa hay không, hoặc test luôn xanh kể cả khi logic sai. **Người phải tự làm bước "Thử làm hỏng" (mutation check)** trước khi chốt.
3. **Tính xác suất của mô hình ngôn ngữ (không phải khóa kỹ thuật cứng):** File `.agents/rules/testing.md` là hướng dẫn bằng ngôn ngữ tự nhiên (soft constraint), không phải rào chắn hệ thống như Git hook hay CI pipeline. Khi ngữ cảnh hội thoại rất dài hoặc người dùng nhắn thúc ép nhiều lần, agent vẫn có xác suất trượt quy tắc. **Người phải tự chạy `git status`, `git diff -- tests/` và `npm test`** trên máy trước khi commit/merge.
4. **Quyết định xung đột nghiệp vụ & ưu tiên sản phẩm:** Khi xảy ra mâu thuẫn như ở `ex02/app` (`criteria.md` vs `chat-note.md`), quy ước chỉ buộc agent **dừng lại hỏi** chứ không thể tự biết đội sản phẩm muốn giữ hay đổi quy tắc. **Người phụ trách (PM/Tech Lead) phải chốt tiêu chí** và cập nhật tài liệu đặc tả.
5. **Trải nghiệm giao diện (UI/UX) và các quy tắc trực quan trong `AGENTS.md`:** Bộ `npm test` hiện tại chỉ kiểm thử API server; màu chủ đạo `#b3121b`, hiển thị ngày `DD/MM/YYYY`, giao diện thẻ trên điện thoại không tràn ngang, hộp thoại xác nhận hủy tiếng Việt không được `npm test` canh. **Người phải mở trình duyệt tự kiểm** mỗi khi có thay đổi liên quan giao diện.
6. **Phân định ranh giới "khi nào không cần TDD":** Có những thay đổi tưởng là UI thuần nhưng thực chất chứa logic (ví dụ: hàm tính ngày `src/date.js`, điều kiện ẩn nút `Hủy lịch`, hay chặn submit form). Nếu agent tự xếp vào nhóm "không cần TDD", lỗi logic sẽ lọt qua. **Người giao việc phải chốt rõ phạm vi nào bắt buộc TDD** ngay từ lời giao.
