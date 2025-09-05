import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import weatherRoutes from './routes/weatherRoutes';
import authRoutes from './routes/authRoutes';
import userRoutes from './routes/userRoutes';
import cityRoutes from './routes/cityRoutes';
import errorHandler from './middleware/errorHandler';

// 加载环境变量
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(cors());
app.use(express.json());

// 路由
app.use('/api/weather', weatherRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/cities', cityRoutes);

// 错误处理中间件
app.use(errorHandler);

// 连接数据库或使用模拟模式
const startServer = () => {
  // 启动服务器
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log('由于MongoDB连接失败，使用模拟数据库模式');
    console.log('API端点:');
    console.log('  GET  /api/weather/current/:city - 获取当前天气');
    console.log('  GET  /api/weather/forecast/:city - 获取5天预报');
    console.log('  GET  /api/weather/history/:city - 获取历史天气');
    console.log('  GET  /api/cities?query={term} - 搜索城市');
  });
};

// 尝试连接MongoDB
mongoose.connect(process.env.MONGODB_URI || '')
  .then(() => {
    console.log('MongoDB connected successfully');
    startServer();
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error);
    console.log('启动模拟数据库模式...');
    startServer();
  });