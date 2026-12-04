# BAI04 - BT04: ỨNG DỤNG TÍNH ĐIỂM HỌC TẬP

## PHẦN 1. THỰC HIỆN VÀ KIỂM TRA TRÊN MÁY CÁ NHÂN (LOCALHOST)

### 1. Giới thiệu bài thực hành

Xây dựng ứng dụng tính điểm trung bình và xếp loại học tập bằng Node.js, Express và Pug.

Ứng dụng cho phép nhập họ tên, điểm thường xuyên, điểm giữa kỳ và điểm cuối kỳ. Sau khi gửi biểu mẫu, hệ thống tính điểm trung bình theo trọng số và hiển thị kết quả học tập.

### 2. Công nghệ sử dụng

- Node.js
- Express.js
- Pug Template Engine
- HTML/CSS
- JavaScript

### 3. Cấu trúc thư mục

```text
Bt04/
├── app.js
├── package.json
├── package-lock.json
├── views/
│   ├── index.pug
│   └── result.pug
├── images/
│   ├── buoc1.jpg
│   ├── buoc2.jpg
│   ├── buoc3.jpg
│   └── ketqua.jpg
└── README.md
```

### 4. Các bước thực hiện

**Bước 1: Khởi tạo dự án**

Mở Terminal và di chuyển đến thư mục Bt04:

```bash
cd Bai04/Bt04
```

Khởi tạo dự án Node.js:

```bash
npm init -y
```

**Bước 2: Cài đặt thư viện**

```bash
npm install express pug
```

**Bước 3: Cấu hình lệnh chạy trong package.json**

```json
"scripts": {
  "start": "node app.js"
}
```

**Bước 4: Xây dựng ứng dụng**

- Tạo file `app.js` để cấu hình Express.
- Sử dụng Pug để xây dựng giao diện trong thư mục `views`.
- Tạo biểu mẫu nhập thông tin sinh viên.
- Sử dụng phương thức POST để tiếp nhận dữ liệu.
- Tính điểm trung bình theo trọng số 20%, 30%, 50%.
- Xếp loại học tập dựa trên điểm trung bình.
- Kiểm tra dữ liệu đầu vào và xây dựng Middleware xử lý lỗi.

**Bước 5: Khởi động máy chủ**

```bash
npm start
```

Truy cập ứng dụng tại:

http://localhost:3000

### 5. Công thức tính điểm

```text
ĐTB = Điểm thường xuyên × 0.2
    + Điểm giữa kỳ × 0.3
    + Điểm cuối kỳ × 0.5
```

Quy tắc xếp loại:

| Điểm trung bình | Xếp loại |
|---|---|
| Từ 8.0 trở lên | Giỏi |
| Từ 6.5 đến dưới 8.0 | Khá |
| Từ 5.0 đến dưới 6.5 | Trung bình |
| Dưới 5.0 | Yếu |

### 6. Hình ảnh quá trình thực hiện và kết quả

**Hình 1: 

![alt text](bai04.bt04.1.jpg)

**Hình 2: 

![alt text](bai04.bt04.2.jpg)

**Kết quả kiểm tra mẫu:**

| Nội dung | Giá trị |
|---|---:|
| Họ tên | Nguyễn Văn An |
| Điểm thường xuyên | 8 |
| Điểm giữa kỳ | 7 |
| Điểm cuối kỳ | 9 |
| Điểm trung bình | 8.00 |
| Xếp loại | Giỏi |

---

## PHẦN 2. TRIỂN KHAI ỨNG DỤNG LÊN HOSTING MIỄN PHÍ (RENDER)

### 1. Triển khai trên Render

- Truy cập https://render.com/
- Đăng nhập bằng tài khoản GitHub.
- Chọn New → Web Service.
- Kết nối repository `LMK_SHOWROOM_NODEJS`.
- Cấu hình các thông tin sau:

| Thuộc tính | Giá trị |
|---|---|
| Root Directory | `Bai04/Bt04` |
| Runtime | Node |
| Build Command | `npm install` |
| Start Command | `npm start` |
| Instance Type | Free (nếu có) |

- Chọn Deploy Web Service.
- Chờ Render cài đặt thư viện và khởi động ứng dụng.
- Kiểm tra trạng thái triển khai phải hiển thị Live.

### 2. Kiểm tra ứng dụng sau khi triển khai

Sau khi triển khai thành công, truy cập URL Render được cấp và kiểm tra:

- Hiển thị biểu mẫu nhập điểm.
- Nhập thông tin sinh viên và gửi biểu mẫu.
- Hiển thị điểm trung bình và xếp loại.
- Kiểm tra dữ liệu không hợp lệ.
- Kiểm tra nhật ký và lỗi trong mục Logs của Render.

### 4. Đường link ứng dụng đã triển khai

**GitHub:** https://github.com/Khang-CD-CNTT18A/LMK_SHOWROOM_NODEJS

**Render URL:** [(https://dashboard.render.com/web/srv-dc96bugjo6nc73bl5v30/deploys/dep-dc96bv0jo6nc73bl60e0)]

### 5. Cập nhật ứng dụng trên hosting

Sau khi chỉnh sửa mã nguồn, thực hiện cập nhật GitHub:

```bash
git add Bai04/Bt04
git commit -m "Cap nhat Bai04 Bt04"
git push origin main
```

Render sẽ tự động triển khai phiên bản mới nếu đã bật Auto-Deploy và kết nối với repository GitHub.

### 6. Kết luận

Qua bài thực hành, em đã xây dựng được ứng dụng tính điểm học tập sử dụng Express và Pug, biết cách tiếp nhận dữ liệu bằng POST, tính điểm trung bình theo trọng số, xếp loại học tập, kiểm tra dữ liệu đầu vào và xử lý lỗi bằng Middleware.

Đồng thời, em đã thực hành đưa mã nguồn lên GitHub và triển khai ứng dụng trên nền tảng hosting miễn phí Render.