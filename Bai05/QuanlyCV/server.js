require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const taskRoutes = require('./routes/taskRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// Trang chủ kiểm tra server
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API QUAN LY CONG VIEC DANG HOAT DONG',
  });
});

// API công việc
app.use('/api/tasks', taskRoutes);

// Xử lý JSON không hợp lệ
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      success: false,
      message: 'Dữ liệu JSON không hợp lệ',
    });
  }

  return res.status(500).json({
    success: false,
    message: 'Lỗi máy chủ',
  });
});

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Server running at port ${PORT}`);
    });
  } catch (error) {
    console.error('Không thể khởi động server:', error);
    process.exit(1);
  }
};

startServer();