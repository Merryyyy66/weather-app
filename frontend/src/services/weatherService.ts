import axios from 'axios'
import { WeatherData, ForecastData } from '../types/weather'

// 创建axios实例
const apiClient = axios.create({
  baseURL: 'http://localhost:3000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// 请求拦截器
apiClient.interceptors.request.use(
  (config) => {
    // 可以在这里添加token等认证信息
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 响应拦截器
apiClient.interceptors.response.use(
  (response) => {
    return response.data
  },
  (error) => {
    // 统一错误处理
    if (error.response) {
      // 服务器返回错误状态码
      console.error('API Error:', error.response.status, error.response.data)
    } else if (error.request) {
      // 请求已发送但未收到响应
      console.error('Network Error:', error.request)
    } else {
      // 设置请求时发生错误
      console.error('Request Error:', error.message)
    }
    return Promise.reject(error)
  }
)

/**
 * 获取指定城市的当前天气信息
 * @param city 城市名称
 * @returns 当前天气数据
 */
export const getCurrentWeather = async (city: string): Promise<WeatherData> => {
  try {
    const response = await apiClient.get(`/weather/${city}`)
    return response as unknown as WeatherData
  } catch (error) {
    console.error('获取当前天气失败:', error)
    throw error
  }
}

/**
 * 获取指定城市的天气预报
 * @param city 城市名称
 * @param days 预报天数，默认为5天
 * @returns 天气预报数据数组
 */
export const getWeatherForecast = async (city: string, days: number = 5): Promise<ForecastData[]> => {
  try {
    const response = await apiClient.get(`/weather/forecast/${city}`, {
      params: { days }
    })
    return response as unknown as ForecastData[]
  } catch (error) {
    console.error('获取天气预报失败:', error)
    throw error
  }
}

/**
 * 搜索城市
 * @param query 搜索关键词
 * @returns 城市列表
 */
export const searchCities = async (query: string): Promise<string[]> => {
  try {
    const response = await apiClient.get('/cities', {
      params: { query }
    })
    return response as unknown as string[]
  } catch (error) {
    console.error('搜索城市失败:', error)
    throw error
  }
}

/**
 * 获取多个城市的天气信息
 * @param cities 城市名称数组
 * @returns 多个城市的天气数据
 */
export const getMultiCityWeather = async (cities: string[]): Promise<WeatherData[]> => {
  try {
    const promises = cities.map(city => getCurrentWeather(city))
    const results = await Promise.all(promises)
    return results
  } catch (error) {
    console.error('获取多个城市天气失败:', error)
    throw error
  }
}