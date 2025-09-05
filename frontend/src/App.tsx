import { useEffect } from 'react'
import './App.css'
import WeatherDisplay from './components/WeatherDisplay'
import CitySearch from './components/CitySearch'
import useWeatherData from './hooks/useWeatherData'

function App() {
  const { weatherData, forecastData, loading, error, fetchWeatherData } = useWeatherData()

  // 可以在这里添加一些初始化逻辑
  useEffect(() => {
    // 默认加载北京的天气数据作为示例
    fetchWeatherData('北京')
  }, [fetchWeatherData])

  return (
    <div className="app-container">
      <h1>天气应用</h1>
      <CitySearch onSearch={fetchWeatherData} />
      
      {error && <div className="error-message">{error}</div>}
      
      {loading ? (
        <div className="loading">加载中...</div>
      ) : weatherData ? (
        <WeatherDisplay 
          weatherData={weatherData} 
          forecastData={forecastData} 
        />
      ) : (
        <div className="initial-message">请搜索一个城市以查看天气信息</div>
      )}
    </div>
  )
}

export default App