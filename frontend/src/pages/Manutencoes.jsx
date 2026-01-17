import { useState } from 'react'
import { 
  Plus, 
  Search, 
  Wrench, 
  Calendar,
  DollarSign,
  AlertTriangle,
  CheckCircle
} from 'lucide-react'
import { 
  Button, 
  Input, 
  Select,
  Modal, 
  ModalActions,
  EmptyState, 
  LoadingScreen,
  useToast
} from '../components/ui'
import { useManutencoes, useVeiculos } from '../hooks/useData'

export default function Manutencoes() {
  const { manutencoes, loading, criar } = useManutencoes()
  const { veiculos } = useVeiculos()
  const toast = useToast()
  
  const [search, setSearch] = useState('')
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState({ 
    veiculo_id: '', 
    descricao: '', 
    data_manutencao: new Date().toISOString().split('T')[0], 
    custo: '' 
  })
  const [formLoading, setFormLoading] = useState(false)

  const filtered = manutencoes.filter(m => {
    const veiculo = veiculos.find(v => v.id === m.veiculo_id)
    return `${veiculo?.marca} ${veiculo?.modelo} ${m.descricao}`
      .toLowerCase()
      .includes(search.toLowerCase())
  })

  const openCreate = () => {
    setForm({ 
      veiculo_id: veiculos[0]?.id || '', 
      descricao: '', 
      data_manutencao: new Date().toISOString().split('T')[0], 
      custo: '' 
    })
    setModal(true)
  }

  const handleSubmit = async () => {
    if (!form.veiculo_id || !form.descricao) {
      toast.error('Preencha todos os campos obrigatórios')
      return
    }
    try {
      setFormLoading(true)
      await criar({ ...form, custo: form.custo ? parseFloat(form.custo) : null })
      toast.success('Manutenção registrada com sucesso!')
      setModal(false)
    } catch (err) {
      toast.error('Erro ao registrar manutenção')
    } finally {
      setFormLoading(false)
    }
  }

  const formatDate = (date) => new Date(date).toLocaleDateString('pt-BR')
  const formatCurrency = (v) => v ? `R$ ${v.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}` : '-'

  const custoTotal = manutencoes.reduce((acc, m) => acc + (m.custo || 0), 0)

  if (loading) return <LoadingScreen message="Carregando manutenções..." />

  return (
    <div className="p-5 sm:p-6 lg:p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Manutenções</h1>
          <p className="text-sm text-slate-400 mt-1">
            Histórico e registro de manutenções
          </p>
        </div>
        <Button icon={Plus} onClick={openCreate}>
          Nova Manutenção
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6">
        <StatCard 
          icon={Wrench}
          label="Total de Registros"
          value={manutencoes.length}
          color="blue"
        />
        <StatCard 
          icon={DollarSign}
          label="Custo Total"
          value={formatCurrency(custoTotal)}
          color="amber"
        />
        <StatCard 
          icon={AlertTriangle}
          label="Pendentes"
          value={0}
          color="emerald"
        />
      </div>

      {/* Search */}
      <div className="max-w-md">
        <Input
          icon={Search}
          placeholder="Buscar manutenção..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <EmptyState 
          icon={Wrench}
          title="Nenhuma manutenção registrada"
          description="Registre as manutenções realizadas nos veículos"
          action={<Button icon={Plus} onClick={openCreate}>Registrar</Button>}
        />
      ) : (
        <div className="glass rounded-xl divide-y divide-slate-700/30">
          {filtered.map(m => {
            const veiculo = veiculos.find(v => v.id === m.veiculo_id)
            return (
              <div key={m.id} className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5 hover:bg-slate-800/30 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-amber-500/20 flex items-center justify-center shrink-0">
                    <Wrench className="w-5 h-5 text-amber-400" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-200">{m.descricao}</p>
                    <p className="text-sm text-slate-500 mt-0.5">
                      {veiculo ? `${veiculo.marca} ${veiculo.modelo} · ${veiculo.placa}` : 'Veículo não encontrado'}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-6 text-sm">
                  <div className="flex items-center gap-2 text-slate-400">
                    <Calendar className="w-4 h-4" />
                    {formatDate(m.data_manutencao)}
                  </div>
                  <div className="font-semibold text-slate-200 tabular-nums">
                    {formatCurrency(m.custo)}
                  </div>
                  <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Modal */}
      <Modal
        isOpen={modal}
        onClose={() => setModal(false)}
        title="Nova Manutenção"
        description="Registre uma manutenção realizada"
        footer={
          <ModalActions
            onCancel={() => setModal(false)}
            onConfirm={handleSubmit}
            confirmText="Registrar"
            loading={formLoading}
          />
        }
      >
        <div className="space-y-4">
          <Select
            label="Veículo"
            value={form.veiculo_id}
            onChange={(e) => setForm({ ...form, veiculo_id: Number(e.target.value) })}
            options={veiculos.map(v => ({ 
              value: v.id, 
              label: `${v.marca} ${v.modelo} - ${v.placa}` 
            }))}
            required
          />
          <Input
            label="Descrição"
            placeholder="Ex: Troca de óleo e filtros"
            value={form.descricao}
            onChange={(e) => setForm({ ...form, descricao: e.target.value })}
            required
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Data"
              type="date"
              value={form.data_manutencao}
              onChange={(e) => setForm({ ...form, data_manutencao: e.target.value })}
            />
            <Input
              label="Custo (R$)"
              type="number"
              placeholder="0,00"
              value={form.custo}
              onChange={(e) => setForm({ ...form, custo: e.target.value })}
            />
          </div>
        </div>
      </Modal>
    </div>
  )
}

function StatCard({ icon: Icon, label, value, color }) {
  const colors = {
    blue: 'bg-blue-500/20 text-blue-400',
    amber: 'bg-amber-500/20 text-amber-400',
    emerald: 'bg-emerald-500/20 text-emerald-400'
  }

  return (
    <div className="glass rounded-xl p-6">
      <div className="flex items-center gap-4">
        <div className={`w-12 h-12 rounded-xl ${colors[color]} flex items-center justify-center`}>
          <Icon className="w-5 h-5" />
        </div>
        <div>
          <p className="text-sm text-slate-400">{label}</p>
          <p className="text-xl font-bold text-slate-100 mt-0.5">{value}</p>
        </div>
      </div>
    </div>
  )
}
