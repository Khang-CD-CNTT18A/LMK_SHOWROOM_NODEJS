# BAI04 - BT03: EXPRESS MIDDLEWARE

## 1. Giới thiệu

Xây dựng ứng dụng Node.js sử dụng Express Middleware để quản lý và xử lý các yêu cầu HTTP.

Ứng dụng được thiết kế theo chủ đề **LMK SHOWROOM**, giao diện đơn giản với tông màu đen và vàng.

## 2. Chức năng chính

- **Trang chủ (`/`):** Hiển thị trang giới thiệu LMK SHOWROOM.
- **Tin tức (`/news`):** Hiển thị nội dung tin tức.
- **Quản trị (`/admin`):** Kiểm tra mã truy cập trước khi vào trang quản trị.
- **Thống kê (`/stats`):** Hiển thị tổng số yêu cầu gửi đến máy chủ.
- **Logging Middleware:** Ghi lại thời gian, phương thức HTTP và đường dẫn của mỗi yêu cầu.
- **Request Counter Middleware:** Đếm tổng số yêu cầu gửi đến máy chủ.
- **Xử lý lỗi HTTP:** 
  - `200 OK`: Yêu cầu thành công.
  - `403 Forbidden`: Không có quyền truy cập trang quản trị.
  - `404 Not Found`: Đường dẫn không tồn tại.

## 3. Công nghệ sử dụng

- Node.js
- Express.js
- JavaScript
- HTML/CSS

## 4. Cấu trúc thư mục

```text
Bt03/
├── app.js
├── package.json
├── package-lock.json
└── README.md
```

## 5. Hướng dẫn chạy chương trình trên máy tính

### Bước 1: Mở thư mục dự án

```bash
cd Bai04/Bt03
```

### Bước 2: Cài đặt thư viện

```bash
npm install
```

### Bước 3: Khởi động máy chủ

```bash
npm start
```

### Bước 4: Truy cập ứng dụng

Mở trình duyệt tại địa chỉ:

- Trang chủ: http://localhost:3000/
- Tin tức: http://localhost:3000/news
- Quản trị: http://localhost:3000/admin
- Thống kê: http://localhost:3000/stats

**Mã truy cập quản trị:** `1234`

Thử nhập mã sai để kiểm tra trạng thái `403`, và truy cập một đường dẫn không tồn tại để kiểm tra trạng thái `404`.

## 6. Kết quả chạy trên máy tính

Thêm ảnh chụp màn hình kết quả thực tế vào các vị trí bên dưới:
![alt text](bai04.bt03.1.jpg)

| STT | Nội dung | Hình ảnh |
|---|---|---|

| 1 | Giao diện trang chủ |
![alt text](bai04.bt03.2.jpg)

| 2 | Trang tin tức |
![alt text](bai04.bt03.3.jpg)

| 3 | Trang quản trị |
![alt text](bai04.bt03.4.jpg)

| 4 | Trang thống kê |
![alt text](bai04.bt03.5.jpg)

| 5 | Kết quả Logging trên Terminal |
![alt text](bai04.bt03.6.jpg)

## 7. Triển khai ứng dụng lên hosting miễn phí

Ứng dụng có thể triển khai bằng Render.

Các bước thực hiện:

1. Đưa mã nguồn thư mục `Bai04/Bt03` lên GitHub.
2. Đăng nhập Render bằng tài khoản GitHub.
3. Tạo Web Service mới và kết nối repository.
4. Thiết lập:
   - Root Directory: `Bai04/Bt03
   Hình ảnh trên render
   ![alt text](bai04.bt03.7.jpg)