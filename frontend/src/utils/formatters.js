// Formatar data para exibição
export function formatDate(dateString) {
  if (!dateString) return '-'
  
  const date = new Date(dateString)
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }).format(date)
}

// Formatar data completa
export function formatDateTime(dateString) {
  if (!dateString) return '-'
  
  const date = new Date(dateString)
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date)
}

// Formatar moeda
export function formatCurrency(value) {
  if (value === null || value === undefined) return 'R$ 0,00'
  
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(value)
}

// Formatar placa
export function formatPlaca(placa) {
  if (!placa) return ''
  
  // Normaliza para formato padrão
  const clean = placa.replace(/[^A-Za-z0-9]/g, '').toUpperCase()
  
  if (clean.length === 7) {
    // Formato Mercosul ou antigo
    return `${clean.slice(0, 3)}-${clean.slice(3)}`
  }
  
  return placa.toUpperCase()
}

// Gerar iniciais
export function getInitials(text, count = 2) {
  if (!text) return ''
  
  return text
    .split(' ')
    .slice(0, count)
    .map(word => word[0])
    .join('')
    .toUpperCase()
}

// Pluralização simples
export function pluralize(count, singular, plural) {
  return count === 1 ? singular : plural
}

// Delay para debounce
export function debounce(func, wait) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

// Classes condicionais
export function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}
