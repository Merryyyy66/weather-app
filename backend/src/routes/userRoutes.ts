import express from 'express';
import jwt from 'jsonwebtoken';
import User, { IUser } from '../models/User';
import dotenv from 'dotenv';

// 定义请求和响应的类型扩展
declare global {
  namespace Express {
    interface Request {
      user?: IUser;
    }
  }
}

dotenv.config();
const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'sample_jwt_secret';

// JWT认证中间件
const authMiddleware = async (req: any, res: express.Response, next: express.NextFunction) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
      return res.status(401).json({ message: '未提供认证令牌' });
    }

    const decoded: any = jwt.verify(token, JWT_SECRET);
    const user = await User.findById(decoded.id);
    
    if (!user) {
      return res.status(401).json({ message: '用户不存在' });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ message: '认证令牌无效' });
  }
};

// 获取用户收藏的城市
router.get('/favorites', authMiddleware, async (req: any, res, next) => {
  try {
    res.json(req.user.favorites);
  } catch (error) {
    next(error);
  }
});

// 添加收藏城市
router.post('/favorites', authMiddleware, async (req: any, res, next) => {
  try {
    const { name, country } = req.body;
    
    if (!name || !country) {
      return res.status(400).json({ message: '城市名称和国家不能为空' });
    }

    // 检查城市是否已在收藏列表中
    const isAlreadyFavorite = req.user.favorites.some(
      (city: any) => city.name.toLowerCase() === name.toLowerCase() && city.country.toLowerCase() === country.toLowerCase()
    );

    if (isAlreadyFavorite) {
      return res.status(400).json({ message: '该城市已经在收藏列表中' });
    }

    // 添加新的收藏城市
    req.user.favorites.push({ name, country });
    await req.user.save();

    res.status(201).json(req.user.favorites);
  } catch (error) {
    next(error);
  }
});

// 删除收藏城市
router.delete('/favorites/:cityName', authMiddleware, async (req: any, res, next) => {
  try {
    const cityName = req.params.cityName;
    
    const initialLength = req.user.favorites.length;
    req.user.favorites = req.user.favorites.filter(
      (city: any) => city.name.toLowerCase() !== cityName.toLowerCase()
    );

    if (req.user.favorites.length === initialLength) {
      return res.status(404).json({ message: '未找到该收藏城市' });
    }

    await req.user.save();
    res.json(req.user.favorites);
  } catch (error) {
    next(error);
  }
});

export default router;