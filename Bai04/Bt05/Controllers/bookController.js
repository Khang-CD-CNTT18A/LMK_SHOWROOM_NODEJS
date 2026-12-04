
const Book = require('../Models/bookModel');

function validate(data) {
    const { ma, ten, tacgia, theloai, nam, soluong } = data;

    if (!ma?.trim() || !ten?.trim() || !tacgia?.trim() || !theloai?.trim()) {
        return 'Vui long nhap day du thong tin sach!';
    }

    const year = Number(nam);
    const quantity = Number(soluong);

    if (!Number.isInteger(year) || year < 1000 || year > new Date().getFullYear()) {
        return 'Nam xuat ban khong hop le!';
    }

    if (!Number.isInteger(quantity) || quantity < 0) {
        return 'So luong phai la so nguyen khong am!';
    }

    return '';
}

exports.list = (req, res) => {
    const q = req.query.q || '';
    const books = q ? Book.search(q) : Book.getAll();
    res.render('books', { books, q });
};

exports.detail = (req, res) => {
    const book = Book.getById(req.params.id);
    if (!book) return res.status(404).send('Khong tim thay sach!');
    res.render('detail', { book });
};

exports.showAdd = (req, res) => {
    res.render('form', { book: {}, title: 'Them sach moi', action: '/books', error: '' });
};

exports.add = (req, res) => {
    const error = validate(req.body);
    if (error) {
        return res.status(400).render('form', {
            book: req.body, title: 'Them sach moi',
            action: '/books', error
        });
    }

    if (Book.getAll().some(b => b.ma.toLowerCase() === req.body.ma.trim().toLowerCase())) {
        return res.status(400).render('form', {
            book: req.body, title: 'Them sach moi',
            action: '/books', error: 'Ma sach da ton tai!'
        });
    }

    Book.add({
        ma: req.body.ma.trim(),
        ten: req.body.ten.trim(),
        tacgia: req.body.tacgia.trim(),
        theloai: req.body.theloai.trim(),
        nam: Number(req.body.nam),
        soluong: Number(req.body.soluong)
    });

    res.redirect('/books');
};

exports.showEdit = (req, res) => {
    const book = Book.getById(req.params.id);
    if (!book) return res.status(404).send('Khong tim thay sach!');
    res.render('form', {
        book, title: 'Cap nhat sach',
        action: `/books/${book.id}/edit`, error: ''
    });
};

exports.update = (req, res) => {
    const book = Book.getById(req.params.id);
    if (!book) return res.status(404).send('Khong tim thay sach!');

    const error = validate(req.body);
    if (error) {
        return res.status(400).render('form', {
            book: { ...req.body, id: book.id },
            title: 'Cap nhat sach',
            action: `/books/${book.id}/edit`,
            error
        });
    }

    const duplicate = Book.getAll().some(
        b => b.id !== book.id &&
        b.ma.toLowerCase() === req.body.ma.trim().toLowerCase()
    );

    if (duplicate) {
        return res.status(400).render('form', {
            book: { ...req.body, id: book.id },
            title: 'Cap nhat sach',
            action: `/books/${book.id}/edit`,
            error: 'Ma sach da ton tai!'
        });
    }

    Book.update(book.id, {
        ma: req.body.ma.trim(),
        ten: req.body.ten.trim(),
        tacgia: req.body.tacgia.trim(),
        theloai: req.body.theloai.trim(),
        nam: Number(req.body.nam),
        soluong: Number(req.body.soluong)
    });

    res.redirect('/books');
};

exports.remove = (req, res) => {
    Book.remove(req.params.id);
    res.redirect('/books');
};
