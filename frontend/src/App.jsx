import { useState, useEffect } from 'react'
import axios from 'axios'
import { 
  Truck, Wrench, Activity, Plus, Search, 
  MapPin, Calendar, MoreVertical 
} from 'lucide-react'

// Configuração Visual (Design System)
const THEME = {
  primary: '#2563eb', // Blue 600
  bg: '#f3f4f6',      // Gray 100
  surface: '#ffffff',
  text: '#1f2937',
  muted: '#9ca3af',
  success: '#10b981',
  warning: '#f59e0b'
}

function App() {
  const [veiculos, setVeiculos] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalAberto, setModalAberto] = useState(false)
  
  // Estado do Formulário
  const [novoVeiculo, setNovoVeiculo] = useState({
    marca: "", modelo: "", placa: "", ano: 2024, status: "DISPONIVEL"
  })

  useEffect(() => {
    carregarFrota()
  }, [])

  const carregarFrota = async () => {
    try {
      const response = await axios.get('http://127.0.0.1:8000/veiculos/')
      setVeiculos(response.data)
      setLoading(false)
    } catch (error) {
      console.error("Erro ao carregar:", error)
      setLoading(false)
    }
  }

  const salvarVeiculo = async (e) => {
    e.preventDefault()
    try {
      await axios.post('http://127.0.0.1:8000/veiculos/', novoVeiculo)
      setModalAberto(false)
      setNovoVeiculo({ marca: "", modelo: "", placa: "", ano: 2024, status: "DISPONIVEL" })
      carregarFrota()
    } catch (error) {
      alert("Erro ao salvar! Verifique se a placa já existe.")
    }
  }

  // Estatísticas Rápidas
  const total = veiculos.length
  const disponiveis = veiculos.filter(v => v.status === 'DISPONIVEL').length
  const manutencao = veiculos.filter(v => v.status === 'EM MANUTENCAO').length

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: THEME.bg, fontFamily: "'Inter', sans-serif", color: THEME.text }}>
      
      {/* SIDEBAR */}
      <aside style={{ width: '260px', background: '#1e293b', color: 'white', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid #334155' }}>
          <div style={{ background: THEME.primary, padding: '8px', borderRadius: '8px' }}><Truck size={24} color="white" /></div>
          <span style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>FleetMaster</span>
        </div>
        
        <nav style={{ padding: '24px 16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <NavItem icon={Truck} label="Minha Frota" active />
          <NavItem icon={Wrench} label="Manutenções" />
          <NavItem icon={Activity} label="Relatórios" />
        </nav>
      </aside>

      {/* ÁREA PRINCIPAL */}
      <main style={{ flex: 1, padding: '40px', overflowY: 'auto' }}>
        
        {/* CABEÇALHO */}
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
          <div>
            <h1 style={{ fontSize: '2rem', fontWeight: '800', margin: 0 }}>Gestão de Frota</h1>
            <p style={{ color: THEME.muted, marginTop: '5px' }}>Gerencie seus veículos e manutenções em tempo real.</p>
          </div>
          <button 
            onClick={() => setModalAberto(true)}
            style={{ background: THEME.primary, color: 'white', border: 'none', padding: '12px 24px', borderRadius: '8px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
          >
            <Plus size={20} /> Novo Veículo
          </button>
        </header>

        {/* KPI CARDS */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', marginBottom: '40px' }}>
          <KpiCard title="Total da Frota" value={total} icon={Truck} color={THEME.primary} />
          <KpiCard title="Disponíveis" value={disponiveis} icon={MapPin} color={THEME.success} />
          <KpiCard title="Em Manutenção" value={manutencao} icon={Wrench} color={THEME.warning} />
        </div>

        {/* LISTA DE VEÍCULOS */}
        <div style={{ background: THEME.surface, borderRadius: '16px', padding: '24px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: '700', margin: 0 }}>Veículos Cadastrados</h3>
            <div style={{ position: 'relative' }}>
              <Search size={18} style={{ position: 'absolute', left: '12px', top: '10px', color: THEME.muted }} />
              <input placeholder="Buscar placa..." style={{ padding: '8px 12px 8px 36px', borderRadius: '8px', border: '1px solid #e5e7eb', width: '250px' }} />
            </div>
          </div>

          {loading ? <p>Carregando frota...</p> : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
              {veiculos.map(v => (
                <div key={v.id} style={{ border: '1px solid #e5e7eb', borderRadius: '12px', padding: '20px', background: '#fafafa' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '15px' }}>
                    <div style={{ background: '#e0f2fe', padding: '10px', borderRadius: '8px' }}>
                      <Truck size={24} color={THEME.primary} />
                    </div>
                    <span style={{ 
                      fontSize: '0.75rem', fontWeight: 'bold', padding: '4px 10px', borderRadius: '20px',
                      background: v.status === 'DISPONIVEL' ? '#dcfce7' : '#fef3c7',
                      color: v.status === 'DISPONIVEL' ? '#15803d' : '#b45309'
                    }}>
                      {v.status}
                    </span>
                  </div>
                  <h3 style={{ margin: '0 0 5px 0' }}>{v.marca} {v.modelo}</h3>
                  <p style={{ margin: 0, color: THEME.muted, fontSize: '0.9rem' }}>Placa: <strong style={{ color: THEME.text }}>{v.placa}</strong></p>
                  
                  <div style={{ marginTop: '20px', paddingTop: '15px', borderTop: '1px solid #e5e7eb', display: 'flex', gap: '10px', fontSize: '0.85rem', color: THEME.muted }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><Calendar size={14} /> {v.ano}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </main>

      {/* MODAL DE CADASTRO */}
      {modalAberto && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(4px)' }}>
          <form onSubmit={salvarVeiculo} style={{ background: 'white', padding: '30px', borderRadius: '16px', width: '400px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <h2 style={{ marginTop: 0 }}>Adicionar Veículo</h2>
            
            <input placeholder="Marca (ex: Volvo)" value={novoVeiculo.marca} onChange={e => setNovoVeiculo({...novoVeiculo, marca: e.target.value})} style={inputStyle} required />
            <input placeholder="Modelo (ex: FH 540)" value={novoVeiculo.modelo} onChange={e => setNovoVeiculo({...novoVeiculo, modelo: e.target.value})} style={inputStyle} required />
            <input placeholder="Placa (ex: ABC-1234)" value={novoVeiculo.placa} onChange={e => setNovoVeiculo({...novoVeiculo, placa: e.target.value})} style={inputStyle} required />
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <input type="number" placeholder="Ano" value={novoVeiculo.ano} onChange={e => setNovoVeiculo({...novoVeiculo, ano: e.target.value})} style={inputStyle} />
              <select value={novoVeiculo.status} onChange={e => setNovoVeiculo({...novoVeiculo, status: e.target.value})} style={inputStyle}>
                <option value="DISPONIVEL">Disponível</option>
                <option value="EM MANUTENCAO">Manutenção</option>
                <option value="EM ROTA">Em Rota</option>
              </select>
            </div>

            <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
              <button type="button" onClick={() => setModalAberto(false)} style={{ flex: 1, padding: '12px', border: '1px solid #e5e7eb', background: 'white', borderRadius: '8px', cursor: 'pointer' }}>Cancelar</button>
              <button type="submit" style={{ flex: 1, padding: '12px', background: THEME.primary, color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>Salvar</button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}

// Componentes Auxiliares
function NavItem({ icon: Icon, label, active }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', borderRadius: '8px', background: active ? '#334155' : 'transparent', cursor: 'pointer', color: active ? 'white' : '#94a3b8' }}>
      <Icon size={20} />
      <span>{label}</span>
    </div>
  )
}

function KpiCard({ title, value, icon: Icon, color }) {
  return (
    <div style={{ background: 'white', padding: '24px', borderRadius: '16px', boxShadow: '0 2px 4px rgba(0,0,0,0.02)', display: 'flex', alignItems: 'center', gap: '20px' }}>
      <div style={{ background: color + '20', padding: '16px', borderRadius: '12px', color: color }}>
        <Icon size={28} />
      </div>
      <div>
        <span style={{ color: '#9ca3af', fontSize: '0.9rem', fontWeight: '600' }}>{title}</span>
        <h2 style={{ margin: 0, fontSize: '2rem', color: '#1f2937' }}>{value}</h2>
      </div>
    </div>
  )
}

const inputStyle = { padding: '12px', borderRadius: '8px', border: '1px solid #e5e7eb', fontSize: '1rem' }

export default App