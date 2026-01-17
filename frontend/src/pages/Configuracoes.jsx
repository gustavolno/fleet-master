import { 
  User, 
  Bell, 
  Shield, 
  Database,
  Moon,
  Globe,
  Zap
} from 'lucide-react'
import { Button, Input, Select } from '../components/ui'

export default function Configuracoes() {
  return (
    <div className="p-5 sm:p-6 lg:p-8 max-w-4xl space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Configurações</h1>
        <p className="text-sm text-slate-400 mt-1">
          Gerencie as preferências do sistema
        </p>
      </div>

      {/* Sections */}
      <div className="space-y-6">
        {/* Profile */}
        <Section icon={User} title="Perfil">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="Nome" defaultValue="Administrador" />
            <Input label="Email" type="email" defaultValue="admin@fleetmaster.com" />
          </div>
          <div className="mt-4">
            <Button>Salvar Alterações</Button>
          </div>
        </Section>

        {/* Notifications */}
        <Section icon={Bell} title="Notificações">
          <div className="space-y-5">
            <Toggle 
              label="Alertas de manutenção" 
              description="Notificações quando veículos precisarem de manutenção"
              defaultChecked 
            />
            <Toggle 
              label="Relatórios semanais" 
              description="Resumo semanal por email"
            />
            <Toggle 
              label="Alertas em tempo real" 
              description="Notificações push no navegador"
              defaultChecked 
            />
          </div>
        </Section>

        {/* System */}
        <Section icon={Database} title="Sistema">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Select 
              label="Idioma"
              options={[
                { value: 'pt-BR', label: 'Português (Brasil)' },
                { value: 'en', label: 'English' },
                { value: 'es', label: 'Español' }
              ]}
            />
            <Select 
              label="Fuso Horário"
              options={[
                { value: 'America/Sao_Paulo', label: 'Brasília (GMT-3)' },
                { value: 'America/New_York', label: 'Nova York (GMT-5)' }
              ]}
            />
          </div>
        </Section>

        {/* Appearance */}
        <Section icon={Moon} title="Aparência">
          <div className="flex gap-4">
            <ThemeOption label="Escuro" active />
            <ThemeOption label="Claro" />
            <ThemeOption label="Sistema" />
          </div>
        </Section>

        {/* Danger Zone */}
        <Section icon={Shield} title="Zona de Perigo" danger>
          <p className="text-sm text-slate-400 mb-4">
            Ações irreversíveis que afetam todos os dados do sistema.
          </p>
          <div className="flex gap-3">
            <Button variant="danger" size="sm">
              Excluir Todos os Dados
            </Button>
            <Button variant="secondary" size="sm">
              Resetar Configurações
            </Button>
          </div>
        </Section>
      </div>
    </div>
  )
}

function Section({ icon: Icon, title, children, danger = false }) {
  return (
    <div className={`glass rounded-xl p-7 ${danger ? 'border-red-500/30' : ''}`}>
      <div className="flex items-center gap-3 mb-6">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${danger ? 'bg-red-500/20' : 'bg-slate-700/50'}`}>
          <Icon className={`w-5 h-5 ${danger ? 'text-red-400' : 'text-slate-400'}`} />
        </div>
        <h2 className="text-lg font-semibold text-slate-100">{title}</h2>
      </div>
      {children}
    </div>
  )
}

function Toggle({ label, description, defaultChecked = false }) {
  return (
    <label className="flex items-start justify-between gap-4 cursor-pointer group">
      <div>
        <p className="text-sm font-medium text-slate-200 group-hover:text-slate-100 transition-colors">
          {label}
        </p>
        <p className="text-sm text-slate-500">{description}</p>
      </div>
      <div className="relative shrink-0 mt-0.5">
        <input 
          type="checkbox" 
          defaultChecked={defaultChecked}
          className="sr-only peer"
        />
        <div className="w-11 h-6 bg-slate-700 rounded-full peer-checked:bg-blue-600 transition-colors" />
        <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-5" />
      </div>
    </label>
  )
}

function ThemeOption({ label, active = false }) {
  return (
    <button className={`
      flex-1 py-3 px-4 rounded-lg text-sm font-medium transition-all
      ${active 
        ? 'bg-blue-500/20 text-blue-400 ring-1 ring-blue-500/30' 
        : 'bg-slate-700/30 text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'
      }
    `}>
      {label}
    </button>
  )
}
