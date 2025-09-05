// 天气数据类型定义

export interface WeatherData {
  city: string
  temperature: number
  description: string
  humidity: number
  windSpeed: number
  feelsLike: number
  icon: string
  dateTime: string
  pressure: number
  visibility: number
}

export interface ForecastData {
  date: string
  temperature: number
  description: string
  icon: string
  humidity?: number
  windSpeed?: number
}

export interface City {
  id: string
  name: string
  country: string
  lat: number
  lon: number
}