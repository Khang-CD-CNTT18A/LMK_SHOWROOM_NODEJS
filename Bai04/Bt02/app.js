
const http = require('http');
const { URL } = require('url');

// Du lieu san pham LMK SHOWROOM
const products = [
  { id: 1, name: 'Lamborghini Revuelto', price: 45000000000, category: 'Supercar', image: '🏎️', description: 'Sieu xe hybrid V12 manh me den tu Y.' },
  { id: 2, name: 'Ferrari SF90 Stradale', price: 40000000000, category: 'Supercar', image: '🏎️', description: 'Sieu xe the thao hybrid voi hieu suat an tuong.' },
  { id: 3, name: 'Porsche 911 Turbo S', price: 18000000000, category: 'Sports Car', image: '🚗', description: 'Bieu tuong xe the thao cua Porsche.' },
  { id: 4, name: 'McLaren 750S', price: 25000000000, category: 'Supercar', image: '🏎️', description: 'Sieu xe Anh Quoc voi thiet ke khi dong hoc.' },
  { id: 5, name: 'Bugatti Chiron', price: 80000000000, category: 'Hypercar', image: '🚘', description: 'Hypercar noi tieng voi toc do cuc cao.' },
  { id: 6, name: 'Koenigsegg Jesko', price: 100000000000, category: 'Hypercar', image: '🏎️', description: 'Sieu xe hieu nang cao voi cong nghe tien tien.' },
  { id: 7, name: 'Mercedes-AMG GT', price: 12000000000, category: 'Sports Car', image: '🚗', description: 'Xe the thao sang trong den tu Duc.' },
  { id: 8, name: 'BMW M4 Competition', price: 7500000000, category: 'Sports Car', image: '🚙', description: 'Mau xe the thao ket hop suc manh va tien nghi.' },
  { id: 9, name: 'Audi R8 V10', price: 17000000000, category: 'Supercar', image: '🏎️', description: 'Sieu xe dong co V10 voi am thanh dac trung.' },
  { id: 10, name: 'Aston Martin DB12', price: 20000000000, category: 'Grand Tourer', image: '🚘', description: 'Xe grand tourer sang trong va dang cap.' }
];

// Dinh dang gia tien
function formatPrice(price) {
  return price.toLocaleString('vi-VN') + ' VNĐ';
}

// Giao dien HTML chung
function layout(title, content) {
  return `
  <!DOCTYPE html>
  <html lang="vi">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title} | LMK SHOWROOM</title>
    <style>
      * { box-sizing: border-box; }
      body {
        margin: 0;
        font-family: Arial, sans-serif;
        background: #10141c;
        color: #fff;
      }
      header {
        background: #080b11;
        padding: 24px 8%;
        border-bottom: 2px solid #d4af37;
      }
      .logo { color: #d4af37; font-size: 28px; font-weight: bold; }
      .tagline { color: #aaa; margin-top: 6px; font-size: 12px; letter-spacing: 3px; }
      nav { margin-top: 20px; }
      nav a {
        color: white;
        text-decoration: none;
        margin-right: 22px;
        font-weight: bold;
      }
      nav a:hover { color: #d4af37; }
      .container { width: 85%; max-width: 1200px; margin: 35px auto; }
      .hero {
        padding: 35px;
        border: 1px solid #d4af37;
        border-radius: 12px;
        background: linear-gradient(120deg, #242b38, #10141c);
        margin-bottom: 30px;
      }
      .hero h1 { color: #d4af37; font-size: 34px; }
      .hero p { color: #ccc; }
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
        gap: 22px;
      }
      .card {
        background: #1b222e;
        border: 1px solid #343d4c;
        border-radius: 12px;
        padding: 20px;
        transition: 0.2s;
      }
      .card:hover { border-color: #d4af37; transform: translateY(-4px); }
      .car-image { font-size: 55px; text-align: center; padding: 15px; }
      .card h3 { color: #d4af37; min-height: 45px; }
      .price { color: #fff; font-weight: bold; margin: 12px 0; }
      .category { color: #aaa; font-size: 13px; }
      .btn {
        display: inline-block;
        background: #d4af37;
        color: #10141c;
        padding: 10px 16px;
        border-radius: 6px;
        text-decoration: none;
        font-weight: bold;
        margin-top: 10px;
      }
      .btn:hover { background: #f2d675; }
      .detail {
        background: #1b222e;
        padding: 30px;
        border: 1px solid #d4af37;
        border-radius: 12px;
      }
      .detail .car-image { font-size: 90px; }
      .detail h1 { color: #d4af37; }
      .search-form { margin: 25px 0; display: flex; gap: 10px; flex-wrap: wrap; }
      input {
        padding: 12px;
        border: 1px solid #555;
        border-radius: 6px;
        background: #1b222e;
        color: white;
        min-width: 220px;
      }
      button {
        padding: 12px 20px;
        background: #d4af37;
        border: none;
        border-radius: 6px;
        font-weight: bold;
        cursor: pointer;
      }
      .message {
        background: #351e22;
        border: 1px solid #d45b5b;
        padding: 25px;
        border-radius: 10px;
        color: #ffaaaa;
      }
      footer {
        text-align: center;
        padding: 25px;
        color: #999;
        border-top: 1px solid #343d4c;
        margin-top: 50px;
      }
      @media(max-width: 600px) {
        .container { width: 92%; }
        header { padding: 20px 5%; }
        .hero h1 { font-size: 25px; }
        nav a { display: inline-block; margin-bottom: 10px; }
      }
    </style>
  </head>
  <body>
    <header>
      <div class="logo">LMK SHOWROOM</div>
      <div class="tagline">LUXURY CAR COLLECTION</div>
      <nav>
        <a href="/products">Trang chủ</a>
        <a href="/products">Danh sách xe</a>
        <a href="/search?name=">Tìm kiếm</a>
        <a href="/filter?maxPrice=20000000000">Lọc theo giá</a>
      </nav>
    </header>
    <main class="container">${content}</main>
    <footer>© 2026 LMK SHOWROOM | Luxury Cars - Premium Experience</footer>
  </body>
  </html>`;
}

// Tao the san pham
function productCard(product) {
  return `
    <div class="card">
      <div class="car-image">${product.image}</div>
      <h3>${product.name}</h3>
      <p class="category">${product.category}</p>
      <p class="price">${formatPrice(product.price)}</p>
      <a class="btn" href="/products/${product.id}">Xem chi tiet</a>
    </div>`;
}

// Tao trang danh sach
function productList(list, title) {
  if (list.length === 0) {
    return layout(title, `
      <div class="message">
        <h2>Khong tim thay san pham!</h2>
        <p>Vui long thu lai voi tu khoa hoac muc gia khac.</p>
        <a class="btn" href="/products">Quay lai danh sach xe</a>
      </div>`);
  }

  return layout(title, `
    <section class="hero">
      <h1>${title}</h1>
      <p>Kham pha bo suu tap xe sang va sieu xe dang cap tai LMK SHOWROOM.</p>
      <p>Hien co ${list.length} mau xe trong danh sach.</p>
    </section>
    <form class="search-form" action="/search" method="GET">
      <input type="text" name="name" placeholder="Nhap ten xe can tim...">
      <button type="submit">Tim kiem</button>
    </form>
    <form class="search-form" action="/filter" method="GET">
      <input type="number" name="maxPrice" placeholder="Gia toi da (VD: 20000000000)">
      <button type="submit">Loc gia</button>
    </form>
    <div class="grid">${list.map(productCard).join('')}</div>
  `);
}

// Tao HTTP server
const server = http.createServer((req, res) => {
  const parsedUrl = new URL(req.url, `http://${req.headers.host}`);
  const pathname = parsedUrl.pathname;

  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });

  // Trang danh sach san pham
  if (pathname === '/products') {
    res.end(productList(products, 'BO SUU TAP XE'));
  }

  // Trang chi tiet san pham
  else if (pathname.startsWith('/products/')) {
    const id = Number(pathname.split('/')[2]);
    const product = products.find(item => item.id === id);

    if (!product) {
      res.end(layout('Khong tim thay', `
        <div class="message">
          <h2>Khong tim thay xe!</h2>
          <p>Ma san pham khong ton tai trong LMK SHOWROOM.</p>
          <a class="btn" href="/products">Quay lai</a>
        </div>`));
    } else {
      res.end(layout(product.name, `
        <div class="detail">
          <div class="car-image">${product.image}</div>
          <h1>${product.name}</h1>
          <p class="category">Danh muc: ${product.category}</p>
          <h2 class="price">${formatPrice(product.price)}</h2>
          <p>${product.description}</p>
          <p><strong>Ma san pham:</strong> LMK-${String(product.id).padStart(3, '0')}</p>
          <a class="btn" href="/products">Quay lai danh sach</a>
        </div>`));
    }
  }

  // Tim kiem san pham theo ten
  else if (pathname === '/search') {
    const keyword = (parsedUrl.searchParams.get('name') || '').trim().toLowerCase();
    const result = products.filter(item =>
      item.name.toLowerCase().includes(keyword)
    );

    res.end(productList(result, `KET QUA TIM KIEM: ${keyword || 'TAT CA XE'}`));
  }

  // Loc san pham theo gia
  else if (pathname === '/filter') {
    const maxPrice = parsedUrl.searchParams.get('maxPrice');

    if (maxPrice === null || maxPrice.trim() === '' || !Number.isFinite(Number(maxPrice)) || Number(maxPrice) < 0) {
      res.end(layout('Loi loc gia', `
        <div class="message">
          <h2>Gia loc khong hop le!</h2>
          <p>Vui long nhap mot muc gia toi da hop le.</p>
          <a class="btn" href="/products">Quay lai</a>
        </div>`));
    } else {
      const result = products.filter(item => item.price <= Number(maxPrice));
      res.end(productList(result, `XE CO GIA DUOI ${formatPrice(Number(maxPrice))}`));
    }
  }

  // Duong dan khong ton tai
  else {
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(layout('404 - Not Found', `
      <div class="message">
        <h1>404 - KHONG TIM THAY TRANG</h1>
        <p>Duong dan ban truy cap khong ton tai.</p>
        <a class="btn" href="/products">Ve trang chu</a>
      </div>`));
  }
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, '0.0.0.0', () => {
  console.log(`LMK SHOWROOM dang chay tai cong ${PORT}`);
});
