const statusConfig = {
  'DISPONIVEL': {
    label: 'Disponível',
    bg: 'bg-emerald-500/20',
    text: 'text-emerald-400',
    dot: 'bg-emerald-400',
    ring: 'ring-emerald-400/30'
  },
  'EM ROTA': {
    label: 'Em Rota',
    bg: 'bg-blue-500/20',
    text: 'text-blue-400',
    dot: 'bg-blue-400',
    ring: 'ring-blue-400/30'
  },
  'EM MANUTENCAO': {
    label: 'Manutenção',
    bg: 'bg-amber-500/20',
    text: 'text-amber-400',
    dot: 'bg-amber-400',
    ring: 'ring-amber-400/30'
  }
}

export function StatusBadge({ status, size = 'md', pulse = false }) {
  const config = statusConfig[status] || statusConfig['DISPONIVEL']
  
  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-xs',
    lg: 'px-3 py-1.5 text-sm'
  }

  return (
    <span className={`
      inline-flex items-center gap-1.5 font-medium rounded-full
      ${config.bg} ${config.text} ${sizes[size]}
    `}>
      <span className={`
        relative w-1.5 h-1.5 rounded-full ${config.dot}
        ${pulse ? 'animate-pulse' : ''}
      `}>
        {pulse && (
          <span className={`absolute inset-0 rounded-full ${config.dot} animate-ping opacity-75`} />
        )}
      </span>
      {config.label}
    </span>
  )
}

export default function Badge({ 
  children, 
  variant = 'default',
  size = 'md' 
}) {
  const variants = {
    default: 'bg-slate-700/50 text-slate-300',
    primary: 'bg-blue-500/20 text-blue-400',
    success: 'bg-emerald-500/20 text-emerald-400',
    warning: 'bg-amber-500/20 text-amber-400',
    danger: 'bg-red-500/20 text-red-400'
  }

  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-xs',
    lg: 'px-3 py-1.5 text-sm'
  }

  return (
    <span className={`
      inline-flex items-center font-medium rounded-full
      ${variants[variant]} ${sizes[size]}
    `}>
      {children}
    </span>
  )
}
