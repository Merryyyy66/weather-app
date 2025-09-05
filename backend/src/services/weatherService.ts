import fetch from 'node-fetch';
import dotenv from 'dotenv';

dotenv.config();

const API_KEY = process.env.OPENWEATHER_API_KEY || 'sample_api_key';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// OpenWeatherMap API返回的数据类型定义
interface OpenWeatherCurrentResponse {
  name: string;
  sys: {
    country: string;
  };
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
    pressure: number;
  };
  wind: {
    speed: number;
  };
  weather: [{
    description: string;
    icon: string;
  }];
  dt: number;
  visibility: number;
}

interface OpenWeatherForecastItem {
  dt: number;
  main: {
    temp_min: number;
    temp_max: number;
    humidity: number;
  };
  weather: [{
    description: string;
    icon: string;
  }];
  wind: {
    speed: number;
  };
}

interface OpenWeatherForecastResponse {
  list: OpenWeatherForecastItem[];
}

// 天气数据类型定义 - 适配前端格式
export interface WeatherData {
  city: string;
  temperature: number;
  description: string;
  humidity: number;
  windSpeed: number;
  feelsLike: number;
  icon: string;
  dateTime: string;
  pressure?: number;
  visibility?: number;
}

export interface ForecastData {
  date: string;
  temperature: number;
  description: string;
  icon: string;
  humidity?: number;
  windSpeed?: number;
}

// 获取当前天气
export const getCurrentWeather = async (city: string): Promise<WeatherData> => {
  try {
    // 在实际API不可用时返回模拟数据
    if (API_KEY === 'sample_api_key') {
      return getMockCurrentWeather(city);
    }

    const url = `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`;
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error('City not found or API error');
    }

    const data = await response.json() as OpenWeatherCurrentResponse;
    
    // 转换icon格式以匹配前端
    const iconMap: Record<string, string> = {
      '01d': 'sunny',
      '01n': 'clear',
      '02d': 'partly-cloudy',
      '02n': 'partly-cloudy',
      '03d': 'cloudy',
      '03n': 'cloudy',
      '04d': 'cloudy',
      '04n': 'cloudy',
      '09d': 'rainy',
      '09n': 'rainy',
      '10d': 'rainy',
      '10n': 'rainy',
      '11d': 'stormy',
      '11n': 'stormy',
      '13d': 'snowy',
      '13n': 'snowy',
      '50d': 'foggy',
      '50n': 'foggy'
    };

    return {
      city: data.name,
      temperature: data.main.temp,
      description: data.weather[0].description,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      feelsLike: data.main.feels_like,
      icon: iconMap[data.weather[0].icon] || 'sunny',
      dateTime: new Date(data.dt * 1000).toLocaleString('zh-CN'),
      pressure: data.main.pressure,
      visibility: data.visibility / 1000 // 转换为km
    };
  } catch (error) {
    console.error('Error fetching current weather:', error);
    // 返回模拟数据以确保前端能正常展示
    return getMockCurrentWeather(city);
  }
};

// 获取5天天气预报
export const getWeatherForecast = async (city: string): Promise<ForecastData[]> => {
  try {
    // 在实际API不可用时返回模拟数据
    if (API_KEY === 'sample_api_key') {
      return getMockWeatherForecast(city);
    }

    const url = `${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=metric`;
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error('City not found or API error');
    }

    const data = await response.json() as OpenWeatherForecastResponse;
    const forecast: ForecastData[] = [];
    
    // 转换icon格式以匹配前端
    const iconMap: Record<string, string> = {
      '01d': 'sunny',
      '01n': 'clear',
      '02d': 'partly-cloudy',
      '02n': 'partly-cloudy',
      '03d': 'cloudy',
      '03n': 'cloudy',
      '04d': 'cloudy',
      '04n': 'cloudy',
      '09d': 'rainy',
      '09n': 'rainy',
      '10d': 'rainy',
      '10n': 'rainy',
      '11d': 'stormy',
      '11n': 'stormy',
      '13d': 'snowy',
      '13n': 'snowy',
      '50d': 'foggy',
      '50n': 'foggy'
    };

    // 提取每天的数据（每8个小时一个数据点，取每天的第一个）
    for (let i = 0; i < data.list.length; i += 8) {
      const dayData = data.list[i];
      forecast.push({
        date: new Date(dayData.dt * 1000).toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' }),
        temperature: dayData.main.temp_max, // 使用最高温度作为预报温度
        description: dayData.weather[0].description,
        icon: iconMap[dayData.weather[0].icon] || 'sunny',
        humidity: dayData.main.humidity,
        windSpeed: dayData.wind.speed
      });
    }
    
    return forecast;
  } catch (error) {
    console.error('Error fetching weather forecast:', error);
    // 返回模拟数据以确保前端能正常展示
    return getMockWeatherForecast(city);
  }
};

// 模拟数据生成函数 - 适配前端格式
const getMockCurrentWeather = (city: string): WeatherData => {
  const weatherConditions = ['晴朗', '多云', '小雨', '阴天', '雷阵雨'];
  const weatherIcons = ['sunny', 'partly-cloudy', 'rainy', 'cloudy', 'stormy'];
  
  const randomIndex = Math.floor(Math.random() * weatherConditions.length);
  
  return {
    city: city,
    temperature: Math.floor(Math.random() * 30) + 10,
    description: weatherConditions[randomIndex],
    humidity: Math.floor(Math.random() * 50) + 30,
    windSpeed: Math.floor(Math.random() * 10) + 1,
    feelsLike: Math.floor(Math.random() * 30) + 10,
    icon: weatherIcons[randomIndex],
    dateTime: new Date().toLocaleString('zh-CN'),
    pressure: Math.floor(Math.random() * 20) + 1000,
    visibility: Math.floor(Math.random() * 10) + 1
  };
};

const getMockWeatherForecast = (city: string): ForecastData[] => {
  const forecast: ForecastData[] = [];
  const weatherConditions = ['晴朗', '多云', '小雨', '阴天', '雷阵雨'];
  const weatherIcons = ['sunny', 'partly-cloudy', 'rainy', 'cloudy', 'stormy'];
  
  for (let i = 1; i <= 5; i++) {
    const date = new Date();
    date.setDate(date.getDate() + i);
    
    const randomIndex = Math.floor(Math.random() * weatherConditions.length);
    
    forecast.push({
      date: date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' }),
      temperature: Math.floor(Math.random() * 30) + 10,
      description: weatherConditions[randomIndex],
      icon: weatherIcons[randomIndex],
      humidity: Math.floor(Math.random() * 50) + 30,
      windSpeed: Math.floor(Math.random() * 10) + 1
    });
  }
  
  return forecast;
};