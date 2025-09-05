import express from 'express';
import { getCurrentWeather, getWeatherForecast } from '../services/weatherService';

const router = express.Router();

// 获取当前天气 - 适配前端路径
router.get('/:city', async (req, res, next) => {
  try {
    const city = req.params.city;
    const weatherData = await getCurrentWeather(city);
    res.json(weatherData);
  } catch (error) {
    next(error);
  }
});

// 获取当前天气 - 保留原有路径兼容
router.get('/current/:city', async (req, res, next) => {
  try {
    const city = req.params.city;
    const weatherData = await getCurrentWeather(city);
    res.json(weatherData);
  } catch (error) {
    next(error);
  }
});

// 获取5天天气预报
router.get('/forecast/:city', async (req, res, next) => {
  try {
    const city = req.params.city;
    const forecastData = await getWeatherForecast(city);
    res.json(forecastData);
  } catch (error) {
    next(error);
  }
});

// 获取历史天气（模拟实现）
router.get('/history/:city', async (req, res, next) => {
  try {
    const city = req.params.city;
    const days = parseInt(req.query.days as string) || 7;
    
    // 模拟历史天气数据
    const historyData = [];
    
    for (let i = days; i > 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      
      historyData.push({
        date: date.toISOString().split('T')[0],
        temp: Math.floor(Math.random() * 30) + 10,
        humidity: Math.floor(Math.random() * 50) + 30,
        description: ['晴朗', '多云', '小雨', '阴天'][Math.floor(Math.random() * 4)],
        icon: '01d'
      });
    }
    
    res.json(historyData);
  } catch (error) {
    next(error);
  }
});

export default router;