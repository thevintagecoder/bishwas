import { Routes, Route } from 'react-router-dom'
import { DemoProvider } from './state/DemoContext'
import { LangProvider } from './i18n/LangContext'
import PrototypeBadge from './components/PrototypeBadge'

export default function App() {
  return (
    <DemoProvider>
      <Routes>
        <Route
          path="*"
          element={
            <LangProvider initial="en">
              <main className="p-8">
                <h1 className="text-4xl text-ink">Bishwas · বিশ্বাস</h1>
                <PrototypeBadge />
              </main>
            </LangProvider>
          }
        />
      </Routes>
    </DemoProvider>
  )
}
