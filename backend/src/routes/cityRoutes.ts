import express from 'express';

const router = express.Router();

// 模拟的城市数据
const mockCities: string[] = [
  '北京',
  '上海',
  '广州',
  '深圳',
  '杭州',
  '南京',
  '成都',
  '重庆',
  '武汉',
  '西安',
  '天津',
  '苏州',
  '长沙',
  '青岛',
  '郑州',
  '大连',
  '厦门',
  '沈阳',
  '哈尔滨',
  '长春',
  '济南',
  '宁波',
  '温州',
  '福州',
  '合肥',
  '南昌',
  '昆明',
  '贵阳',
  '南宁',
  '拉萨',
  '乌鲁木齐',
  '兰州',
  '西宁',
  '银川',
  '呼和浩特',
  '香港',
  '澳门',
  '台北',
  '纽约',
  '伦敦',
  '东京',
  '巴黎',
  '悉尼',
  '洛杉矶',
  '芝加哥',
  '多伦多',
  '新加坡',
  '首尔',
  '曼谷',
  '迪拜'
];

/**
 * 搜索城市
 * GET /api/cities?query={searchTerm}
 */
router.get('/', async (req: express.Request, res: express.Response, next: express.NextFunction) => {
  try {
    const query = req.query.query as string || '';
    
    if (!query || query.length < 1) {
      return res.json([]);
    }
    
    // 过滤匹配的城市
    const matchingCities = mockCities.filter(city => 
      city.toLowerCase().includes(query.toLowerCase())
    );
    
    // 限制返回结果数量，避免过多数据
    const limitedResults = matchingCities.slice(0, 10);
    
    res.json(limitedResults);
  } catch (error) {
    next(error);
  }
});

export default router;