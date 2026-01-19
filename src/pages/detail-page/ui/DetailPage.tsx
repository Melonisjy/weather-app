import { useParams } from 'react-router-dom'

export const DetailPage = () => {
  const { locationId } = useParams<{ locationId: string }>()

  return (
    <div>
      <h1>Detail Page</h1>
      <p>Location ID: {locationId}</p>
    </div>
  )
}
