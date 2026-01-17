import { useState, useEffect, createContext, useContext } from 'react'
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react'

const ToastContext = createContext(null)

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const addToast = (toast) => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, ...toast }])
    
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, toast.duration || 4000)
  }

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used within ToastProvider')
  }

  return {
    success: (message) => context.addToast({ type: 'success', message }),
    error: (message) => context.addToast({ type: 'error', message }),
    info: (message) => context.addToast({ type: 'info', message })
  }
}

function ToastContainer({ toasts, onRemove }) {
  return (
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2">
      {toasts.map(toast => (
        <Toast key={toast.id} {...toast} onClose={() => onRemove(toast.id)} />
      ))}
    </div>
  )
}

function Toast({ type, message, onClose }) {
  const config = {
    success: {
      icon: CheckCircle,
      bg: 'bg-emerald-500/20 border-emerald-500/30',
      iconColor: 'text-emerald-400'
    },
    error: {
      icon: AlertCircle,
      bg: 'bg-red-500/20 border-red-500/30',
      iconColor: 'text-red-400'
    },
    info: {
      icon: Info,
      bg: 'bg-blue-500/20 border-blue-500/30',
      iconColor: 'text-blue-400'
    }
  }

  const { icon: Icon, bg, iconColor } = config[type] || config.info

  return (
    <div className={`
      flex items-center gap-3 px-4 py-3 rounded-lg border backdrop-blur-sm
      min-w-[300px] max-w-md shadow-lg animate-slide-up
      ${bg}
    `}>
      <Icon className={`w-5 h-5 shrink-0 ${iconColor}`} />
      <p className="flex-1 text-sm text-slate-200">{message}</p>
      <button 
        onClick={onClose}
        className="p-1 text-slate-400 hover:text-slate-200 transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  )
}
