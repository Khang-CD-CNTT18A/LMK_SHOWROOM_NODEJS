
const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;
const ACCESS_CODE = '1234';

let requestCount = 0;

// Middleware 1: Ghi nhật ký truy cập
app.use((req, res, next) => {
    const time = new Date().toLocaleString('vi-VN');

    console.log(`[${time}] ${req.method} ${req.originalUrl}`);

    next();
});

// Middleware 2: Đếm số lượng yêu cầu
app.use((req, res, next) => {
    requestCount++;
    next();
});

// Giao diện chung
function layout(title, content) {
    return `
    <!DOCTYPE html>
    <html lang="vi">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>${title}</title>
        <style>
            * { box-sizing: border-box; }
            body {
                margin: 0;
                font-family: Arial, sans-serif;
                background: #111827;
                color: white;
            }
            header {
                background: #000;
                padding: 22px;
                text-align: center;
                border-bottom: 2px solid #d4af37;
            }
            header h1 { color: #d4af37; margin: 0 0 15px; }
            nav a {
                color: white;
                text-decoration: none;
                margin: 0 12px;
            }
            nav a:hover { color: #d4af37; }
            main {
                max-width: 850px;
                margin: 35px auto;
                padding: 25px;
                background: #1f2937;
                border-radius: 12px;
            }
            h2 { color: #d4af37; }
            input, button {
                padding: 12px;
                border-radius: 6px;
                border: none;
                margin: 5px 0;
            }
            button {
                background: #d4af37;
                cursor: pointer;
                font-weight: bold;
            }
            footer {
                text-align: center;
                padding: 20px;
                color: #aaa;
            }
        </style>
    </head>
    <body>
        <header>
            <h1>LMK SHOWROOM</h1>
            <nav>
                <a href="/">Trang chủ</a>
                <a href="/news">Tin tức</a>
                <a href="/admin">Quản trị</a>
                <a href="/stats">Thống kê</a>
            </nav>
        </header>
        <main>${content}</main>
        <footer>LMK SHOWROOM - Express Middleware</footer>
    </body>
    </html>`;
}

// Trang chủ
app.get('/', (req, res) => {
    res.status(200).send(layout('Trang chủ', `
        <h2>Chào mừng đến LMK SHOWROOM</h2>
        <p>Hệ thống quản lý và giới thiệu xe hơi.</p>
        <p>Khám phá tin tức, trang quản trị và thống kê truy cập.</p>
    `));
});

// Trang tin tức
app.get('/news', (req, res) => {
    res.status(200).send(layout('Tin tức', `
        <h2>Tin tức xe hơi</h2>
        <p>Cập nhật thông tin các dòng xe mới nhất.</p>
        <p>Khám phá công nghệ và xu hướng ô tô hiện đại.</p>
    `));
});

// Middleware kiểm tra mã truy cập
function checkAdmin(req, res, next) {
    const code = req.query.code;

    if (code !== ACCESS_CODE) {
        return res.status(403).send(layout('403 - Forbidden', `
            <h2>403 - Truy cập bị từ chối</h2>
            <p>Bạn cần nhập đúng mã truy cập để vào trang quản trị.</p>
            <a href="/admin">Thử lại</a>
        `));
    }

    next();
}

// Trang quản trị
app.get('/admin', (req, res, next) => {
    // Nếu chưa nhập mã, hiển thị form
    if (!req.query.code) {
        return res.status(200).send(layout('Quản trị', `
            <h2>Đăng nhập quản trị</h2>
            <form action="/admin" method="GET">
                <input type="password" name="code"
                    placeholder="Nhập mã truy cập" required>
                <button type="submit">Truy cập</button>
            </form>
        `));
    }

    next();
}, checkAdmin, (req, res) => {
    res.status(200).send(layout('Trang quản trị', `
        <h2>Trang quản trị</h2>
        <p>Chúc mừng! Bạn đã truy cập thành công.</p>
        <p>Mã truy cập hợp lệ.</p>
    `));
});

// Trang thống kê
app.get('/stats', (req, res) => {
    res.status(200).send(layout('Thống kê', `
        <h2>Thống kê máy chủ</h2>
        <p>Tổng số yêu cầu đã nhận: <b>${requestCount}</b></p>
        <p>Thời gian máy chủ: ${new Date().toLocaleString('vi-VN')}</p>
    `));
});

// Xử lý đường dẫn không tồn tại
app.use((req, res) => {
    res.status(404).send(layout('404 - Not Found', `
        <h2>404 - Không tìm thấy trang</h2>
        <p>Đường dẫn bạn truy cập không tồn tại.</p>
        <a href="/">Quay về trang chủ</a>
    `));
});

// Khởi động máy chủ
app.listen(PORT, '0.0.0.0', () => {
    console.log(`LMK SHOWROOM đang chạy tại cổng ${PORT}`);
});
