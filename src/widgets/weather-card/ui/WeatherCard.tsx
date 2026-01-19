interface WeatherCardProps {
  locationName: string
}

export const WeatherCard = ({ locationName }: WeatherCardProps) => {
  return (
    <div>
      <h2>{locationName}</h2>
    </div>
  )
}
