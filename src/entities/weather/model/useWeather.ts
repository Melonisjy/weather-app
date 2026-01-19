import { useQuery } from '@tanstack/react-query'
import { WeatherData } from './types'

export const useWeather = (location: string) => {
  return useQuery<WeatherData>({
    queryKey: ['weather', location],
    queryFn: async () => {
      // TODO: API 호출 구현
      throw new Error('Not implemented')
    },
  })
}
