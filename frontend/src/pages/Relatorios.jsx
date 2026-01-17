import { 
  FileBarChart, 
  Download, 
  PieChart,
  TrendingUp,
  Calendar,
  Truck
} from 'lucide-react'
import { Button } from '../components/ui'
import { useVeiculos, useManutencoes } from '../hooks/useData'

export default function Relatorios() {
  const { veiculos, stats } = useVeiculos()
  const { manutencoes } = useManutencoes()

  const custoTotal = manutencoes.reduce((acc, m) => acc + (m.custo || 0), 0)
  const custoMedio = manutencoes.length > 0 ? custoTotal / manutencoes.length : 0

  return (
    <div className="p-5 sm:p-6 lg:p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Relatórios</h1>
          <p className="text-sm text-slate-400 mt-1">
            Análises e insights da frota
          </p>
        </div>
        <Button variant="secondary" icon={Download}>
          Exportar Dados
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <QuickStat label="Veículos" value={stats.total} />
        <QuickStat label="Manutenções" value={manutencoes.length} />
        <QuickStat label="Custo Total" value={`R$ ${custoTotal.toLocaleString('pt-BR')}`} />
        <QuickStat label="Custo Médio" value={`R$ ${custoMedio.toLocaleString('pt-BR', { maximumFractionDigits: 0 })}`} />
      </div>

      {/* Reports Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        {/* Fleet Distribution */}
        <div className="glass rounded-xl p-7">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-slate-100">Distribuição da Frota</h3>
            <PieChart className="w-5 h-5 text-slate-500" />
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

        {/* Cost Analysis */}
        <div className="glass rounded-xl p-7">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-slate-100">Análise de Custos</h3>
            <TrendingUp className="w-5 h-5 text-slate-500" />
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-slate-700/30">
              <span className="text-sm text-slate-400">Total gasto em manutenções</span>
              <span className="font-semibold text-slate-100">
                R$ {custoTotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-slate-700/30">
              <span className="text-sm text-slate-400">Custo médio por manutenção</span>
              <span className="font-semibold text-slate-100">
                R$ {custoMedio.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </span>
            </div>
            <div className="flex items-center justify-between py-3">
              <span className="text-sm text-slate-400">Custo por veículo</span>
              <span className="font-semibold text-slate-100">
                R$ {(stats.total > 0 ? custoTotal / stats.total : 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Available Reports */}
      <div>
        <h3 className="font-semibold text-slate-100 mb-4">Relatórios Disponíveis</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <ReportCard 
            icon={Truck}
            title="Relatório de Frota"
            description="Visão completa de todos os veículos"
          />
          <ReportCard 
            icon={Calendar}
            title="Histórico Mensal"
            description="Manutenções e custos por período"
          />
          <ReportCard 
            icon={FileBarChart}
            title="Análise Preditiva"
            description="Previsão de manutenções"
          />
        </div>
      </div>
    </div>
  )
}

function QuickStat({ label, value }) {
  return (
    <div className="glass rounded-xl p-6">
      <p className="text-sm text-slate-400">{label}</p>
      <p className="text-2xl font-bold text-slate-100 mt-1.5 tabular-nums">{value}</p>
    </div>
  )
}

function DistributionBar({ label, value, total, color }) {
  const percentage = total > 0 ? (value / total) * 100 : 0
  
  const colors = {
    emerald: 'bg-emerald-500',
    blue: 'bg-blue-500',
    amber: 'bg-amber-500'
  }

  return (
    <div>
      <div className="flex items-center justify-between text-sm mb-2">
        <span className="text-slate-300">{label}</span>
        <span className="text-slate-400">{value} ({percentage.toFixed(0)}%)</span>
      </div>
      <div className="h-2 bg-slate-700/50 rounded-full overflow-hidden">
        <div 
          className={`h-full ${colors[color]} rounded-full transition-all duration-500`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}

function ReportCard({ icon: Icon, title, description }) {
  return (
    <div className="glass rounded-xl p-6 hover:bg-slate-700/30 transition-colors cursor-pointer card-hover">
      <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center mb-4">
        <Icon className="w-5 h-5 text-blue-400" />
      </div>
      <h4 className="font-medium text-slate-200 mb-1">{title}</h4>
      <p className="text-sm text-slate-500">{description}</p>
    </div>
  )
}
