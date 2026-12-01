# Beyond Protection — The Invisible Art of Care

Landing page dạng booklet tương tác cho môn **EPRO501 · Assessment 3** (multimodal text).
Chủ đề là an toàn, sức khoẻ, dinh dưỡng và wellbeing của trẻ nhỏ.

Web viết bằng **Node.js + Express**, view dùng **EJS**, code tổ chức theo mô hình **MVC**.

---

## 1. Cần cài trước

- **Node.js 18 trở lên**: tải ở <https://nodejs.org> (chọn bản LTS).
  Kiểm tra bằng lệnh:

  ```bash
  node --version
  npm --version
  ```

- (Tuỳ chọn) **Git**, nếu muốn clone repo thay vì tải file ZIP.

## 2. Tải code về

```bash
git clone https://github.com/quanhphan3004-eng/beyond-protection.git
cd beyond-protection
```

Không dùng Git thì vào trang GitHub của repo, bấm **Code → Download ZIP**, giải nén rồi mở terminal trong thư mục đó.

## 3. Cài thư viện (chỉ cần làm lần đầu)

```bash
npm install
```

## 4. Chạy web

```bash
npm start
```

Khi terminal hiện dòng `Beyond Protection running at http://localhost:3000` thì mở trình duyệt và vào **<http://localhost:3000>**.

- **Tắt server:** bấm `Ctrl + C` trong terminal.
- **Chế độ dev:** server tự khởi động lại khi sửa file trong `src/`:

  ```bash
  npm run dev
  ```

  Khi sửa CSS/JS trong `public/` thì chỉ cần F5 lại trình duyệt.

- **Đổi cổng** (nếu cổng 3000 đang bị chiếm):

  ```bash
  # macOS / Linux / Git Bash
  PORT=5000 npm start

  # Windows PowerShell
  $env:PORT=5000; npm start
  ```

---

## 5. Cấu trúc thư mục

```
server.js                     Điểm khởi động server
src/
  app.js                      Cấu hình Express (view engine, file tĩnh, route, trang 404)
  routes/index.js             Route: URL nào gọi controller nào
  controllers/
    pageController.js         Controller: lấy dữ liệu từ model rồi render view
  models/
    siteModel.js              Model: tiêu đề, menu, danh sách chương, footer, thông tin tác giả
  views/
    pages/home.ejs            Khung trang, render lần lượt từng chương
    pages/not-found.ejs       Trang 404
    partials/                 head, header (menu), footer, author-card, image dialog, scripts
    sections/<id>.ejs         Mỗi chương một file: home, journey, framework, safety,
                              health, nutrition, lab, reflection, evidence, images
public/                       File tĩnh (trình duyệt tải trực tiếp)
  css/styles.css              Giao diện chính
  css/cinematic.css           Hiệu ứng ảnh điện ảnh, số liệu chạy, footer
  js/interactions.js          Chế độ đọc, lọc độ tuổi, case study, tìm tài liệu tham khảo, phóng ảnh
  js/header-motion.js         Thanh menu, parallax ảnh, nút tắt/bật chuyển động
  js/slideshow.js             Slideshow ảnh
  js/scenery.js               Cảnh nền trang trí từng chương
  js/cinematic.js             Ken Burns, letterbox reveal, count-up số liệu, hiệu ứng footer
  images/                     Ảnh (.webp), avatar tác giả, logo
  docs/                       File PDF gốc của bài
```

## 6. Sửa nhanh

| Muốn sửa                                    | Sửa ở đâu                                                       |
| ------------------------------------------- | --------------------------------------------------------------- |
| Nội dung chữ của một chương                 | `src/views/sections/<tên-chương>.ejs`                           |
| Tên, Student ID, tên môn trong card tác giả | `author` / `assessment` trong `src/models/siteModel.js`         |
| Avatar / logo                               | Thay file `public/images/author.jpg` / `public/images/ikon-logo.png` (giữ nguyên tên) |
| Thêm, bớt hoặc đổi thứ tự chương trong menu | `chapters` / `menuOrder` trong `src/models/siteModel.js`        |
| Màu sắc, bố cục                             | `public/css/styles.css`                                         |
| Hiệu ứng ảnh, số liệu, footer               | `public/css/cinematic.css`, `public/js/cinematic.js`            |

> Thứ tự nạp script trong `src/views/partials/scripts.ejs` phải giữ nguyên:
> `interactions.js` khai báo các biến dùng chung cho những file còn lại.

## 7. Ghi chú

- Hiệu ứng tự tắt khi người xem bấm **Pause motion**, khi bật **Academic reading**, hoặc khi máy cài đặt giảm chuyển động.
- Cài đặt này chỉ chạy ở máy local. Muốn đưa web lên mạng thì có thể deploy lên Render hoặc Railway: dùng lệnh `npm start`, cổng lấy từ biến `PORT`.
