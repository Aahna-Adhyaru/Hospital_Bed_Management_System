import { Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'

// Layouts
import UserLayout from './layouts/UserLayout'
import HospitalLayout from './layouts/HospitalLayout'

// Pages
import LandingPage from './pages/LandingPage'

// User pages
import UserHome from './pages/user/UserHome'
import HospitalList from './pages/user/HospitalList'
import HospitalDetail from './pages/user/HospitalDetail'

// Hospital pages
import HospitalLogin from './pages/hospital/HospitalLogin'
import HospitalDashboard from './pages/hospital/HospitalDashboard'
import UpdateBedAvailability from './pages/hospital/UpdateBedAvailability'
import BedStatusManagement from './pages/hospital/BedStatusManagement'
import ActivityLog from './pages/hospital/ActivityLog'

export default function App() {
  return (
    <ThemeProvider>
      <Routes>
        {/* Landing */}
        <Route path="/" element={<LandingPage />} />

        {/* User module */}
        <Route path="/user" element={<UserLayout />}>
          <Route index element={<UserHome />} />
          <Route path="hospitals" element={<HospitalList />} />
          <Route path="hospital/:id" element={<HospitalDetail />} />
        </Route>

        {/* Hospital module */}
        <Route path="/hospital/login" element={<HospitalLogin />} />
        <Route path="/hospital" element={<HospitalLayout />}>
          <Route index element={<Navigate to="/hospital/dashboard" replace />} />
          <Route path="dashboard" element={<HospitalDashboard />} />
          <Route path="update-beds" element={<UpdateBedAvailability />} />
          <Route path="bed-status" element={<BedStatusManagement />} />
          <Route path="activity-log" element={<ActivityLog />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </ThemeProvider>
  )
}
