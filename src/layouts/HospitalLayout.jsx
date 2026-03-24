import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'

export default function HospitalLayout() {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)]">
      <Navbar variant="hospital" />
      <main>
        <Outlet />
      </main>
    </div>
  )
}
