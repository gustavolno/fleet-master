import { useState, useEffect, useMemo } from 'react'
import axios from 'axios'
import { 
  Plus, Search, Truck, MapPin, Wrench, Route,
  MoreVertical, Pencil, Trash2, TrendingUp, TrendingDown, Filter,
  X, Loader2, CheckCircle2
} from 'lucide-react'

// --- COMPONENTES VISUAIS (In-line para não precisar de arquivos extras) ---

const StatusBadge = ({ status }) => {
  const styles = {
    'DISPONIVEL': 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    'EM MANUTENCAO': 'bg-red-500/10 text-red-400 border-red-500/20',
    'EM ROTA': 'bg-blue-500/10 text-blue-400 border-blue-500/20'
  }
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles[status] || styles['DISPONIVEL']}`}>
      {status}
    </span>
  )
}

const KPICard = ({ title, value, icon: Icon, trend, color }) => {
  const colors = {
    blue: { bg: 'from-blue-600/20 to-blue-600/5', icon: 'bg-blue-500/20 text-blue-400', border: 'border-blue-500/20' },
    emerald: { bg: 'from-emerald-600/20 to-emerald-600/5', icon: 'bg-emerald-500/20 text-emerald-400', border: 'border-emerald-500/20' },
    amber: { bg: 'from-amber-600/20 to-amber-600/5', icon: 'bg-amber-500/20 text-amber-400', border: 'border-amber-500/20' },
    purple: { bg: 'from-violet-600/20 to-violet-600/5', icon: 'bg-violet-500/20 text-violet-400', border: 'border-violet-500/20' }
  }
  const c = colors[color] || colors.blue
  const isPositive = trend > 0

  return (
    <div className={`relative overflow-hidden rounded-xl p-6 bg-gradient-to-br ${c.bg} border ${c.border} bg-white shadow-sm`}>
      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500 font-medium">{title}</p>
          <p className="text-3xl font-bold text-slate-800 mt-2">{value}</p>
          {trend !== undefined && (
            <div className={`flex items-center gap-1 mt-2 text-xs font-medium ${isPositive ? 'text-emerald-600' : 'text-red-500'}`}>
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

// --- PÁGINA PRINCIPAL ---

export default function Dashboard() {
  const [veiculos, setVeiculos] = useState([])
  const [loading, setLoading] = useState(true)
  
  // Estados de controle
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState({ marca: '', modelo: '', placa: '', ano: new Date().getFullYear(), status: 'DISPONIVEL' })

  // URL da API
  const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

  // Carregar dados
  useEffect(() => { carregarFrota() }, [])

  const carregarFrota = async () => {
    try {
      const response = await axios.get(`${API_URL}/veiculos/`)
      setVeiculos(response.data)
      setLoading(false)
    } catch (error) { console.error(error); setLoading(false) }
  }

  // Filtragem
  const filtered = useMemo(() => {
    return veiculos.filter(v => {
      const matchSearch = `${v.marca} ${v.modelo} ${v.placa}`.toLowerCase().includes(search.toLowerCase())
      const matchStatus = statusFilter === 'all' || v.status === statusFilter
      return matchSearch && matchStatus
    })
  }, [veiculos, search, statusFilter])

  // Estatísticas
  const stats = {
    total: veiculos.length,
    disponiveis: veiculos.filter(v => v.status === 'DISPONIVEL').length,
    emManutencao: veiculos.filter(v => v.status === 'EM MANUTENCAO').length,
    emRota: veiculos.filter(v => v.status === 'EM ROTA').length
  }

  // Ações
  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await axios.post(`${API_URL}/veiculos/`, form)
      setModalOpen(false)
      setForm({ marca: '', modelo: '', placa: '', ano: new Date().getFullYear(), status: 'DISPONIVEL' })
      carregarFrota()
      alert("Veículo salvo com sucesso!")
    } catch (error) {
      alert("Erro ao salvar. Verifique se a placa já existe.")
    }
  }

  if (loading) return <div className="p-8 text-center text-slate-500">Carregando sistema...</div>

  return (
    <div className="p-6 lg:p-8 space-y-8 bg-slate-50 min-h-screen font-sans">
      
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Controle de Frota</h1>
          <p className="text-sm text-slate-500 mt-1">
            Monitoramento em tempo real · {stats.total} veículos cadastrados
          </p>
        </div>
        <button 
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-lg font-medium transition-colors shadow-sm shadow-blue-600/20"
        >
          <Plus className="w-5 h-5" /> Novo Veículo
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard title="Total da Frota" value={stats.total} icon={Truck} trend={12} color="blue" />
        <KPICard title="Disponíveis" value={stats.disponiveis} icon={CheckCircle2} trend={5} color="emerald" />
        <KPICard title="Em Manutenção" value={stats.emManutencao} icon={Wrench} trend={-2} color="amber" />
        <KPICard title="Em Rota" value={stats.emRota} icon={Route} trend={8} color="purple" />
      </div>

      {/* Filtros e Busca */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col lg:flex-row gap-4 justify-between items-center">
        <div className="relative w-full lg:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input 
            placeholder="Buscar por marca, modelo ou placa..." 
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 w-full lg:w-auto overflow-x-auto">
          <Filter className="w-4 h-4 text-slate-400 shrink-0" />
          {[
              { value: 'all', label: 'Todos' },
              { value: 'DISPONIVEL', label: 'Disponível' },
              { value: 'EM MANUTENCAO', label: 'Manutenção' },
              { value: 'EM ROTA', label: 'Em Rota' }
          ].map(f => (
            <button
              key={f.value}
              onClick={() => setStatusFilter(f.value)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                statusFilter === f.value 
                  ? 'bg-blue-100 text-blue-700' 
                  : 'text-slate-500 hover:bg-slate-100'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tabela de Veículos */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Veículo</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Placa</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(v => (
                <tr key={v.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-500">
                        <Truck className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">{v.modelo}</p>
                        <p className="text-xs text-slate-500">{v.marca} • {v.ano}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-mono text-xs font-medium bg-slate-100 px-2 py-1 rounded text-slate-600 border border-slate-200">
                      {v.placa}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={v.status} />
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-slate-400 hover:text-blue-600 p-2 hover:bg-blue-50 rounded-lg transition-colors">
                      <MoreVertical className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan="4" className="px-6 py-12 text-center text-slate-500">
                    Nenhum veículo encontrado com os filtros atuais.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal de Criação (Simplificado) */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-fade-in">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-bold text-lg text-slate-800">Novo Veículo</h3>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Marca</label>
                  <input required className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" value={form.marca} onChange={e => setForm({...form, marca: e.target.value})} placeholder="Ex: Volvo" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Modelo</label>
                  <input required className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" value={form.modelo} onChange={e => setForm({...form, modelo: e.target.value})} placeholder="Ex: FH 540" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Placa</label>
                <input required className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none uppercase" value={form.placa} onChange={e => setForm({...form, placa: e.target.value.toUpperCase()})} placeholder="ABC-1234" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Ano</label>
                  <input type="number" required className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" value={form.ano} onChange={e => setForm({...form, ano: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
                  <select className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" value={form.status} onChange={e => setForm({...form, status: e.target.value})}>
                    <option value="DISPONIVEL">Disponível</option>
                    <option value="EM MANUTENCAO">Manutenção</option>
                    <option value="EM ROTA">Em Rota</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 flex gap-3">
                <button type="button" onClick={() => setModalOpen(false)} className="flex-1 py-2.5 border border-slate-200 rounded-lg text-slate-600 font-medium hover:bg-slate-50 transition-colors">Cancelar</button>
                <button type="submit" className="flex-1 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20">Salvar Veículo</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  )
}