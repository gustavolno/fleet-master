import { useState, useMemo } from 'react'
import { 
  Plus, 
  Search, 
  Truck, 
  MapPin, 
  Wrench, 
  Route,
  MoreVertical,
  Pencil,
  Trash2,
  TrendingUp,
  TrendingDown,
  Filter
} from 'lucide-react'
import { 
  Button, 
  Input, 
  Select,
  StatusBadge, 
  Modal, 
  ModalActions,
  EmptyState, 
  LoadingScreen,
  useToast
} from '../components/ui'
import { useVeiculos } from '../hooks/useData'

const ANOS = Array.from({ length: 15 }, (_, i) => {
  const year = new Date().getFullYear() - i
  return { value: year, label: String(year) }
})

export default function Dashboard() {
  const { veiculos, loading, stats, criar, atualizar, remover } = useVeiculos()
  const toast = useToast()
  
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [modal, setModal] = useState({ open: false, mode: 'create', data: null })
  const [deleteModal, setDeleteModal] = useState({ open: false, veiculo: null })
  const [form, setForm] = useState({ marca: '', modelo: '', placa: '', ano: new Date().getFullYear(), status: 'DISPONIVEL' })
  const [formLoading, setFormLoading] = useState(false)
  const [formError, setFormError] = useState('')
  const [hoveredRow, setHoveredRow] = useState(null)

  const filtered = useMemo(() => {
    return veiculos.filter(v => {
      const matchSearch = `${v.marca} ${v.modelo} ${v.placa}`.toLowerCase().includes(search.toLowerCase())
      const matchStatus = statusFilter === 'all' || v.status === statusFilter
      return matchSearch && matchStatus
    })
  }, [veiculos, search, statusFilter])

  const openCreate = () => {
    setForm({ marca: '', modelo: '', placa: '', ano: new Date().getFullYear(), status: 'DISPONIVEL' })
    setFormError('')
    setModal({ open: true, mode: 'create', data: null })
  }

  const openEdit = (veiculo) => {
    setForm({ ...veiculo })
    setFormError('')
    setModal({ open: true, mode: 'edit', data: veiculo })
  }

  const closeModal = () => setModal({ open: false, mode: 'create', data: null })

  const handleSubmit = async () => {
    if (!form.marca || !form.modelo || !form.placa) {
      setFormError('Preencha todos os campos obrigatórios')
      return
    }
    try {
      setFormLoading(true)
      if (modal.mode === 'create') {
        await criar(form)
        toast.success(`Veículo ${form.marca} ${form.modelo} cadastrado com sucesso!`)
      } else {
        await atualizar(modal.data.id, form)
        toast.success('Veículo atualizado com sucesso!')
      }
      closeModal()
    } catch (err) {
      setFormError(err.response?.data?.detail || 'Erro ao salvar veículo')
      toast.error('Erro ao salvar veículo')
    } finally {
      setFormLoading(false)
    }
  }

  const handleDelete = async () => {
    try {
      await remover(deleteModal.veiculo.id)
      toast.success('Veículo removido com sucesso!')
      setDeleteModal({ open: false, veiculo: null })
    } catch (err) {
      toast.error('Erro ao remover veículo')
    }
  }

  if (loading) return <LoadingScreen message="Carregando frota..." />

  return (
    <div className="p-5 sm:p-6 lg:p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Controle de Frota</h1>
          <p className="text-sm text-slate-400 mt-1">
            Monitoramento em tempo real · {stats.total} veículos
          </p>
        </div>
        <Button icon={Plus} onClick={openCreate}>
          Novo Veículo
        </Button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <KPICard 
          title="Total da Frota"
          value={stats.total}
          icon={Truck}
          trend={+12}
          color="blue"
        />
        <KPICard 
          title="Disponíveis"
          value={stats.disponiveis}
          icon={MapPin}
          trend={+5}
          color="emerald"
        />
        <KPICard 
          title="Em Manutenção"
          value={stats.emManutencao}
          icon={Wrench}
          trend={-2}
          color="amber"
        />
        <KPICard 
          title="Em Rota"
          value={stats.emRota}
          icon={Route}
          trend={+8}
          color="purple"
        />
      </div>

      {/* Filters Bar */}
      <div className="glass rounded-xl p-5">
        <div className="flex flex-col lg:flex-row gap-5">
          <div className="flex-1 max-w-md">
            <Input
              icon={Search}
              placeholder="Buscar por marca, modelo ou placa..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          
          <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0">
            <Filter className="w-4 h-4 text-slate-500 shrink-0" />
            {[
              { value: 'all', label: 'Todos' },
              { value: 'DISPONIVEL', label: 'Disponível' },
              { value: 'EM MANUTENCAO', label: 'Manutenção' },
              { value: 'EM ROTA', label: 'Em Rota' }
            ].map(f => (
              <button
                key={f.value}
                onClick={() => setStatusFilter(f.value)}
                className={`
                  px-5 py-2.5 text-sm font-medium rounded-lg whitespace-nowrap
                  transition-all duration-200
                  ${statusFilter === f.value 
                    ? 'bg-blue-500/20 text-blue-400 ring-1 ring-blue-500/30' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'
                  }
                `}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Vehicles Table */}
      {filtered.length === 0 ? (
        <EmptyState 
          icon={Truck}
          title="Nenhum veículo encontrado"
          description="Cadastre veículos para começar a gerenciar sua frota"
          action={<Button icon={Plus} onClick={openCreate}>Cadastrar Veículo</Button>}
        />
      ) : (
        <div className="glass rounded-xl overflow-hidden">
          {/* Desktop Table */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700/50">
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-6 py-5">
                    Veículo
                  </th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-6 py-5">
                    Placa
                  </th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-6 py-5">
                    Ano
                  </th>
                  <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-6 py-5">
                    Status
                  </th>
                  <th className="text-right text-xs font-semibold text-slate-400 uppercase tracking-wider px-6 py-5">
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((v, idx) => (
                  <tr 
                    key={v.id}
                    onMouseEnter={() => setHoveredRow(v.id)}
                    onMouseLeave={() => setHoveredRow(null)}
                    className={`
                      border-b border-slate-700/30 transition-colors
                      ${hoveredRow === v.id ? 'bg-slate-800/50' : ''}
                    `}
                  >
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-slate-700/50 flex items-center justify-center">
                          <Truck className="w-5 h-5 text-slate-400" />
                        </div>
                        <div>
                          <p className="font-medium text-slate-200">{v.marca} {v.modelo}</p>
                          <p className="text-xs text-slate-500">ID: #{v.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className="font-mono text-sm text-slate-300 bg-slate-700/50 px-2 py-1 rounded">
                        {v.placa}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-sm text-slate-400">
                      {v.ano}
                    </td>
                    <td className="px-6 py-5">
                      <StatusBadge status={v.status} pulse={v.status === 'EM ROTA'} />
                    </td>
                    <td className="px-6 py-5">
                      <div className={`
                        flex items-center justify-end gap-1 transition-opacity duration-200
                        ${hoveredRow === v.id ? 'opacity-100' : 'opacity-0'}
                      `}>
                        <button
                          onClick={() => openEdit(v)}
                          className="p-2 text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 rounded-lg transition-colors"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteModal({ open: true, veiculo: v })}
                          className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="lg:hidden divide-y divide-slate-700/30">
            {filtered.map(v => (
              <div key={v.id} className="p-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-slate-700/50 flex items-center justify-center shrink-0">
                    <Truck className="w-5 h-5 text-slate-400" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium text-slate-200 truncate">{v.marca} {v.modelo}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-slate-500 font-mono">{v.placa}</span>
                      <span className="text-slate-600">·</span>
                      <span className="text-xs text-slate-500">{v.ano}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <StatusBadge status={v.status} size="sm" />
                  <button
                    onClick={() => openEdit(v)}
                    className="p-2 text-slate-400"
                  >
                    <MoreVertical className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Create/Edit Modal */}
      <Modal
        isOpen={modal.open}
        onClose={closeModal}
        title={modal.mode === 'create' ? 'Novo Veículo' : 'Editar Veículo'}
        description={modal.mode === 'create' ? 'Adicione um novo veículo à frota' : 'Atualize as informações do veículo'}
        footer={
          <ModalActions
            onCancel={closeModal}
            onConfirm={handleSubmit}
            confirmText={modal.mode === 'create' ? 'Cadastrar' : 'Salvar'}
            loading={formLoading}
          />
        }
      >
        <div className="space-y-4">
          {formError && (
            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-sm text-red-400">
              {formError}
            </div>
          )}
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Marca"
              placeholder="Ex: Volvo"
              value={form.marca}
              onChange={(e) => setForm({ ...form, marca: e.target.value })}
              required
            />
            <Input
              label="Modelo"
              placeholder="Ex: FH 540"
              value={form.modelo}
              onChange={(e) => setForm({ ...form, modelo: e.target.value })}
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Placa"
              placeholder="ABC-1234"
              value={form.placa}
              onChange={(e) => setForm({ ...form, placa: e.target.value.toUpperCase() })}
              required
            />
            <Select
              label="Ano"
              value={form.ano}
              onChange={(e) => setForm({ ...form, ano: Number(e.target.value) })}
              options={ANOS}
            />
          </div>
          <Select
            label="Status"
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
            options={[
              { value: 'DISPONIVEL', label: 'Disponível' },
              { value: 'EM ROTA', label: 'Em Rota' },
              { value: 'EM MANUTENCAO', label: 'Em Manutenção' }
            ]}
          />
        </div>
      </Modal>

      {/* Delete Modal */}
      <Modal
        isOpen={deleteModal.open}
        onClose={() => setDeleteModal({ open: false, veiculo: null })}
        title="Confirmar Exclusão"
        description="Esta ação não pode ser desfeita"
        size="sm"
        footer={
          <ModalActions
            onCancel={() => setDeleteModal({ open: false, veiculo: null })}
            onConfirm={handleDelete}
            confirmText="Excluir"
            variant="danger"
          />
        }
      >
        <p className="text-sm text-slate-300">
          Tem certeza que deseja excluir o veículo{' '}
          <span className="font-semibold text-slate-100">
            {deleteModal.veiculo?.marca} {deleteModal.veiculo?.modelo}
          </span>
          ?
        </p>
      </Modal>
    </div>
  )
}

// KPI Card with Sparkline Effect
function KPICard({ title, value, icon: Icon, trend, color }) {
  const colors = {
    blue: {
      bg: 'from-blue-600/20 to-blue-600/5',
      icon: 'bg-blue-500/20 text-blue-400',
      border: 'border-blue-500/20'
    },
    emerald: {
      bg: 'from-emerald-600/20 to-emerald-600/5',
      icon: 'bg-emerald-500/20 text-emerald-400',
      border: 'border-emerald-500/20'
    },
    amber: {
      bg: 'from-amber-600/20 to-amber-600/5',
      icon: 'bg-amber-500/20 text-amber-400',
      border: 'border-amber-500/20'
    },
    purple: {
      bg: 'from-violet-600/20 to-violet-600/5',
      icon: 'bg-violet-500/20 text-violet-400',
      border: 'border-violet-500/20'
    }
  }

  const c = colors[color]
  const isPositive = trend > 0

  return (
    <div className={`
      relative overflow-hidden rounded-xl p-6
      bg-gradient-to-br ${c.bg}
      border ${c.border}
      card-hover
    `}>
      {/* Sparkline decoration */}
      <svg className="absolute bottom-0 left-0 right-0 h-12 opacity-20" preserveAspectRatio="none" viewBox="0 0 100 20">
        <path 
          d="M0 20 L10 15 L20 18 L30 10 L40 12 L50 8 L60 14 L70 6 L80 10 L90 4 L100 8 L100 20 Z" 
          fill="currentColor"
          className={color === 'emerald' ? 'text-emerald-500' : color === 'amber' ? 'text-amber-500' : color === 'purple' ? 'text-violet-500' : 'text-blue-500'}
        />
      </svg>

      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-400 font-medium">{title}</p>
          <p className="text-3xl font-bold text-slate-100 mt-2 tabular-nums">{value}</p>
          {trend !== undefined && (
            <div className={`flex items-center gap-1 mt-2 text-xs font-medium ${isPositive ? 'text-emerald-400' : 'text-red-400'}`}>
              {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              <span>{isPositive ? '+' : ''}{trend}% vs mês anterior</span>
            </div>
          )}
        </div>
        <div className={`w-11 h-11 rounded-xl ${c.icon} flex items-center justify-center`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </div>
  )
}
