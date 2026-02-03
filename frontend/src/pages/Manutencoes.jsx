import { useState, useEffect } from 'react'
import axios from 'axios'
import { 
  Wrench, 
  Calendar, 
  DollarSign, 
  Plus, 
  Search,
  FileText,
  AlertTriangle,
  X,
  Check
} from 'lucide-react'

// Badge simples para o tipo de manutenção
const TipoBadge = ({ tipo }) => {
  const styles = {
    'PREVENTIVA': 'bg-blue-100 text-blue-700 border-blue-200',
    'CORRETIVA': 'bg-red-100 text-red-700 border-red-200',
    'PREDITIVA': 'bg-purple-100 text-purple-700 border-purple-200'
  }
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${styles[tipo] || styles['PREVENTIVA']}`}>
      {tipo}
    </span>
  )
}

export default function Manutencoes() {
  const [manutencoes, setManutencoes] = useState([])
  const [veiculos, setVeiculos] = useState([]) // Precisamos da lista para o "Select"
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  
  // Formulário
  const [form, setForm] = useState({
    veiculo_id: '',
    tipo: 'PREVENTIVA',
    descricao: '',
    custo: '',
    data: new Date().toISOString().split('T')[0]
  })

  const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

  useEffect(() => { carregarDados() }, [])

  const carregarDados = async () => {
    try {
      // Buscamos as manutenções e os veículos (para o formulário)
      const [resManut, resVeic] = await Promise.all([
        axios.get(`${API_URL}/manutencoes/`).catch(() => ({ data: [] })), // Se der erro, retorna lista vazia
        axios.get(`${API_URL}/veiculos/`)
      ])
      setManutencoes(resManut.data)
      setVeiculos(resVeic.data)
    } catch (error) {
      console.error("Erro ao carregar", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await axios.post(`${API_URL}/manutencoes/`, {
        ...form,
        custo: parseFloat(form.custo) // Garante que vai como número
      })
      alert("Manutenção registrada!")
      setModalOpen(false)
      setForm({ veiculo_id: '', tipo: 'PREVENTIVA', descricao: '', custo: '', data: new Date().toISOString().split('T')[0] })
      carregarDados() // Recarrega a tabela
    } catch (error) {
      alert("Erro ao salvar. O Backend está pronto para receber manutenções?")
      console.error(error)
    }
  }

  // Encontra o nome do veículo pelo ID para exibir na tabela
  const getNomeVeiculo = (id) => {
    const v = veiculos.find(v => v.id === id)
    return v ? `${v.modelo} (${v.placa})` : 'Veículo Desconhecido'
  }

  return (
    <div className="p-6 lg:p-8 space-y-8 bg-slate-50 min-h-screen">
      
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Gestão de Manutenções</h1>
          <p className="text-sm text-slate-500 mt-1">
            Histórico de reparos e custos da frota
          </p>
        </div>
        <button 
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-4 py-2.5 rounded-lg font-medium transition-colors shadow-lg shadow-slate-900/20"
        >
          <Plus className="w-5 h-5" /> Lançar Manutenção
        </button>
      </div>

      {/* Stats Rápidos */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-red-100 text-red-600 rounded-lg"><Wrench /></div>
            <div>
                <p className="text-slate-500 text-sm">Total Registros</p>
                <p className="text-2xl font-bold text-slate-800">{manutencoes.length}</p>
            </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-green-100 text-green-600 rounded-lg"><DollarSign /></div>
            <div>
                <p className="text-slate-500 text-sm">Custo Total</p>
                <p className="text-2xl font-bold text-slate-800">
                    R$ {manutencoes.reduce((acc, m) => acc + (m.custo || 0), 0).toFixed(2)}
                </p>
            </div>
        </div>
      </div>

      {/* Tabela */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Data</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Veículo</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Tipo</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Descrição</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Custo</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {manutencoes.length === 0 ? (
                <tr>
                    <td colSpan="5" className="px-6 py-10 text-center text-slate-400">
                        Nenhuma manutenção registrada ainda.
                    </td>
                </tr>
            ) : (
                manutencoes.map((m) => (
                    <tr key={m.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4 text-sm text-slate-600">
                        {new Date(m.data).toLocaleDateString('pt-BR')}
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-900">
                        {getNomeVeiculo(m.veiculo_id)}
                    </td>
                    <td className="px-6 py-4">
                        <TipoBadge tipo={m.tipo} />
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">
                        {m.descricao}
                    </td>
                    <td className="px-6 py-4 font-bold text-slate-700">
                        R$ {m.custo.toFixed(2)}
                    </td>
                    </tr>
                ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modal de Lançamento */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-fade-in">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-bold text-lg text-slate-800">Nova Manutenção</h3>
              <button onClick={() => setModalOpen(false)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Veículo</label>
                <select 
                    required 
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                    value={form.veiculo_id}
                    onChange={e => setForm({...form, veiculo_id: e.target.value})}
                >
                    <option value="">Selecione o veículo...</option>
                    {veiculos.map(v => (
                        <option key={v.id} value={v.id}>{v.modelo} - {v.placa}</option>
                    ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Tipo</label>
                    <select 
                        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                        value={form.tipo}
                        onChange={e => setForm({...form, tipo: e.target.value})}
                    >
                        <option value="PREVENTIVA">Preventiva</option>
                        <option value="CORRETIVA">Corretiva</option>
                        <option value="PREDITIVA">Preditiva</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Data</label>
                    <input 
                        type="date" 
                        required 
                        className="w-full px-3 py-2 border rounded-lg outline-none"
                        value={form.data}
                        onChange={e => setForm({...form, data: e.target.value})}
                    />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Descrição do Serviço</label>
                <textarea 
                    required 
                    rows="3"
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    placeholder="Ex: Troca de óleo e filtro..."
                    value={form.descricao}
                    onChange={e => setForm({...form, descricao: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Custo Total (R$)</label>
                <input 
                    type="number" 
                    step="0.01" 
                    required 
                    className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                    placeholder="0.00"
                    value={form.custo}
                    onChange={e => setForm({...form, custo: e.target.value})}
                />
              </div>

              <div className="pt-4 flex gap-3">
                <button type="button" onClick={() => setModalOpen(false)} className="flex-1 py-2.5 border border-slate-200 rounded-lg text-slate-600 font-medium hover:bg-slate-50">Cancelar</button>
                <button type="submit" className="flex-1 py-2.5 bg-slate-900 text-white rounded-lg font-medium hover:bg-slate-800">Registrar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}