import { Routes, Route, Navigate } from 'react-router-dom'
import { DemoProvider } from './state/DemoContext'
import Landing from './pages/Landing'
import PhoneFrame from './layouts/PhoneFrame'
import Onboarding from './pages/app/Onboarding'
import Home from './pages/app/Home'
import Khata from './pages/app/Khata'
import LinkData from './pages/app/LinkData'
import Passport from './pages/app/Passport'
import Circle from './pages/app/Circle'
import Loans from './pages/app/Loans'
import SecondLook from './pages/app/SecondLook'
import LenderLayout from './layouts/LenderLayout'
import Applicants from './pages/lender/Applicants'
import ApplicantDetail from './pages/lender/ApplicantDetail'
import Circles from './pages/lender/Circles'
import Warnings from './pages/lender/Warnings'
import Fairness from './pages/lender/Fairness'

export default function App() {
  return (
    <DemoProvider>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/app" element={<PhoneFrame />}>
          <Route index element={<Navigate to="/app/onboarding" replace />} />
          <Route path="onboarding" element={<Onboarding />} />
          <Route path="home" element={<Home />} />
          <Route path="khata" element={<Khata />} />
          <Route path="link" element={<LinkData />} />
          <Route path="passport" element={<Passport />} />
          <Route path="circle" element={<Circle />} />
          <Route path="loans" element={<Loans />} />
          <Route path="second-look" element={<SecondLook />} />
        </Route>
        <Route path="/lender" element={<LenderLayout />}>
          <Route index element={<Navigate to="/lender/applicants" replace />} />
          <Route path="applicants" element={<Applicants />} />
          <Route path="applicants/:id" element={<ApplicantDetail />} />
          <Route path="circles" element={<Circles />} />
          <Route path="warnings" element={<Warnings />} />
          <Route path="fairness" element={<Fairness />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </DemoProvider>
  )
}
