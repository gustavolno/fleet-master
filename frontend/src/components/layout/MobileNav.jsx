import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { 
  Menu, 
  X, 
  Truck, 
  LayoutDashboard, 
  Wrench, 
  FileBarChart, 
  Settings 
} from 'lucide-react'

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/manutencoes', icon: Wrench, label: 'Manutenções' },
  { to: '/relatorios', icon: FileBarChart, label: 'Relatórios' },
  { to: '/configuracoes', icon: Settings, label: 'Configurações' }
]

export default function MobileNav() {
  const [open, setOpen] = useState(false)

  return (
    <div className="lg:hidden">
      {/* Top Bar */}
      <header className="fixed top-0 left-0 right-0 h-16 z-50 bg-slate-900/95 backdrop-blur-sm border-b border-slate-800">
        <div className="flex items-center justify-between h-full px-5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center">
              <Truck className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-slate-100">
              Fleet<span className="text-blue-400">Master</span>
            </span>
          </div>
          
          <button
            onClick={() => setOpen(!open)}
            className="p-2 text-slate-400 hover:text-slate-200 transition-colors"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      {open && (
        <>        
          <div 
            className="fixed inset-0 top-16 bg-slate-950/80 backdrop-blur-sm z-40 animate-fade-in"
            onClick={() => setOpen(false)}
          />
          <nav className="fixed top-16 left-0 right-0 bg-slate-900 border-b border-slate-800 z-50 animate-slide-down">
            <div className="p-4 space-y-1">
              {navItems.map(item => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) => `
                    flex items-center gap-3 px-4 py-3 rounded-lg transition-colors
                    ${isActive 
                      ? 'bg-blue-500/20 text-blue-400' 
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                    }
                  `}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </NavLink>
              ))}
            </div>
          </nav>
        </>
      )}
    </div>
  )
}
