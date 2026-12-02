# BAI 04 - BT02: LMK SHOWROOM

## 1. Giới thiệu

**LMK SHOWROOM** là ứng dụng quản lý và giới thiệu danh sách xe ô tô cao cấp được xây dựng bằng Node.js.

Ứng dụng sử dụng module `http` và `url` để xây dựng máy chủ, xử lý các yêu cầu HTTP và hiển thị thông tin sản phẩm trên trình duyệt.

Giao diện được thiết kế theo phong cách showroom xe sang với tông màu đen và vàng gold.

## 2. Công nghệ sử dụng

- Node.js
- JavaScript
- HTTP Module
- URL Module
- HTML
- CSS

## 3. Các chức năng chính

- Hiển thị danh sách ít nhất 10 sản phẩm xe ô tô.
- Hiển thị mã, tên, giá và danh mục sản phẩm.
- Xem chi tiết sản phẩm theo mã ID.
- Tìm kiếm sản phẩm theo tên.
- Lọc sản phẩm theo giá tối đa.
- Xử lý trường hợp không tìm thấy sản phẩm.
- Xử lý đường dẫn không tồn tại bằng trang 404.

## 4. Cấu trúc thư mục

```text
Bt02/
│
├── app.js
├── package.json (nếu có)
├── Readme.md
└── image/
    ├── 01-home.jpg
    ├── 02-products.jpg
    ├── 03-detail.jpg
    ├── 04-search.jpg
    ├── 05-filter.jpg
    └── 06-error.jpg
```

## 5. Hướng dẫn chạy ứng dụng trên máy cá nhân (Localhost)

### Bước 1: Mở thư mục dự án

Sử dụng PowerShell và di chuyển đến thư mục Bt02:

```powershell
cd "F:\LamMinhKhang_CD-cntt18a\Bai04\Bt02"
```

### Bước 2: Khởi chạy ứng dụng

Chạy lệnh:

```powershell
node app.js
```

Nếu thành công, Terminal hiển thị:

```text
LMK SHOWROOM dang chay tai http://localhost:3000/products
```

### Bước 3: Truy cập ứng dụng

Mở trình duyệt và truy cập:

```text
http://localhost:3000/products
```

### Bước 4: Kiểm tra các chức năng

| Chức năng | Đường dẫn kiểm tra |
|---|---|
| Danh sách sản phẩm | http://localhost:3000/products |
| Chi tiết sản phẩm | http://localhost:3000/products/1 |
| Tìm kiếm Ferrari | http://localhost:3000/search?name=Ferrari |
| Lọc xe dưới 20 tỷ | http://localhost:3000/filter?maxPrice=20000000000 |
| Sản phẩm không tồn tại | http://localhost:3000/products/999 |

### Bước 5: Hình ảnh minh chứng chạy trên máy cá nhân

**Ảnh 1: Giao diện trang chủ LMK SHOWROOM**

![alt text](bai04.bt02.1.jpg)

**Ảnh 2: Danh sách sản phẩm**

![alt text](bai04.bt02.2.jpg)

**Ảnh 3: Chi tiết sản phẩm**

![alt text](bai04.bt02.3.jpg)

**Ảnh 4: Chức năng tìm kiếm**

![alt text](bai04.bt02.4.jpg)

**Ảnh 5: Chức năng lọc theo giá**

![alt text](bai04.bt02.5.jpg)

**Ảnh 6: Xử lý sản phẩm không tìm thấy**

![alt text](bai04.bt02.6.jpg)

**Ảnh trên render**

![alt text](renderbt02.jpg)

## 6. Triển khai ứng dụng trên Free Host

Có thể sử dụng dịch vụ **Render** để triển khai ứng dụng Node.js miễn phí (theo điều kiện và chính sách gói miễn phí hiện hành).

### Bước 1: Chuẩn bị dự án

Đảm bảo thư mục Bt02 có:
- `app.js`
- `package.json`

Tạo file `package.json` nếu chưa có:

```json
{
  "name": "lmk-showroom",
  "version": "1.0.0",
  "description": "LMK SHOWROOM - NodeJS Product App",
  "main": "app.js",
  "scripts": {
    "start": "node app.js"
  }
}
```

### Bước 2: Cập nhật cổng chạy

Trong `app.js`, thay:

```javascript
const PORT = 3000;
```

Bằng:

```javascript
const PORT = process.env.PORT || 3000;
```

### Bước 3: Đưa mã nguồn lên GitHub

```powershell
cd "F:\LamMinhKhang_CD-cntt18a"

git add Bai04/Bt02

git commit -m "Hoan thanh Bai04 Bt02 LMK SHOWROOM"

git push origin main
```

### Bước 4: Triển khai trên Render

1. Truy cập https://render.com/
2. Đăng ký hoặc đăng nhập tài khoản.
3. Chọn tạo **New Web Service**.
4. Kết nối tài khoản GitHub.
5. Chọn repository chứa dự án NodeJS.
6. C