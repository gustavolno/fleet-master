import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom'
import Sidebar from './components/layout/sidebar' // Importando SEU sidebar
import Dashboard from './pages/Dashboard'
import Relatorios from './pages/Relatorios'
import Manutencoes from './pages/Manutencoes'

// Layout Base (Sidebar Fixa + Conteúdo Variável)
const Layout = () => {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f8fafc' }}>
      {/* O Sidebar fica fixo na esquerda */}
      <Sidebar />
      
      {/* O Main Content ajusta a margem para não ficar atrás do Sidebar */}
      {/* Ajustei o margin-left para 240px (largura do sidebar aberto) ou 72px */}
      {/* Se estiver usando Tailwind, as classes do Sidebar já cuidam disso, mas aqui forçamos um padding */}
      <main style={{ flex: 1, marginLeft: '72px', padding: '0', transition: 'margin 0.3s' }}>
         {/* O Outlet é onde as páginas (Dashboard, Relatorios) vão aparecer */}
         <Outlet />
      </main>
    </div>
  )
}

// Páginas temporárias para os botões não darem erro 404
const Configuracoes = () => <div style={{padding: 40}}><h1>Configurações do Sistema</h1></div>

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          {/* Rotas definidas no seu Sidebar.jsx */}
          <Route index element={<Dashboard />} /> {/* Rota Principal */}
          <Route path="manutencoes" element={<Manutencoes />} />
          <Route path="relatorios" element={<Relatorios />} />
          <Route path="configuracoes" element={<Configuracoes />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App