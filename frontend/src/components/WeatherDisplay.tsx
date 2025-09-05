import React from 'react'
import './WeatherDisplay.css'
import { WeatherData, ForecastData } from '../types/weather'

interface WeatherDisplayProps {
  weatherData: WeatherData
  forecastData: ForecastData[]
}

const WeatherDisplay: React.FC<WeatherDisplayProps> = ({ weatherData, forecastData }) => {
  const getWeatherIcon = (iconCode: string) => {
    // 简化版的天气图标映射
    switch (iconCode.toLowerCase()) {
      case 'sunny':
      case 'clear':
        return '☀️'
      case 'cloudy':
        return '☁️'
      case 'partly-cloudy':
        return '⛅'
      case 'rainy':
        return '🌧️'
      case 'stormy':
        return '⛈️'
      case 'snowy':
        return '❄️'
      case 'foggy':
        return '🌫️'
      default:
        return '🌤️'
    }
  }

  return (
    <div className="weather-display">
      {/* 当前天气信息 */}
      <div className="current-weather">
        <h2>{weatherData.city}</h2>
        <div className="weather-main">
          <span className="weather-icon">{getWeatherIcon(weatherData.icon)}</span>
          <div className="temperature">{weatherData.temperature}°C</div>
          <div className="feels-like">体感温度: {weatherData.feelsLike}°C</div>
        </div>
        <div className="weather-details">
          <div className="detail-item">
            <span className="detail-label">更新时间:</span>
            <span className="detail-value">{weatherData.dateTime}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">天气状况:</span>
            <span className="detail-value">{weatherData.description}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">湿度:</span>
            <span className="detail-value">{weatherData.humidity}%</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">风速:</span>
            <span className="detail-value">{weatherData.windSpeed} m/s</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">气压:</span>
            <span className="detail-value">{weatherData.pressure} hPa</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">能见度:</span>
            <span className="detail-value">{weatherData.visibility} km</span>
          </div>
        </div>
      </div>

      {/* 天气预报 */}
      {forecastData && forecastData.length > 0 && (
        <div className="forecast">
          <h3>天气预报</h3>
          <div className="forecast-list">
            {forecastData.map((day, index) => (
              <div key={index} className="forecast-item">
                <div className="forecast-date">{day.date}</div>
                <div className="forecast-icon">{getWeatherIcon(day.icon)}</div>
                <div className="forecast-temp">{day.temperature}°C</div>
                <div className="forecast-desc">{day.description}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default WeatherDisplay