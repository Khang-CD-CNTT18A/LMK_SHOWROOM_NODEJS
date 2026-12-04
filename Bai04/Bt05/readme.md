# BAI04 - BT05: ỨNG DỤNG QUẢN LÝ SÁCH LMK BOOKSTORE

## 1. Chạy ứng dụng trên Localhost

### Giới thiệu
LMK BOOKSTORE là ứng dụng quản lý sách được xây dựng bằng Node.js và Express, sử dụng mô hình MVC (Model - View - Controller) và template engine Pug.

### Công nghệ sử dụng
- Node.js
- Express.js
- Pug
- HTML, CSS
- JavaScript

### Cấu trúc thư mục

```text
Bt05/
├── Controllers/
│   └── bookController.js
├── Models/
│   └── bookModel.js
├── Routes/
│   └── bookRoutes.js
├── Views/
│   ├── layout.pug
│   ├── books.pug
│   ├── detail.pug
│   └── form.pug
├── app.js
├── package.json
└── README.md
```

### Các chức năng chính
- Hiển thị danh sách ít nhất 10 quyển sách.
- Xem thông tin chi tiết sách.
- Thêm sách mới.
- Chỉnh sửa thông tin sách.
- Xóa sách.
- Tìm kiếm sách theo tên.
- Kiểm tra dữ liệu nhập trước khi thêm hoặc cập nhật.
- Middleware ghi nhận thời gian, phương thức và đường dẫn truy cập.
- Xử lý lỗi và đường dẫn không tồn tại.

### Hướng dẫn chạy chương trình

**Bước 1:** Mở Terminal và truy cập thư mục Bt05:

```powershell
cd "F:\LamMinhKhang_CD-cntt18a\Bai04\Bt05"
```

**Bước 2:** Cài đặt thư viện:

```powershell
npm install
```

**Bước 3:** Khởi chạy ứng dụng:

```powershell
npm start
```

**Bước 4:** Mở trình duyệt và truy cập:

```text
http://localhost:3000
```

### Kết quả chạy chương trình

**Ảnh 1: Giao diện danh sách sách**

![alt text](bai04.bt05.1.jpg)

**Ảnh 2: Giao diện thêm sách**

![alt text](bai04.bt05.4.jpg)

**Ảnh 3: Giao diện chi tiết sách**

![alt text](bai04.bt05.2.jpg)

**Ảnh 4: Giao diện chỉnh sửa sách**

![alt text](bai04.bt05.3.jpg)

**Ảnh 5: Kết quả tìm kiếm và kiểm tra chức năng**

![alt text](bai04.bt05.5.jpg)

*Lưu ý: Thay các tên ảnh mẫu bằng tên ảnh chụp màn hình thực tế của bạn. Tạo thư mục `images` trong Bt05 để lưu ảnh.*

## 2. Triển khai ứng dụng lên Hosting miễn phí

### Nền tảng triển khai
Sử dụng Render để triển khai ứng dụng Node.js miễn phí (nếu gói miễn phí còn khả dụng).

### Các bước thực hiện

**Bước 1:** Đẩy mã nguồn lên GitHub.

**Bước 2:** Truy cập https://render.com và đăng nhập.

**Bước 3:** Chọn **New → Web Service**.

**Bước 4:** Kết nối với repository GitHub chứa bài tập.

**Bước 5:** Cấu hình dịch vụ:

| Nội dung | Giá trị |
|---|---|
| Name | lmk-bt05-bookstore |
| Language | Node |
| Root Directory | Bai04/Bt05 |
| Build Command | npm install |
| Start Command | npm start |
| Instance Type | Free (nếu khả dụng) |

**Bước 6:** Chọn **Deploy Web Service** và chờ Render triển khai hoàn tất.

**Bước 7:** Truy cập đường dẫn Render được cấp để kiểm tra ứng dụng.

### Đường dẫn ứng dụng đã triển khai

[https://dashboard.render.com/web/srv-dc96qo6c6qcc7381t460/deploys/dep-dc96qomc6qcc7381t5h0]

### Kết luận
Ứng dụng LMK BOOKSTORE đã vận dụng mô hình MVC trong Node.js và Express để xây dựng hệ thống quản lý sách với các chức năng thêm, xem, sửa, xóa và tìm kiếm. Ứng dụng có giao diện Pug, middleware ghi nhận hoạt động và xử lý lỗi.

**Sinh viên thực hiện:** Lâm Minh Khang  
**Lớp:** CNTT18A  
**Trường:** Cao đẳng Kỹ thuật Công nghệ Nha Trang