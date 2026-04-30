import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import HumanScanPage from './pages/HumanScanPage'
import UploadMedicinePage from './pages/UploadMedicinePage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"                element={<Dashboard />} />
        <Route path="/human-scan"      element={<HumanScanPage />} />
        <Route path="/upload-medicine" element={<UploadMedicinePage />} />
      </Routes>
    </BrowserRouter>
  )
}
