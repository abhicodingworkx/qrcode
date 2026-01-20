import { Route, Routes, Navigate } from 'react-router-dom'
import HomePage from './pages/HomePage'
import RedirectPage from './pages/RedirectPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/redirect" element={<RedirectPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}