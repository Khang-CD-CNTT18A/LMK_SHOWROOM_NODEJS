
const express = require('express');
const path = require('path');
const bookRoutes = require('./Routes/bookRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'Views'));

app.use(express.urlencoded({ extended: true }));

// Middleware ghi nhat ky
app.use((req, res, next) => {
    console.log(
        `[${new Date().toLocaleString('vi-VN')}] ${req.method} ${req.originalUrl}`
    );
    next();
});

// Trang chu
app.get('/', (req, res) => res.redirect('/books'));

// Routes quan ly sach
app.use('/books', bookRoutes);

// Xu ly trang khong ton tai
app.use((req, res) => {
    res.status(404).send('404 - Khong tim thay trang!');
});

// Middleware xu ly loi
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('500 - Loi may chu!');
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`LMK BOOKSTORE dang chay tai http://localhost:${PORT}`);
});
