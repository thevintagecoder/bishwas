import { Routes, Route, Navigate } from 'react-router-dom'
import { DemoProvider } from './state/DemoContext'
import Landing from './pages/Landing'

export default function App() {
  return (
    <DemoProvider>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </DemoProvider>
  )
}
