/**
 * 格式化温度显示
 * @param temperature 温度值
 * @param unit 温度单位，默认为摄氏度 'C'
 * @returns 格式化后的温度字符串
 */
export const formatTemperature = (temperature: number, unit: 'C' | 'F' = 'C'): string => {
  const temp = typeof temperature === 'number' ? temperature : parseFloat(temperature as unknown as string)
  return `${temp.toFixed(1)}°${unit}`
}

/**
 * 格式化日期显示
 * @param date 日期对象或日期字符串
 * @param format 格式化模式，默认为 'MM-DD'
 * @returns 格式化后的日期字符串
 */
export const formatDate = (date: Date | string, format: string = 'MM-DD'): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date
  
  const year = dateObj.getFullYear()
  const month = String(dateObj.getMonth() + 1).padStart(2, '0')
  const day = String(dateObj.getDate()).padStart(2, '0')
  const hour = String(dateObj.getHours()).padStart(2, '0')
  const minute = String(dateObj.getMinutes()).padStart(2, '0')
  const second = String(dateObj.getSeconds()).padStart(2, '0')
  
  const dateMap: Record<string, string> = {
    'YYYY': year.toString(),
    'MM': month,
    'DD': day,
    'HH': hour,
    'mm': minute,
    'ss': second
  }
  
  let formattedDate = format
  for (const [key, value] of Object.entries(dateMap)) {
    formattedDate = formattedDate.replace(key, value)
  }
  
  return formattedDate
}

/**
 * 格式化风力显示
 * @param windSpeed 风速值（m/s）
 * @returns 格式化后的风力字符串
 */
export const formatWindSpeed = (windSpeed: number): string => {
  const speed = typeof windSpeed === 'number' ? windSpeed : parseFloat(windSpeed as unknown as string)
  return `${speed.toFixed(1)} m/s`
}

/**
 * 格式化湿度显示
 * @param humidity 湿度值（%）
 * @returns 格式化后的湿度字符串
 */
export const formatHumidity = (humidity: number): string => {
  const hum = typeof humidity === 'number' ? humidity : parseFloat(humidity as unknown as string)
  return `${hum.toFixed(0)}%`
}

/**
 * 格式化气压显示
 * @param pressure 气压值（hPa）
 * @returns 格式化后的气压字符串
 */
export const formatPressure = (pressure: number): string => {
  const press = typeof pressure === 'number' ? pressure : parseFloat(pressure as unknown as string)
  return `${press.toFixed(0)} hPa`
}

/**
 * 格式化能见度显示
 * @param visibility 能见度值（km）
 * @returns 格式化后的能见度字符串
 */
export const formatVisibility = (visibility: number): string => {
  const vis = typeof visibility === 'number' ? visibility : parseFloat(visibility as unknown as string)
  return `${vis.toFixed(1)} km`
}

/**
 * 格式化时间显示（仅显示时分）
 * @param date 日期对象或日期字符串
 * @returns 格式化后的时间字符串
 */
export const formatTime = (date: Date | string): string => {
  return formatDate(date, 'HH:mm')
}

/**
 * 格式化完整的日期时间
 * @param date 日期对象或日期字符串
 * @returns 格式化后的日期时间字符串
 */
export const formatDateTime = (date: Date | string): string => {
  return formatDate(date, 'YYYY-MM-DD HH:mm')
}

/**
 * 转换摄氏度到华氏度
 * @param celsius 摄氏度值
 * @returns 华氏度值
 */
export const celsiusToFahrenheit = (celsius: number): number => {
  return (celsius * 9/5) + 32
}

/**
 * 转换华氏度到摄氏度
 * @param fahrenheit 华氏度值
 * @returns 摄氏度值
 */
export const fahrenheitToCelsius = (fahrenheit: number): number => {
  return (fahrenheit - 32) * 5/9
}