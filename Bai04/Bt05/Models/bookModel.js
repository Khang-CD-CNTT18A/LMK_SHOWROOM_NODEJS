
let books = [
    { id: 1, ma: 'S001', ten: 'Lap trinh JavaScript', tacgia: 'lâm Minh Khang', theloai: 'Cong nghe', nam: 2022, soluong: 15 },
    { id: 2, ma: 'S002', ten: 'Lap trinh NodeJS', tacgia: 'trần quốc Huy', theloai: 'Cong nghe', nam: 2023, soluong: 12 },
    { id: 3, ma: 'S003', ten: 'Hoc HTML CSS', tacgia: 'Hà Văn Sâm', theloai: 'Cong nghe', nam: 2021, soluong: 20 },
    { id: 4, ma: 'S004', ten: 'Co so du lieu', tacgia: 'Pham Hoàng Hải', theloai: 'Cong nghe', nam: 2020, soluong: 10 },
    { id: 5, ma: 'S005', ten: 'Dac nhan tam', tacgia: 'Võ thành Phúc', theloai: 'Ky nang', nam: 2019, soluong: 18 },
    { id: 6, ma: 'S006', ten: 'Nha gia kim', tacgia: 'Nguyễn quốc huy', theloai: 'Tieu thuyet', nam: 2020, soluong: 8 },
    { id: 7, ma: 'S007', ten: 'Tu duy nhanh va cham', tacgia: 'Thành Danh', theloai: 'Ky nang', nam: 2018, soluong: 14 },
    { id: 8, ma: 'S008', ten: 'Mat biec', tacgia: 'Thanh tùng', theloai: 'Tieu thuyet', nam: 2017, soluong: 11 },
    { id: 9, ma: 'S009', ten: 'Clean Code', tacgia: 'Anh Tiên', theloai: 'Cong nghe', nam: 2021, soluong: 9 },
    { id: 10, ma: 'S010', ten: 'Dac diem cua nguoi thanh cong', tacgia: 'Kim Trúc', theloai: 'Ky nang', nam: 2022, soluong: 7 }
];

module.exports = {
    getAll: () => books,

    getById: (id) => books.find(book => book.id === Number(id)),

    add: (book) => {
        const newId = books.length
            ? Math.max(...books.map(b => b.id)) + 1
            : 1;
        books.push({ id: newId, ...book });
    },

    update: (id, data) => {
        const index = books.findIndex(book => book.id === Number(id));
        if (index === -1) return false;
        books[index] = { id: Number(id), ...data };
        return true;
    },

    remove: (id) => {
        const oldLength = books.length;
        books = books.filter(book => book.id !== Number(id));
        return books.length < oldLength;
    },

    search: (keyword) => {
        const q = keyword.toLowerCase();
        return books.filter(book =>
            book.ten.toLowerCase().includes(q) ||
            book.tacgia.toLowerCase().includes(q) ||
            book.theloai.toLowerCase().includes(q) ||
            book.ma.toLowerCase().includes(q)
        );
    }
};
