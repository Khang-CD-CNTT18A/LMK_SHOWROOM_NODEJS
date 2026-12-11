# BÀI 05 – QUẢN LÝ CÔNG VIỆC (QUANLYCV)

## 1. Giới thiệu

Xây dựng ứng dụng quản lý công việc sử dụng Node.js, Express.js và MongoDB. Ứng dụng cung cấp các API cho phép thêm, xem, cập nhật, xóa và tìm kiếm công việc.

Ứng dụng được triển khai trực tuyến trên Render và sử dụng MongoDB Atlas để lưu trữ dữ liệu.

## 2. Công nghệ sử dụng

- Node.js
- Express.js
- MongoDB
- MongoDB Atlas
- Mongoose
- Postman
- Nodemon
- Render

## 3. Chức năng chính

- Thêm công việc mới.
- Hiển thị danh sách công việc.
- Xem chi tiết một công việc theo ID.
- Cập nhật thông tin công việc.
- Xóa công việc.
- Lọc công việc theo trạng thái.
- Lọc công việc theo mức độ ưu tiên.
- Kết hợp nhiều điều kiện lọc.
- Kiểm tra dữ liệu đầu vào và ID không hợp lệ.

## 4. Cấu trúc thư mục

```text
QuanlyCV/
├── config/
│   └── db.js
├── controllers/
│   └── taskController.js
├── models/
│   └── Task.js
├── routes/
│   └── taskRoutes.js
├── screenshots/
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

## 5. Cài đặt và chạy chương trình

### Bước 1: Mở thư mục dự án

```powershell
cd "F:\LamMinhKhang_CD-cntt18a\Bai05\QuanlyCV"
```

### Bước 2: Cài đặt thư viện

```powershell
npm install
```

### Bước 3: Cấu hình file `.env`

Tạo file `.env` trong thư mục gốc:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/quanlycv
```

### Bước 4: Chạy MongoDB

Đảm bảo MongoDB đang hoạt động trên máy tính.

### Bước 5: Khởi động ứng dụng

```powershell
npm run dev
```

Địa chỉ API local:

```text
http://localhost:3000
```

## 6. Danh sách API

| Phương thức | Đường dẫn | Chức năng |
|---|---|---|
| GET | `/api/tasks` | Lấy danh sách công việc |
| GET | `/api/tasks/:id` | Xem chi tiết công việc |
| POST | `/api/tasks` | Thêm công việc |
| PUT | `/api/tasks/:id` | Cập nhật công việc |
| DELETE | `/api/tasks/:id` | Xóa công việc |

### API lọc công việc

```text
GET /api/tasks?status=pending
GET /api/tasks?priority=high
GET /api/tasks?status=pending&priority=high
```

## 7. Dữ liệu mẫu

Khi gửi yêu cầu POST đến `/api/tasks`, sử dụng JSON:

```json
{
  "title": "Kiểm tra MongoDB",
  "description": "Lưu dữ liệu từ Postman",
  "dueDate": "2026-12-25T23:59:00.000Z",
  "priority": "high",
  "status": "pending"
}
```

Trong đó:

- `title`: Tên công việc.
- `description`: Mô tả công việc.
- `dueDate`: Hạn hoàn thành.
- `priority`: Mức độ ưu tiên (`low`, `medium`, `high`).
- `status`: Trạng thái (`pending`, `in_progress`, `completed`).

## 8. Triển khai trực tuyến trên Render

Ứng dụng đã được triển khai thành công trên Render.

**Đường dẫn ứng dụng:**

https://lmk-showroom-nodejs.onrender.com

**Đường dẫn API lấy danh sách công việc:**

https://lmk-showroom-nodejs.onrender.com/api/tasks

### Công nghệ triển khai

- Render: Hosting ứng dụng Node.js.
- MongoDB Atlas: Lưu trữ dữ liệu trực tuyến.
- GitHub: Quản lý mã nguồn.

## 9. Hình ảnh minh chứng

### 9.1. Thêm công việc thành công trên Postman

![alt text](quanlycv.1-1.jpg)

### 9.2. Dữ liệu được lưu trong MongoDB Compass

![alt text](quanlycv.2-1.jpg)

### 9.3. Kiểm tra dữ liệu không hợp lệ

![alt text](quanlycv.3-1.jpg)

### 9.4. Kiểm tra chức năng lọc công việc

![alt text](quanlycv.4-1.jpg)

## 10. Kết quả

Ứng dụng đã được xây dựng bằng Node.js, Express.js và MongoDB.

Đã triển khai ứng dụng thành công trên Render, kết nối cơ sở dữ liệu MongoDB Atlas và kiểm tra thành công chức năng lấy danh sách, thêm công việc bằng Postman.

Các chức năng quản lý công việc được xây dựng thông qua REST API.

---

**Bài tập:** Bai05 – QuanlyCV  
**Môn học:** Lập trình Node.js  
**Sinh viên:** Lâm Minh Khang  
**Lớp:** CNTT18A