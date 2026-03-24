import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'

export default function UserLayout() {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)]">
      <Navbar variant="user" />
      <main>
        <Outlet />
      </main>
    </div>
  )
}
