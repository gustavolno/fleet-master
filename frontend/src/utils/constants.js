export const STATUS_CONFIG = {
  'DISPONIVEL': {
    label: 'Disponível',
    color: 'success',
    bgClass: 'bg-emerald-50',
    textClass: 'text-emerald-700',
    dotClass: 'bg-emerald-500'
  },
  'EM MANUTENCAO': {
    label: 'Manutenção',
    color: 'warning',
    bgClass: 'bg-amber-50',
    textClass: 'text-amber-700',
    dotClass: 'bg-amber-500'
  },
  'EM ROTA': {
    label: 'Em Rota',
    color: 'info',
    bgClass: 'bg-sky-50',
    textClass: 'text-sky-700',
    dotClass: 'bg-sky-500'
  },
  'INATIVO': {
    label: 'Inativo',
    color: 'neutral',
    bgClass: 'bg-slate-100',
    textClass: 'text-slate-600',
    dotClass: 'bg-slate-400'
  }
}

export const STATUS_OPTIONS = [
  { value: 'DISPONIVEL', label: 'Disponível' },
  { value: 'EM MANUTENCAO', label: 'Em Manutenção' },
  { value: 'EM ROTA', label: 'Em Rota' },
  { value: 'INATIVO', label: 'Inativo' }
]

export const MARCAS_POPULARES = [
  'Volvo',
  'Scania',
  'Mercedes-Benz',
  'MAN',
  'DAF',
  'Iveco',
  'Volkswagen',
  'Ford',
  'Fiat',
  'Chevrolet',
  'Toyota',
  'Hyundai'
]

export const ANOS_DISPONIVEIS = Array.from(
  { length: 30 }, 
  (_, i) => new Date().getFullYear() - i
)
