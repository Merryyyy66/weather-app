import { WeatherData as WeatherDataType, ForecastData as ForecastDataType } from '../types/weather'

// 模拟当前天气数据
export const mockCurrentWeather: WeatherData = {
  city: '北京',
  temperature: 25,
  description: '晴朗',
  humidity: 45,
  windSpeed: 3.2,
  feelsLike: 27,
  icon: 'sunny',
  dateTime: new Date().toLocaleString('zh-CN'),
  pressure: 1013,
  visibility: 10
}

// 模拟天气预报数据
export const mockWeatherForecast: ForecastData[] = [
  {
    date: '今天',
    temperature: 25,
    description: '晴朗',
    icon: 'sunny',
    humidity: 45,
    windSpeed: 3.2
  },
  {
    date: '明天',
    temperature: 27,
    description: '多云',
    icon: 'partly-cloudy',
    humidity: 50,
    windSpeed: 2.8
  },
  {
    date: '后天',
    temperature: 23,
    description: '小雨',
    icon: 'rainy',
    humidity: 75,
    windSpeed: 4.1
  },
  {
    date: '第4天',
    temperature: 21,
    description: '阴天',
    icon: 'cloudy',
    humidity: 65,
    windSpeed: 3.5
  },
  {
    date: '第5天',
    temperature: 26,
    description: '晴朗',
    icon: 'sunny',
    humidity: 40,
    windSpeed: 2.9
  }
]

// 模拟城市搜索结果
export const mockCities = [
  '北京',
  '上海',
  '广州',
  '深圳',
  '杭州',
  '成都',
  '武汉',
  '西安',
  '南京',
  '重庆'
]

// 模拟多城市天气数据
export const mockMultiCityWeather: WeatherData[] = [
  {
    ...mockCurrentWeather,
    city: '北京',
    temperature: 25
  },
  {
    ...mockCurrentWeather,
    city: '上海',
    temperature: 28,
    description: '多云',
    icon: 'partly-cloudy'
  },
  {
    ...mockCurrentWeather,
    city: '广州',
    temperature: 32,
    description: '炎热',
    icon: 'sunny'
  }
]

// 函数重载，使类型定义更准确
interface WeatherData extends WeatherDataType {}
interface ForecastData extends ForecastDataType {}

/**
 * 获取随机的温度波动
 * @param baseTemp 基础温度
 * @param range 波动范围
 * @returns 波动后的温度
 */
export const getRandomTemperature = (baseTemp: number, range: number = 2): number => {
  return Math.round((baseTemp + (Math.random() * range * 2 - range)) * 10) / 10
}

/**
 * 生成随机的天气描述
 * @returns 随机的天气描述
 */
export const getRandomWeatherDescription = (): string => {
  const descriptions = ['晴朗', '多云', '阴天', '小雨', '中雨', '大雨', '雷阵雨', '小雪', '中雪']
  return descriptions[Math.floor(Math.random() * descriptions.length)]
}

/**
 * 生成随机的天气图标
 * @returns 随机的天气图标
 */
export const getRandomWeatherIcon = (): string => {
  const icons = ['sunny', 'partly-cloudy', 'cloudy', 'rainy', 'stormy', 'snowy', 'foggy']
  return icons[Math.floor(Math.random() * icons.length)]
}