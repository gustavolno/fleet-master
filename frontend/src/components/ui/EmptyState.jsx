import Button from './Button'

export default function EmptyState({ 
  icon: Icon, 
  title, 
  description, 
  action,
  actionLabel,
  onAction 
}) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
      {Icon && (
        <div className="w-16 h-16 rounded-2xl bg-slate-800 border border-slate-700/50 flex items-center justify-center mb-6">
          <Icon className="w-7 h-7 text-slate-500" />
        </div>
      )}
      <h3 className="text-base font-medium text-slate-200 mb-2">{title}</h3>
      {description && (
        <p className="text-sm text-slate-500 max-w-sm mb-8">{description}</p>
      )}
      {action || (actionLabel && onAction && (
        <Button onClick={onAction}>{actionLabel}</Button>
      ))}
    </div>
  )
}
