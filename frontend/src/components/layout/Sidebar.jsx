import { NavLink, useLocation } from 'react-router-dom'
import { 
  Truck, 
  LayoutDashboard, 
  Wrench, 
  FileBarChart, 
  Settings,
  ChevronLeft,
  Activity
} from 'lucide-react'
import { useState } from 'react'

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/manutencoes', icon: Wrench, label: 'Manutenções' },
  { to: '/relatorios', icon: FileBarChart, label: 'Relatórios' },
  { to: '/configuracoes', icon: Settings, label: 'Configurações' }
]

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()

  return (
    <aside className={`
      fixed left-0 top-0 h-screen z-40
      bg-slate-900/95 backdrop-blur-sm
      border-r border-slate-800
      transition-all duration-300 ease-out
      hidden lg:flex flex-col
      ${collapsed ? 'w-[72px]' : 'w-60'}
    `}>
      {/* Logo */}
      <div className="h-16 px-4 flex items-center justify-between border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Truck className="w-5 h-5 text-white" />
          </div>
          {!collapsed && (
            <div className="animate-fade-in">
              <span className="font-bold text-slate-100 tracking-tight">Fleet</span>
              <span className="font-bold text-blue-400">Master</span>
            </div>
          )}
        </div>
      </div>

      {/* Status Indicator */}
      {!collapsed && (
        <div className="px-4 py-3 mx-3 mt-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20 animate-fade-in">
          <div className="flex items-center gap-2">
            <div className="relative">
              <Activity className="w-4 h-4 text-emerald-400" />
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            </div>
            <span className="text-xs font-medium text-emerald-400">Sistema Operacional</span>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 px-3 py-5 space-y-1.5">
        {navItems.map(item => {
          const isActive = location.pathname === item.to
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={`
                flex items-center gap-3 px-4 py-3 rounded-lg
                transition-all duration-200 group
                ${isActive 
                  ? 'bg-blue-500/20 text-blue-400' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }
              `}
            >
              <item.icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-blue-400' : ''}`} />
              {!collapsed && (
                <span className="text-sm font-medium animate-fade-in">{item.label}</span>
              )}
              {isActive && !collapsed && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-400" />
              )}
            </NavLink>
          )
        })}
      </nav>

      {/* Collapse Toggle */}
      <div className="p-3 border-t border-slate-800">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-slate-800/50 transition-colors"
        >
          <ChevronLeft className={`w-4 h-4 transition-transform duration-300 ${collapsed ? 'rotate-180' : ''}`} />
          {!collapsed && <span className="text-xs font-medium">Recolher</span>}
        </button>
      </div>
    </aside>
  )
}
