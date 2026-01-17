import { forwardRef } from 'react'

const variants = {
  primary: `
    bg-gradient-to-r from-blue-600 to-blue-500 text-white
    hover:from-blue-500 hover:to-blue-400
    shadow-lg shadow-blue-500/25
  `,
  secondary: `
    bg-slate-700/50 text-slate-200 border border-slate-600/50
    hover:bg-slate-700 hover:border-slate-500
  `,
  ghost: `
    text-slate-400 hover:text-slate-200 hover:bg-slate-700/50
  `,
  danger: `
    bg-gradient-to-r from-red-600 to-red-500 text-white
    hover:from-red-500 hover:to-red-400
    shadow-lg shadow-red-500/25
  `,
  success: `
    bg-gradient-to-r from-emerald-600 to-emerald-500 text-white
    hover:from-emerald-500 hover:to-emerald-400
  `
}

const sizes = {
  sm: 'h-9 px-4 text-xs gap-1.5',
  md: 'h-11 px-5 text-sm gap-2',
  lg: 'h-13 px-7 text-base gap-2.5'
}

const Button = forwardRef(({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  icon: Icon,
  iconRight: IconRight,
  loading,
  disabled,
  className = '',
  ...props 
}, ref) => {
  const isDisabled = disabled || loading

  return (
    <button
      ref={ref}
      disabled={isDisabled}
      className={`
        inline-flex items-center justify-center font-medium rounded-lg
        transition-all duration-200 ease-out
        disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
        btn-press
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      {...props}
    >
      {loading ? (
        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
          <circle 
            className="opacity-25" 
            cx="12" cy="12" r="10" 
            stroke="currentColor" 
            strokeWidth="4" 
            fill="none" 
          />
          <path 
            className="opacity-75" 
            fill="currentColor" 
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" 
          />
        </svg>
      ) : Icon ? (
        <Icon className="w-4 h-4" />
      ) : null}
      {children}
      {IconRight && !loading && <IconRight className="w-4 h-4" />}
    </button>
  )
})

Button.displayName = 'Button'
export default Button
