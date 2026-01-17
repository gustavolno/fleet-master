import { useState, useEffect } from 'react'
import axios from 'axios'
import { 
  LayoutDashboard, Truck, Wrench, FileText, Settings, 
  Plus, Search, Filter, Bell, User, MoreHorizontal,
  CheckCircle2, AlertTriangle, MapPin, ChevronDown
} from 'lucide-react'

// --- DESIGN SYSTEM (CORES & ESTILOS) ---
const DS = {
  colors: {
    primary: '#2563eb', // Royal Blue
    primaryHover: '#1d4ed8',
    bg: '#f8fafc',      // Slate 50
    surface: '#ffffff',
    text: {
      main: '#0f172a',  // Slate 900
      secondary: '#64748b', // Slate 500
      muted: '#94a3b8'  // Slate 400
    },
    border: '#e2e8f0',
    status: {
      disponivel: { bg: '#dcfce7', text: '#166534', icon: CheckCircle2 }, // Emerald
      manutencao: { bg: '#fee2e2', text: '#991b1b', icon: Wrench },      // Red
      rota: { bg: '#dbeafe', text: '#1e40af', icon: MapPin }             // Blue
    }
  },
  shadow: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
  radius: '8px'
}

function App() {
  const [veiculos, setVeiculos] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [filtro, setFiltro] = useState("")
  
  const [novoVeiculo, setNovoVeiculo] = useState({
    marca: "", modelo: "", placa: "", ano: new Date().getFullYear(), status: "DISPONIVEL"
  })

  // ---------------------------------------------------------
  // 🚀 A MÁGICA DO DEPLOY ESTÁ AQUI:
  // Se tiver link da nuvem (Render), usa ele. Se não, usa localhost.
  // ---------------------------------------------------------
  const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

  useEffect(() => { carregarFrota() }, [])

  const carregarFrota = async () => {
    try {
      // Usando a variável API_URL em vez do link fixo
      const response = await axios.get(`${API_URL}/veiculos/`)
      setVeiculos(response.data)
      setLoading(false)
    } catch (error) { console.error(error); setLoading(false) }
  }

  const salvarVeiculo = async (e) => {
    e.preventDefault()
    try {
      // Usando a variável API_URL aqui também
      await axios.post(`${API_URL}/veiculos/`, novoVeiculo)
      setModalOpen(false)
      setNovoVeiculo({ marca: "", modelo: "", placa: "", ano: new Date().getFullYear(), status: "DISPONIVEL" })
      carregarFrota()
    } catch (error) { alert("Erro ao salvar. Verifique a placa.") }
  }

  // Estatísticas
  const stats = {
    total: veiculos.length,
    disponivel: veiculos.filter(v => v.status === 'DISPONIVEL').length,
    manutencao: veiculos.filter(v => v.status === 'EM MANUTENCAO').length
  }

  // Filtragem local
  const veiculosFiltrados = veiculos.filter(v => 
    v.marca.toLowerCase().includes(filtro.toLowerCase()) || 
    v.placa.toLowerCase().includes(filtro.toLowerCase())
  )

  return (
    <div style={{ display: 'flex', height: '100vh', background: DS.colors.bg, fontFamily: "'Inter', sans-serif" }}>
      
      {/* --- SIDEBAR --- */}
      <aside style={{ width: '240px', background: '#0f172a', color: 'white', display: 'flex', flexDirection: 'column' }}>
        <div style={{ height: '70px', display: 'flex', alignItems: 'center', padding: '0 24px', borderBottom: '1px solid #1e293b' }}>
          <div style={{ background: DS.colors.primary, borderRadius: '6px', padding: '6px', marginRight: '12px' }}>
            <Truck size={20} color="white" />
          </div>
          <span style={{ fontWeight: '700', fontSize: '1.1rem', letterSpacing: '-0.02em' }}>FleetMaster</span>
        </div>

        <nav style={{ padding: '24px 16px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <NavItem icon={LayoutDashboard} label="Dashboard" />
          <NavItem icon={Truck} label="Veículos" active />
          <NavItem icon={Wrench} label="Manutenção" />
          <NavItem icon={FileText} label="Relatórios" />
        </nav>

        <div style={{ marginTop: 'auto', padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: '#1e293b', borderRadius: DS.radius }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: DS.colors.primary, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>G</div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: '600' }}>Gustavo</span>
              <span style={{ fontSize: '0.7rem', color: '#94a3b8' }}>Admin</span>
            </div>
          </div>
        </div>
      </aside>

      {/* --- MAIN CONTENT --- */}
      <main style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
        
        {/* Header Superior */}
        <header style={{ height: '70px', background: DS.colors.surface, borderBottom: `1px solid ${DS.colors.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 40px' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: '600', color: DS.colors.text.main }}>Visão Geral da Frota</h2>
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <div style={{ position: 'relative' }}>
              <Bell size={20} color={DS.colors.text.secondary} />
              <div style={{ position: 'absolute', top: -2, right: -2, width: '8px', height: '8px', background: '#ef4444', borderRadius: '50%' }} />
            </div>
            <div style={{ width: '1px', height: '24px', background: DS.colors.border }} />
            <button style={{ display: 'flex', alignItems: 'center', gap: '8px', color: DS.colors.text.secondary, background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.9rem' }}>
              <Settings size={20} /> Configurações
            </button>
          </div>
        </header>

        <div style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
          
          {/* KPI Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', marginBottom: '32px' }}>
            <StatCard title="Total da Frota" value={stats.total} icon={Truck} trend="+2 novos" color="blue" />
            <StatCard title="Disponíveis" value={stats.disponivel} icon={CheckCircle2} trend="85% uptime" color="green" />
            <StatCard title="Em Manutenção" value={stats.manutencao} icon={Wrench} trend="Atenção necessária" color="red" />
          </div>

          {/* Área de Ação e Filtro */}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
            <div style={{ position: 'relative', width: '300px' }}>
              <Search size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: DS.colors.text.muted }} />
              <input 
                placeholder="Buscar por placa ou modelo..." 
                value={filtro}
                onChange={(e) => setFiltro(e.target.value)}
                style={{ width: '100%', padding: '10px 10px 10px 38px', borderRadius: DS.radius, border: `1px solid ${DS.colors.border}`, fontSize: '0.9rem', outline: 'none' }} 
              />
            </div>
            
            <div style={{ display: 'flex', gap: '12px' }}>
              <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px', background: 'white', border: `1px solid ${DS.colors.border}`, borderRadius: DS.radius, color: DS.colors.text.secondary, fontWeight: '500', cursor: 'pointer' }}>
                <Filter size={18} /> Filtros
              </button>
              <button 
                onClick={() => setModalOpen(true)}
                style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', background: DS.colors.primary, border: 'none', borderRadius: DS.radius, color: 'white', fontWeight: '600', cursor: 'pointer', boxShadow: '0 4px 6px -1px rgba(37, 99, 235, 0.2)' }}
              >
                <Plus size={18} /> Adicionar Veículo
              </button>
            </div>
          </div>

          {/* Tabela de Dados Profissional */}
          <div style={{ background: DS.colors.surface, borderRadius: DS.radius, boxShadow: DS.shadow, border: `1px solid ${DS.colors.border}`, overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead style={{ background: '#f8fafc', borderBottom: `1px solid ${DS.colors.border}` }}>
                <tr>
                  <Th>Status</Th>
                  <Th>Veículo / Marca</Th>
                  <Th>Placa</Th>
                  <Th>Ano</Th>
                  <Th>Ações</Th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="5" style={{ padding: '40px', textAlign: 'center', color: DS.colors.text.muted }}>Carregando dados da frota...</td></tr>
                ) : veiculosFiltrados.length === 0 ? (
                  <tr><td colSpan="5" style={{ padding: '40px', textAlign: 'center', color: DS.colors.text.muted }}>Nenhum veículo encontrado.</td></tr>
                ) : (
                  veiculosFiltrados.map((v) => (
                    <tr key={v.id} style={{ borderBottom: `1px solid ${DS.colors.border}`, transition: 'background 0.2s' }} className="hover:bg-slate-50">
                      <td style={{ padding: '16px 24px' }}>
                        <StatusBadge status={v.status} />
                      </td>
                      <td style={{ padding: '16px 24px' }}>
                        <div style={{ fontWeight: '600', color: DS.colors.text.main }}>{v.modelo}</div>
                        <div style={{ fontSize: '0.8rem', color: DS.colors.text.muted }}>{v.marca}</div>
                      </td>
                      <td style={{ padding: '16px 24px', fontFamily: 'monospace', fontWeight: '500', color: DS.colors.text.secondary }}>
                        {v.placa}
                      </td>
                      <td style={{ padding: '16px 24px', color: DS.colors.text.secondary }}>{v.ano}</td>
                      <td style={{ padding: '16px 24px' }}>
                        <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: DS.colors.text.muted }}>
                          <MoreHorizontal size={20} />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

        </div>
      </main>

      {/* --- MODAL (Glassmorphism) --- */}
      {modalOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }}>
          <div style={{ background: 'white', width: '450px', borderRadius: '12px', padding: '30px', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' }} className="animate-fade-in">
            <h3 style={{ margin: '0 0 20px 0', fontSize: '1.5rem', fontWeight: '700', color: DS.colors.text.main }}>Novo Veículo</h3>
            <form onSubmit={salvarVeiculo} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <Input placeholder="Marca (Ex: Volvo)" value={novoVeiculo.marca} onChange={e => setNovoVeiculo({...novoVeiculo, marca: e.target.value})} />
                <Input placeholder="Modelo (Ex: FH 540)" value={novoVeiculo.modelo} onChange={e => setNovoVeiculo({...novoVeiculo, modelo: e.target.value})} />
              </div>
              <Input placeholder="Placa (Ex: ABC-1234)" value={novoVeiculo.placa} onChange={e => setNovoVeiculo({...novoVeiculo, placa: e.target.value})} />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <Input type="number" placeholder="Ano" value={novoVeiculo.ano} onChange={e => setNovoVeiculo({...novoVeiculo, ano: e.target.value})} />
                <select 
                  value={novoVeiculo.status} 
                  onChange={e => setNovoVeiculo({...novoVeiculo, status: e.target.value})}
                  style={inputStyle}
                >
                  <option value="DISPONIVEL">Disponível</option>
                  <option value="EM MANUTENCAO">Manutenção</option>
                  <option value="EM ROTA">Em Rota</option>
                </select>
              </div>
              <div style={{ display: 'flex', gap: '12px', marginTop: '10px' }}>
                <button type="button" onClick={() => setModalOpen(false)} style={{ flex: 1, padding: '12px', border: `1px solid ${DS.colors.border}`, background: 'white', borderRadius: DS.radius, cursor: 'pointer', fontWeight: '500', color: DS.colors.text.secondary }}>Cancelar</button>
                <button type="submit" style={{ flex: 1, padding: '12px', background: DS.colors.primary, color: 'white', border: 'none', borderRadius: DS.radius, cursor: 'pointer', fontWeight: '600' }}>Salvar Veículo</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

// --- SUB-COMPONENTES PARA ORGANIZAÇÃO ---

const StatCard = ({ title, value, icon: Icon, trend, color }) => {
  const colors = {
    blue: { bg: '#eff6ff', text: '#2563eb' },
    green: { bg: '#f0fdf4', text: '#16a34a' },
    red: { bg: '#fef2f2', text: '#dc2626' }
  }
  return (
    <div style={{ background: DS.colors.surface, padding: '24px', borderRadius: DS.radius, boxShadow: DS.shadow, border: `1px solid ${DS.colors.border}` }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
        <div>
          <p style={{ margin: 0, color: DS.colors.text.secondary, fontSize: '0.85rem', fontWeight: '500' }}>{title}</p>
          <h3 style={{ margin: '8px 0 0 0', fontSize: '2rem', fontWeight: '700', color: DS.colors.text.main }}>{value}</h3>
        </div>
        <div style={{ padding: '10px', borderRadius: '8px', background: colors[color].bg, color: colors[color].text }}>
          <Icon size={24} />
        </div>
      </div>
      <div style={{ marginTop: '12px', fontSize: '0.8rem', color: DS.colors.text.muted, display: 'flex', alignItems: 'center', gap: '4px' }}>
        {trend}
      </div>
    </div>
  )
}

const StatusBadge = ({ status }) => {
  const config = {
    'DISPONIVEL': DS.colors.status.disponivel,
    'EM MANUTENCAO': DS.colors.status.manutencao,
    'EM ROTA': DS.colors.status.rota
  }
  const theme = config[status] || config['DISPONIVEL']
  const Icon = theme.icon
  
  return (
    <span style={{ 
      display: 'inline-flex', alignItems: 'center', gap: '6px',
      padding: '4px 12px', borderRadius: '9999px', 
      background: theme.bg, color: theme.text, 
      fontSize: '0.75rem', fontWeight: '600'
    }}>
      <Icon size={12} strokeWidth={3} />
      {status}
    </span>
  )
}

const NavItem = ({ icon: Icon, label, active }) => (
  <div style={{ 
    display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', 
    borderRadius: '6px', cursor: 'pointer', transition: 'all 0.2s',
    background: active ? '#1e293b' : 'transparent', 
    color: active ? 'white' : '#94a3b8',
    fontWeight: active ? '600' : '400'
  }}>
    <Icon size={18} />
    <span style={{ fontSize: '0.9rem' }}>{label}</span>
  </div>
)

const Th = ({ children }) => (
  <th style={{ padding: '16px 24px', fontSize: '0.75rem', fontWeight: '600', textTransform: 'uppercase', color: DS.colors.text.secondary, letterSpacing: '0.05em' }}>
    {children}
  </th>
)

const inputStyle = { width: '100%', padding: '12px', borderRadius: DS.radius, border: `1px solid ${DS.colors.border}`, fontSize: '0.95rem', outline: 'none', background: '#f8fafc', color: DS.colors.text.main }
const Input = (props) => <input {...props} style={inputStyle} />

export default App