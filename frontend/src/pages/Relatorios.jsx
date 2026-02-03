import { useState, useEffect, useMemo } from 'react'
import axios from 'axios'
import jsPDF from 'jspdf'
import 'jspdf-autotable'
import { 
  FileBarChart, 
  Download, 
  PieChart,
  TrendingUp,
  Calendar,
  Truck,
  Loader2
} from 'lucide-react'

// --- COMPONENTES VISUAIS INTERNOS (Para não depender de arquivos externos) ---

function QuickStat({ label, value }) {
  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="text-2xl font-bold text-slate-800 mt-1.5 tabular-nums">{value}</p>
    </div>
  )
}

function DistributionBar({ label, value, total, color }) {
  const percentage = total > 0 ? (value / total) * 100 : 0
  
  const colors = {
    emerald: 'bg-emerald-500',
    blue: 'bg-blue-500',
    amber: 'bg-amber-500',
    red: 'bg-red-500'
  }

  return (
    <div>
      <div className="flex items-center justify-between text-sm mb-2">
        <span className="text-slate-600 font-medium">{label}</span>
        <span className="text-slate-500">{value} ({percentage.toFixed(0)}%)</span>
      </div>
      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
        <div 
          className={`h-full ${colors[color] || 'bg-slate-500'} rounded-full transition-all duration-500`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}

function ReportCard({ icon: Icon, title, description, onClick, loading }) {
  return (
    <button 
      onClick={onClick}
      disabled={loading}
      className="w-full text-left bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:border-blue-500 hover:shadow-md transition-all group disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors">
        <Icon className="w-5 h-5 text-blue-600" />
      </div>
      <h4 className="font-bold text-slate-800 mb-1">{title}</h4>
      <p className="text-sm text-slate-500">{loading ? "Gerando..." : description}</p>
    </button>
  )
}

// --- PÁGINA PRINCIPAL ---

export default function Relatorios() {
  const [veiculos, setVeiculos] = useState([])
  const [loading, setLoading] = useState(true)
  const [pdfLoading, setPdfLoading] = useState(false)

  // URL da API
  const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`${API_URL}/veiculos/`)
        setVeiculos(response.data)
      } catch (error) {
        console.error("Erro ao buscar dados", error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  // Cálculos Automáticos (Stats)
  const stats = useMemo(() => ({
    total: veiculos.length,
    disponiveis: veiculos.filter(v => v.status === 'DISPONIVEL').length,
    emRota: veiculos.filter(v => v.status === 'EM ROTA').length,
    emManutencao: veiculos.filter(v => v.status === 'EM MANUTENCAO').length
  }), [veiculos])

  // Mock de manutenções (Já que ainda não criamos o backend de manutenção)
  // Futuramente isso virá da API
  const manutencoes = [] 
  const custoTotal = 0
  const custoMedio = 0

  // --- FUNÇÃO GERADORA DE PDF ---
  const gerarRelatorioFrota = () => {
    setPdfLoading(true)
    try {
      const doc = new jsPDF()

      // Cabeçalho
      doc.setFillColor(37, 99, 235) // Azul
      doc.rect(0, 0, 210, 20, 'F')
      doc.setTextColor(255, 255, 255)
      doc.setFontSize(16)
      doc.text("FleetMaster - Relatório Geral da Frota", 14, 13)

      // Informações Gerais
      doc.setTextColor(0, 0, 0)
      doc.setFontSize(10)
      doc.text(`Gerado em: ${new Date().toLocaleDateString()} às ${new Date().toLocaleTimeString()}`, 14, 30)
      doc.text(`Total de Veículos: ${stats.total}`, 14, 36)

      // Tabela
      const tableColumn = ["Marca", "Modelo", "Placa", "Ano", "Status"]
      const tableRows = veiculos.map(v => [v.marca, v.modelo, v.placa, v.ano, v.status])

      doc.autoTable({
        head: [tableColumn],
        body: tableRows,
        startY: 45,
        headStyles: { fillColor: [37, 99, 235] },
        alternateRowStyles: { fillColor: [240, 240, 240] }
      })

      doc.save(`relatorio_frota_${Date.now()}.pdf`)
    } catch (error) {
      alert("Erro ao gerar PDF")
    } finally {
      setPdfLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-50">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
      </div>
    )
  }

  return (
    <div className="p-6 lg:p-8 space-y-8 bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Relatórios</h1>
          <p className="text-sm text-slate-500 mt-1">
            Análises e insights da frota
          </p>
        </div>
        <button 
          onClick={gerarRelatorioFrota}
          disabled={pdfLoading}
          className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-4 py-2.5 rounded-lg font-medium transition-colors disabled:opacity-50"
        >
          {pdfLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
          Exportar Dados
        </button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <QuickStat label="Veículos" value={stats.total} />
        <QuickStat label="Manutenções Realizadas" value={manutencoes.length} />
        <QuickStat label="Custo Total" value={`R$ ${custoTotal.toLocaleString('pt-BR')}`} />
        <QuickStat label="Disponibilidade" value={`${stats.total > 0 ? ((stats.disponiveis/stats.total)*100).toFixed(0) : 0}%`} />
      </div>

      {/* Reports Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        
        {/* Fleet Distribution */}
        <div className="bg-white rounded-xl p-7 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-800">Distribuição da Frota</h3>
            <PieChart className="w-5 h-5 text-slate-400" />
          </div>
          
          <div className="space-y-4">
            <DistributionBar 
              label="Disponíveis" 
              value={stats.disponiveis} 
              total={stats.total} 
              color="emerald" 
            />
            <DistributionBar 
              label="Em Rota" 
              value={stats.emRota} 
              total={stats.total} 
              color="blue" 
            />
            <DistributionBar 
              label="Em Manutenção" 
              value={stats.emManutencao} 
              total={stats.total} 
              color="amber" 
            />
          </div>
        </div>

        {/* Cost Analysis (Placeholder para o futuro) */}
        <div className="bg-white rounded-xl p-7 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-800">Análise de Custos</h3>
            <TrendingUp className="w-5 h-5 text-slate-400" />
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-slate-100">
              <span className="text-sm text-slate-500">Total gasto em manutenções</span>
              <span className="font-semibold text-slate-900">R$ 0,00</span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-slate-100">
              <span className="text-sm text-slate-500">Custo médio por manutenção</span>
              <span className="font-semibold text-slate-900">R$ 0,00</span>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg text-sm text-blue-700 text-center">
              Módulo de Manutenção em desenvolvimento
            </div>
          </div>
        </div>
      </div>

      {/* Available Reports */}
      <div>
        <h3 className="font-bold text-slate-900 mb-4">Relatórios Disponíveis</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <ReportCard 
            icon={Truck}
            title="Relatório de Frota"
            description="Baixar lista completa de veículos e status em PDF."
            onClick={gerarRelatorioFrota}
            loading={pdfLoading}
          />
          <ReportCard 
            icon={Calendar}
            title="Histórico Mensal"
            description="Manutenções e custos por período (Em breve)."
            onClick={() => alert("Funcionalidade em desenvolvimento")}
          />
          <ReportCard 
            icon={FileBarChart}
            title="Análise Preditiva"
            description="Previsão de manutenções futuras (Em breve)."
            onClick={() => alert("Funcionalidade em desenvolvimento")}
          />
        </div>
      </div>
    </div>
  )
}