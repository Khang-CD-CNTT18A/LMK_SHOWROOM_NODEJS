
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Cau hinh Pug
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

// Doc du lieu tu form POST
app.use(express.urlencoded({ extended: true }));

// Trang chu
app.get('/', (req, res) => {
    res.render('index');
});

// Xu ly tinh diem
app.post('/result', (req, res, next) => {
    try {
        const { hoten, thuongxuyen, giuaky, cuoiky } = req.body;

        const ten = typeof hoten === 'string' ? hoten.trim() : '';
        const tx = Number(thuongxuyen);
        const gk = Number(giuaky);
        const ck = Number(cuoiky);

        // Kiem tra du lieu
        if (
            !ten ||
            thuongxuyen === '' || thuongxuyen === undefined ||
            giuaky === '' || giuaky === undefined ||
            cuoiky === '' || cuoiky === undefined ||
            !Number.isFinite(tx) ||
            !Number.isFinite(gk) ||
            !Number.isFinite(ck) ||
            tx < 0 || tx > 10 ||
            gk < 0 || gk > 10 ||
            ck < 0 || ck > 10
        ) {
            return res.status(400).send(`
                <h2>Du lieu khong hop le!</h2>
                <p>Vui long nhap day du va diem tu 0 den 10.</p>
                <a href="/">Quay lai</a>
            `);
        }

        // Tinh diem trung binh
        const dtb = tx * 0.2 + gk * 0.3 + ck * 0.5;

        // Xep loai
        let xeploai;

        if (dtb >= 8) {
            xeploai = 'Gioi';
        } else if (dtb >= 6.5) {
            xeploai = 'Kha';
        } else if (dtb >= 5) {
            xeploai = 'Trung binh';
        } else {
            xeploai = 'Yeu';
        }

        // Hien thi ket qua
        res.render('result', {
            hoten: ten,
            tx: tx,
            gk: gk,
            ck: ck,
            dtb: dtb.toFixed(2),
            xeploai: xeploai
        });

    } catch (err) {
        next(err);
    }
});

// Xu ly trang khong ton tai
app.use((req, res) => {
    res.status(404).send('404 - Khong tim thay trang!');
});

// Middleware xu ly loi
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Loi may chu: ' + err.message);
});

// Khoi dong server
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server dang chay tai http://localhost:${PORT}`);
});
