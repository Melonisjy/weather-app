import { Routes, Route } from 'react-router-dom'
import { MainPage } from '@pages/main-page'
import { DetailPage } from '@pages/detail-page'

export const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<MainPage />} />
      <Route path="/detail/:locationId" element={<DetailPage />} />
    </Routes>
  )
}
