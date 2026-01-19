import { Location } from '@entities/location'

export interface Favorite {
  id: string
  location: Location
  alias: string
  createdAt: string
}
