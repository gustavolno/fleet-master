import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import MobileNav from './MobileNav'
import { ToastProvider } from '../ui'

export default function Layout() {
  return (
    <ToastProvider>
      <div className="min-h-screen">
        <Sidebar />
        <MobileNav />
        
        {/* Main Content */}
        <main className="lg:ml-60 min-h-screen pt-16 lg:pt-6 pb-8 transition-all duration-300">
          <Outlet />
        </main>
      </div>
    </ToastProvider>
  )
}
