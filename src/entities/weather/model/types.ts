export interface WeatherData {
  location: string
  currentTemp: number
  minTemp: number
  maxTemp: number
  hourlyTemp: Array<{
    time: string
    temp: number
  }>
}
