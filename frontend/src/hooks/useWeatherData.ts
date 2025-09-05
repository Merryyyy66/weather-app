import { useState, useEffect, useCallback } from 'react'
import { getCurrentWeather, getWeatherForecast } from '../services/weatherService'
import { WeatherData as WeatherDataType, ForecastData as ForecastDataType } from '../types/weather'

interface UseWeatherDataResult {
  weatherData: WeatherDataType | null
  forecastData: ForecastDataType[]
  loading: boolean
  error: string
  fetchWeatherData: (city: string) => Promise<void>
  clearWeatherData: () => void
}

/**
 * 自定义钩子，用于管理天气数据的获取和状态
 * @returns 天气数据、加载状态、错误信息以及操作函数
 */
const useWeatherData = (): UseWeatherDataResult => {
  const [weatherData, setWeatherData] = useState<WeatherDataType | null>(null)
  const [forecastData, setForecastData] = useState<ForecastDataType[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // 获取天气数据的函数
  const fetchWeatherData = useCallback(async (city: string) => {
    if (!city.trim()) {
      setError('请输入有效的城市名称')
      return
    }

    setLoading(true)
    setError('')
    
    try {
      // 并行获取当前天气和天气预报数据
      const [weatherResponse, forecastResponse] = await Promise.all([
        getCurrentWeather(city),
        getWeatherForecast(city)
      ])
      
      setWeatherData(weatherResponse)
      setForecastData(forecastResponse)
    } catch (err) {
      setError('获取天气数据失败，请检查城市名称或稍后再试')
      console.error('Weather data fetch error:', err)
    } finally {
      setLoading(false)
    }
  }, [])

  // 清除天气数据的函数
  const clearWeatherData = useCallback(() => {
    setWeatherData(null)
    setForecastData([])
    setError('')
  }, [])

  // 组件卸载时清理副作用
  useEffect(() => {
    return () => {
      // 可以在这里添加清理逻辑
    }
  }, [])

  return {
    weatherData,
    forecastData,
    loading,
    error,
    fetchWeatherData,
    clearWeatherData
  }
}

export default useWeatherData