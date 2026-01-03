import { useState } from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { 
  Users, 
  Image, 
  DollarSign, 
  Activity, 
  Settings, 
  LogOut,
  LayoutDashboard,
  TrendingUp,
  TrendingDown,
  BarChart3,
  Calendar,
  Search,
  Bell,
  ChevronDown,
  MoreHorizontal,
  Edit,
  Trash2,
  Eye,
  Download,
  Filter,
  Plus,
  RefreshCw,
  Check,
  X,
  AlertCircle,
  Mail,
  Phone,
  Crown,
  Shield,
  Zap,
  CreditCard,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Link } from 'react-router-dom';

interface AdminDashboardProps {
  onLogout: () => void;
}

type ActiveSection = 'dashboard' | 'users' | 'characters' | 'analytics' | 'settings';

export function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const { t } = useLanguage();
  const [activeSection, setActiveSection] = useState<ActiveSection>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');

  const stats = [
    {
      label: t.admin.stats.totalUsers,
      value: '12,458',
      change: '+12%',
      trend: 'up',
      icon: Users,
      color: 'neon-cyan',
      bgColor: 'bg-neon-cyan/20',
    },
    {
      label: t.admin.stats.totalCharacters,
      value: '54,892',
      change: '+28%',
      trend: 'up',
      icon: Image,
      color: 'neon-purple',
      bgColor: 'bg-neon-purple/20',
    },
    {
      label: t.admin.stats.activeToday,
      value: '2,847',
      change: '+5%',
      trend: 'up',
      icon: Activity,
      color: 'neon-green',
      bgColor: 'bg-neon-green/20',
    },
    {
      label: t.admin.stats.revenue,
      value: 'R$ 48.5K',
      change: '+18%',
      trend: 'up',
      icon: DollarSign,
      color: 'neon-pink',
      bgColor: 'bg-neon-pink/20',
    },
  ];

  const recentUsers = [
    { id: 1, name: 'João Silva', email: 'joao@email.com', plan: 'Pro', date: '2024-01-15', status: 'active', characters: 24, avatar: 'J' },
    { id: 2, name: 'Maria Santos', email: 'maria@email.com', plan: 'Free', date: '2024-01-15', status: 'active', characters: 5, avatar: 'M' },
    { id: 3, name: 'Pedro Costa', email: 'pedro@email.com', plan: 'Pro', date: '2024-01-14', status: 'inactive', characters: 18, avatar: 'P' },
    { id: 4, name: 'Ana Oliveira', email: 'ana@email.com', plan: 'Enterprise', date: '2024-01-14', status: 'active', characters: 156, avatar: 'A' },
    { id: 5, name: 'Carlos Lima', email: 'carlos@email.com', plan: 'Free', date: '2024-01-13', status: 'active', characters: 3, avatar: 'C' },
    { id: 6, name: 'Beatriz Ferreira', email: 'beatriz@email.com', plan: 'Pro', date: '2024-01-13', status: 'pending', characters: 42, avatar: 'B' },
  ];

  const recentCharacters = [
    { id: 1, name: 'Cyber Warrior', creator: 'João Silva', date: '2024-01-15', downloads: 1234, status: 'approved', category: 'Sci-Fi' },
    { id: 2, name: 'Forest Elf', creator: 'Maria Santos', date: '2024-01-15', downloads: 892, status: 'approved', category: 'Fantasy' },
    { id: 3, name: 'Robot Unit X7', creator: 'Pedro Costa', date: '2024-01-14', downloads: 2156, status: 'pending', category: 'Sci-Fi' },
    { id: 4, name: 'Dark Knight', creator: 'Ana Oliveira', date: '2024-01-14', downloads: 567, status: 'approved', category: 'Medieval' },
    { id: 5, name: 'Alien Hunter', creator: 'Carlos Lima', date: '2024-01-13', downloads: 445, status: 'rejected', category: 'Sci-Fi' },
  ];

  const recentTransactions = [
    { id: 1, user: 'João Silva', plan: 'Pro', amount: 'R$ 49,90', date: '2024-01-15', status: 'completed' },
    { id: 2, user: 'Ana Oliveira', plan: 'Enterprise', amount: 'R$ 199,90', date: '2024-01-14', status: 'completed' },
    { id: 3, user: 'Beatriz Ferreira', plan: 'Pro', amount: 'R$ 49,90', date: '2024-01-13', status: 'pending' },
    { id: 4, user: 'Lucas Mendes', plan: 'Pro', amount: 'R$ 49,90', date: '2024-01-12', status: 'completed' },
  ];

  const sidebarItems = [
    { icon: LayoutDashboard, label: t.admin.dashboard, section: 'dashboard' as ActiveSection },
    { icon: Users, label: t.admin.users, section: 'users' as ActiveSection },
    { icon: Image, label: t.admin.characters, section: 'characters' as ActiveSection },
    { icon: BarChart3, label: 'Analytics', section: 'analytics' as ActiveSection },
    { icon: Settings, label: t.admin.settings, section: 'settings' as ActiveSection },
  ];

  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 border border-border/50 hover:border-neon-cyan/30 transition-all duration-300 group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl ${stat.bgColor} flex items-center justify-center`}>
                <stat.icon className={`w-6 h-6 text-${stat.color}`} />
              </div>
              <div className={`flex items-center gap-1 ${stat.trend === 'up' ? 'text-neon-green' : 'text-destructive'} text-sm font-medium`}>
                {stat.trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                {stat.change}
              </div>
            </div>
            <div className="text-3xl font-orbitron font-bold mb-1 group-hover:text-neon-cyan transition-colors">{stat.value}</div>
            <div className="text-sm text-muted-foreground">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Activity Chart */}
        <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 border border-border/50">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-orbitron font-bold text-lg">Atividade Semanal</h3>
            <Button variant="ghost" size="sm" className="text-muted-foreground">
              <RefreshCw className="w-4 h-4 mr-2" />
              Atualizar
            </Button>
          </div>
          <div className="h-64 flex items-end justify-between gap-3">
            {[
              { day: 'Seg', value: 40, users: 234 },
              { day: 'Ter', value: 65, users: 456 },
              { day: 'Qua', value: 45, users: 321 },
              { day: 'Qui', value: 80, users: 678 },
              { day: 'Sex', value: 55, users: 432 },
              { day: 'Sáb', value: 90, users: 789 },
              { day: 'Dom', value: 70, users: 567 },
            ].map((item, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2 group cursor-pointer">
                <div className="relative w-full">
                  <div
                    className="w-full bg-gradient-to-t from-neon-cyan to-neon-purple rounded-t-lg transition-all duration-500 group-hover:from-neon-pink group-hover:to-neon-purple"
                    style={{ height: `${item.value * 2.4}px` }}
                  />
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-card rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-border">
                    {item.users} usuários
                  </div>
                </div>
                <span className="text-xs text-muted-foreground font-medium">{item.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Plans Distribution */}
        <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 border border-border/50">
          <h3 className="font-orbitron font-bold text-lg mb-6">Distribuição de Planos</h3>
          <div className="flex items-center justify-center h-64">
            <div className="relative w-48 h-48">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                <circle cx="50" cy="50" r="40" fill="none" stroke="hsl(var(--neon-cyan))" strokeWidth="12" strokeDasharray="125.6 251.2" />
                <circle cx="50" cy="50" r="40" fill="none" stroke="hsl(var(--neon-purple))" strokeWidth="12" strokeDasharray="75.4 251.2" strokeDashoffset="-125.6" />
                <circle cx="50" cy="50" r="40" fill="none" stroke="hsl(var(--neon-pink))" strokeWidth="12" strokeDasharray="50.2 251.2" strokeDashoffset="-201" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-orbitron font-bold">12.4K</span>
                <span className="text-xs text-muted-foreground">Total</span>
              </div>
            </div>
            <div className="ml-8 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded-full bg-neon-cyan" />
                <div>
                  <span className="text-sm font-medium">Free</span>
                  <span className="text-xs text-muted-foreground ml-2">6,229 (50%)</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded-full bg-neon-purple" />
                <div>
                  <span className="text-sm font-medium">Pro</span>
                  <span className="text-xs text-muted-foreground ml-2">3,737 (30%)</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded-full bg-neon-pink" />
                <div>
                  <span className="text-sm font-medium">Enterprise</span>
                  <span className="text-xs text-muted-foreground ml-2">2,492 (20%)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Users */}
        <div className="lg:col-span-2 bg-card/50 backdrop-blur-sm rounded-2xl p-6 border border-border/50">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-orbitron font-bold">Usuários Recentes</h3>
            <Button variant="outline" size="sm" className="border-neon-cyan/50 text-neon-cyan hover:bg-neon-cyan/10">
              Ver Todos
            </Button>
          </div>
          <div className="space-y-4">
            {recentUsers.slice(0, 4).map((user) => (
              <div key={user.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center">
                    <span className="text-sm font-bold text-primary-foreground">{user.avatar}</span>
                  </div>
                  <div>
                    <div className="font-medium">{user.name}</div>
                    <div className="text-xs text-muted-foreground">{user.email}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    user.plan === 'Pro' ? 'bg-neon-purple/20 text-neon-purple' :
                    user.plan === 'Enterprise' ? 'bg-neon-pink/20 text-neon-pink' :
                    'bg-neon-cyan/20 text-neon-cyan'
                  }`}>
                    {user.plan}
                  </span>
                  <span className={`w-2 h-2 rounded-full ${
                    user.status === 'active' ? 'bg-neon-green' :
                    user.status === 'inactive' ? 'bg-muted-foreground' :
                    'bg-yellow-500'
                  }`} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 border border-border/50">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-orbitron font-bold">Transações</h3>
            <CreditCard className="w-5 h-5 text-neon-green" />
          </div>
          <div className="space-y-4">
            {recentTransactions.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-muted/50 transition-colors">
                <div>
                  <div className="font-medium text-sm">{tx.user}</div>
                  <div className="text-xs text-muted-foreground">{tx.plan}</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-neon-green">{tx.amount}</div>
                  <div className={`text-xs ${tx.status === 'completed' ? 'text-neon-green' : 'text-yellow-500'}`}>
                    {tx.status === 'completed' ? 'Concluído' : 'Pendente'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderUsers = () => (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Buscar usuários..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-card/50 border-border/50"
          />
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="border-border/50">
            <Filter className="w-4 h-4 mr-2" />
            Filtrar
          </Button>
          <Button variant="outline" className="border-border/50">
            <Download className="w-4 h-4 mr-2" />
            Exportar
          </Button>
          <Button className="bg-gradient-to-r from-neon-cyan to-neon-purple">
            <Plus className="w-4 h-4 mr-2" />
            Novo Usuário
          </Button>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-card/50 backdrop-blur-sm rounded-2xl border border-border/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-muted-foreground border-b border-border/50 bg-muted/30">
                <th className="p-4 font-medium">Usuário</th>
                <th className="p-4 font-medium">Email</th>
                <th className="p-4 font-medium">Plano</th>
                <th className="p-4 font-medium">Personagens</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium">Data</th>
                <th className="p-4 font-medium">Ações</th>
              </tr>
            </thead>
            <tbody>
              {recentUsers.map((user) => (
                <tr key={user.id} className="border-b border-border/30 hover:bg-muted/30 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center">
                        <span className="text-sm font-bold text-primary-foreground">{user.avatar}</span>
                      </div>
                      <span className="font-medium">{user.name}</span>
                    </div>
                  </td>
                  <td className="p-4 text-muted-foreground">{user.email}</td>
                  <td className="p-4">
                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
                      user.plan === 'Pro' ? 'bg-neon-purple/20 text-neon-purple' :
                      user.plan === 'Enterprise' ? 'bg-neon-pink/20 text-neon-pink' :
                      'bg-neon-cyan/20 text-neon-cyan'
                    }`}>
                      {user.plan === 'Enterprise' && <Crown className="w-3 h-3" />}
                      {user.plan === 'Pro' && <Zap className="w-3 h-3" />}
                      {user.plan}
                    </span>
                  </td>
                  <td className="p-4 text-muted-foreground">{user.characters}</td>
                  <td className="p-4">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                      user.status === 'active' ? 'bg-neon-green/20 text-neon-green' :
                      user.status === 'inactive' ? 'bg-muted text-muted-foreground' :
                      'bg-yellow-500/20 text-yellow-500'
                    }`}>
                      {user.status === 'active' && <Check className="w-3 h-3" />}
                      {user.status === 'inactive' && <X className="w-3 h-3" />}
                      {user.status === 'pending' && <AlertCircle className="w-3 h-3" />}
                      {user.status === 'active' ? 'Ativo' : user.status === 'inactive' ? 'Inativo' : 'Pendente'}
                    </span>
                  </td>
                  <td className="p-4 text-muted-foreground">{user.date}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-neon-cyan hover:text-neon-cyan hover:bg-neon-cyan/10">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-neon-purple hover:text-neon-purple hover:bg-neon-purple/10">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <div className="flex items-center justify-between p-4 border-t border-border/50">
          <span className="text-sm text-muted-foreground">Mostrando 1-6 de 12,458 usuários</span>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled>Anterior</Button>
            <Button variant="outline" size="sm" className="bg-neon-cyan/20 border-neon-cyan/50">1</Button>
            <Button variant="outline" size="sm">2</Button>
            <Button variant="outline" size="sm">3</Button>
            <Button variant="outline" size="sm">Próximo</Button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCharacters = () => (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Buscar personagens..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-card/50 border-border/50"
          />
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="border-border/50">
            <Filter className="w-4 h-4 mr-2" />
            Filtrar
          </Button>
          <Button variant="outline" className="border-neon-green/50 text-neon-green hover:bg-neon-green/10">
            <Check className="w-4 h-4 mr-2" />
            Aprovar Selecionados
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-card/50 backdrop-blur-sm rounded-xl p-4 border border-border/50">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Total</span>
            <Image className="w-4 h-4 text-neon-cyan" />
          </div>
          <div className="text-2xl font-orbitron font-bold mt-2">54,892</div>
        </div>
        <div className="bg-card/50 backdrop-blur-sm rounded-xl p-4 border border-border/50">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Aprovados</span>
            <Check className="w-4 h-4 text-neon-green" />
          </div>
          <div className="text-2xl font-orbitron font-bold mt-2 text-neon-green">52,156</div>
        </div>
        <div className="bg-card/50 backdrop-blur-sm rounded-xl p-4 border border-border/50">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Pendentes</span>
            <AlertCircle className="w-4 h-4 text-yellow-500" />
          </div>
          <div className="text-2xl font-orbitron font-bold mt-2 text-yellow-500">2,458</div>
        </div>
        <div className="bg-card/50 backdrop-blur-sm rounded-xl p-4 border border-border/50">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Rejeitados</span>
            <X className="w-4 h-4 text-destructive" />
          </div>
          <div className="text-2xl font-orbitron font-bold mt-2 text-destructive">278</div>
        </div>
      </div>

      {/* Characters Table */}
      <div className="bg-card/50 backdrop-blur-sm rounded-2xl border border-border/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-muted-foreground border-b border-border/50 bg-muted/30">
                <th className="p-4 font-medium">
                  <input type="checkbox" className="rounded border-border" />
                </th>
                <th className="p-4 font-medium">Personagem</th>
                <th className="p-4 font-medium">Criador</th>
                <th className="p-4 font-medium">Categoria</th>
                <th className="p-4 font-medium">Downloads</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium">Data</th>
                <th className="p-4 font-medium">Ações</th>
              </tr>
            </thead>
            <tbody>
              {recentCharacters.map((char) => (
                <tr key={char.id} className="border-b border-border/30 hover:bg-muted/30 transition-colors">
                  <td className="p-4">
                    <input type="checkbox" className="rounded border-border" />
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-neon-purple/30 to-neon-cyan/30 flex items-center justify-center">
                        <Sparkles className="w-6 h-6 text-neon-purple" />
                      </div>
                      <span className="font-medium">{char.name}</span>
                    </div>
                  </td>
                  <td className="p-4 text-muted-foreground">{char.creator}</td>
                  <td className="p-4">
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-muted text-foreground">
                      {char.category}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Download className="w-4 h-4" />
                      {char.downloads.toLocaleString()}
                    </div>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                      char.status === 'approved' ? 'bg-neon-green/20 text-neon-green' :
                      char.status === 'pending' ? 'bg-yellow-500/20 text-yellow-500' :
                      'bg-destructive/20 text-destructive'
                    }`}>
                      {char.status === 'approved' ? 'Aprovado' : char.status === 'pending' ? 'Pendente' : 'Rejeitado'}
                    </span>
                  </td>
                  <td className="p-4 text-muted-foreground">{char.date}</td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-neon-cyan hover:text-neon-cyan hover:bg-neon-cyan/10">
                        <Eye className="w-4 h-4" />
                      </Button>
                      {char.status === 'pending' && (
                        <>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-neon-green hover:text-neon-green hover:bg-neon-green/10">
                            <Check className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10">
                            <X className="w-4 h-4" />
                          </Button>
                        </>
                      )}
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderAnalytics = () => (
    <div className="space-y-6">
      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 border border-border/50">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-neon-cyan/20 flex items-center justify-center">
              <ArrowUpRight className="w-5 h-5 text-neon-cyan" />
            </div>
            <span className="text-sm text-muted-foreground">Taxa de Conversão</span>
          </div>
          <div className="text-3xl font-orbitron font-bold">12.5%</div>
          <div className="text-sm text-neon-green mt-2">+2.1% vs mês anterior</div>
        </div>
        <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 border border-border/50">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-neon-purple/20 flex items-center justify-center">
              <Users className="w-5 h-5 text-neon-purple" />
            </div>
            <span className="text-sm text-muted-foreground">Novos Usuários (30d)</span>
          </div>
          <div className="text-3xl font-orbitron font-bold">2,847</div>
          <div className="text-sm text-neon-green mt-2">+15% vs mês anterior</div>
        </div>
        <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 border border-border/50">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-neon-pink/20 flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-neon-pink" />
            </div>
            <span className="text-sm text-muted-foreground">MRR</span>
          </div>
          <div className="text-3xl font-orbitron font-bold">R$ 156K</div>
          <div className="text-sm text-neon-green mt-2">+18% vs mês anterior</div>
        </div>
        <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 border border-border/50">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-neon-green/20 flex items-center justify-center">
              <Activity className="w-5 h-5 text-neon-green" />
            </div>
            <span className="text-sm text-muted-foreground">Retenção</span>
          </div>
          <div className="text-3xl font-orbitron font-bold">94.2%</div>
          <div className="text-sm text-neon-green mt-2">+0.5% vs mês anterior</div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 border border-border/50">
          <h3 className="font-orbitron font-bold text-lg mb-6">Receita Mensal</h3>
          <div className="h-64 flex items-end justify-between gap-2">
            {[
              { month: 'Jul', value: 65 },
              { month: 'Ago', value: 72 },
              { month: 'Set', value: 68 },
              { month: 'Out', value: 85 },
              { month: 'Nov', value: 92 },
              { month: 'Dez', value: 100 },
            ].map((item, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full bg-gradient-to-t from-neon-pink to-neon-purple rounded-t-lg"
                  style={{ height: `${item.value * 2.4}px` }}
                />
                <span className="text-xs text-muted-foreground">{item.month}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 border border-border/50">
          <h3 className="font-orbitron font-bold text-lg mb-6">Crescimento de Usuários</h3>
          <div className="h-64 flex items-end justify-between gap-2">
            {[
              { month: 'Jul', value: 45 },
              { month: 'Ago', value: 55 },
              { month: 'Set', value: 62 },
              { month: 'Out', value: 75 },
              { month: 'Nov', value: 88 },
              { month: 'Dez', value: 100 },
            ].map((item, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full bg-gradient-to-t from-neon-cyan to-neon-green rounded-t-lg"
                  style={{ height: `${item.value * 2.4}px` }}
                />
                <span className="text-xs text-muted-foreground">{item.month}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Creators */}
      <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 border border-border/50">
        <h3 className="font-orbitron font-bold text-lg mb-6">Top Criadores</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { name: 'João Silva', chars: 156, downloads: '45.2K', rank: 1 },
            { name: 'Maria Santos', chars: 134, downloads: '38.7K', rank: 2 },
            { name: 'Pedro Costa', chars: 98, downloads: '32.1K', rank: 3 },
          ].map((creator) => (
            <div key={creator.rank} className="flex items-center gap-4 p-4 rounded-xl bg-muted/30">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                creator.rank === 1 ? 'bg-yellow-500/20 text-yellow-500' :
                creator.rank === 2 ? 'bg-gray-400/20 text-gray-400' :
                'bg-orange-500/20 text-orange-500'
              }`}>
                #{creator.rank}
              </div>
              <div className="flex-1">
                <div className="font-medium">{creator.name}</div>
                <div className="text-sm text-muted-foreground">{creator.chars} personagens</div>
              </div>
              <div className="text-right">
                <div className="font-bold text-neon-cyan">{creator.downloads}</div>
                <div className="text-xs text-muted-foreground">downloads</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="space-y-6">
      {/* Settings Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* General Settings */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 border border-border/50">
            <h3 className="font-orbitron font-bold text-lg mb-6">Configurações Gerais</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-muted-foreground mb-2">Nome da Plataforma</label>
                <Input defaultValue="CharacterForge" className="bg-background/50 border-border/50" />
              </div>
              <div>
                <label className="block text-sm text-muted-foreground mb-2">Email de Suporte</label>
                <Input defaultValue="suporte@characterforge.com" className="bg-background/50 border-border/50" />
              </div>
              <div>
                <label className="block text-sm text-muted-foreground mb-2">Limite de Personagens (Free)</label>
                <Input type="number" defaultValue="5" className="bg-background/50 border-border/50" />
              </div>
              <div>
                <label className="block text-sm text-muted-foreground mb-2">Limite de Personagens (Pro)</label>
                <Input type="number" defaultValue="50" className="bg-background/50 border-border/50" />
              </div>
            </div>
            <Button className="mt-6 bg-gradient-to-r from-neon-cyan to-neon-purple">
              Salvar Alterações
            </Button>
          </div>

          <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 border border-border/50">
            <h3 className="font-orbitron font-bold text-lg mb-6">Configurações de Email</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-xl bg-muted/30">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-neon-cyan" />
                  <div>
                    <div className="font-medium">Emails de Boas-vindas</div>
                    <div className="text-sm text-muted-foreground">Enviar email ao novo usuário</div>
                  </div>
                </div>
                <input type="checkbox" defaultChecked className="toggle" />
              </div>
              <div className="flex items-center justify-between p-4 rounded-xl bg-muted/30">
                <div className="flex items-center gap-3">
                  <Bell className="w-5 h-5 text-neon-purple" />
                  <div>
                    <div className="font-medium">Notificações de Pagamento</div>
                    <div className="text-sm text-muted-foreground">Alertas de transações</div>
                  </div>
                </div>
                <input type="checkbox" defaultChecked className="toggle" />
              </div>
              <div className="flex items-center justify-between p-4 rounded-xl bg-muted/30">
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-neon-pink" />
                  <div>
                    <div className="font-medium">Alertas de Segurança</div>
                    <div className="text-sm text-muted-foreground">Atividades suspeitas</div>
                  </div>
                </div>
                <input type="checkbox" defaultChecked className="toggle" />
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Settings */}
        <div className="space-y-6">
          <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 border border-border/50">
            <h3 className="font-orbitron font-bold text-lg mb-6">Planos e Preços</h3>
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-neon-cyan/10 border border-neon-cyan/30">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">Free</span>
                  <span className="text-neon-cyan font-bold">R$ 0</span>
                </div>
                <div className="text-sm text-muted-foreground">6,229 usuários</div>
              </div>
              <div className="p-4 rounded-xl bg-neon-purple/10 border border-neon-purple/30">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">Pro</span>
                  <span className="text-neon-purple font-bold">R$ 49,90</span>
                </div>
                <div className="text-sm text-muted-foreground">3,737 usuários</div>
              </div>
              <div className="p-4 rounded-xl bg-neon-pink/10 border border-neon-pink/30">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">Enterprise</span>
                  <span className="text-neon-pink font-bold">R$ 199,90</span>
                </div>
                <div className="text-sm text-muted-foreground">2,492 usuários</div>
              </div>
            </div>
            <Button variant="outline" className="w-full mt-4 border-neon-purple/50 text-neon-purple hover:bg-neon-purple/10">
              Editar Planos
            </Button>
          </div>

          <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 border border-border/50">
            <h3 className="font-orbitron font-bold text-lg mb-6">Backup</h3>
            <div className="text-sm text-muted-foreground mb-4">
              Último backup: 03/01/2026 às 14:30
            </div>
            <Button variant="outline" className="w-full border-neon-green/50 text-neon-green hover:bg-neon-green/10">
              <Download className="w-4 h-4 mr-2" />
              Fazer Backup Agora
            </Button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col fixed h-screen">
        {/* Logo */}
        <div className="p-6 border-b border-sidebar-border">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center">
              <span className="text-primary-foreground font-orbitron font-bold text-xl">C</span>
            </div>
            <span className="font-orbitron font-bold gradient-text text-lg">Admin</span>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {sidebarItems.map((item) => (
            <button
              key={item.label}
              onClick={() => setActiveSection(item.section)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                activeSection === item.section
                  ? 'bg-gradient-to-r from-neon-cyan/20 to-neon-purple/20 text-foreground border border-neon-cyan/30'
                  : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
              }`}
            >
              <item.icon className={`w-5 h-5 ${activeSection === item.section ? 'text-neon-cyan' : ''}`} />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-sidebar-border">
          <Button
            variant="ghost"
            onClick={onLogout}
            className="w-full justify-start gap-3 text-destructive hover:text-destructive hover:bg-destructive/10"
          >
            <LogOut className="w-5 h-5" />
            {t.nav.logout}
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 overflow-auto">
        {/* Header */}
        <header className="bg-card/50 backdrop-blur-sm border-b border-border/50 p-6 sticky top-0 z-10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-orbitron font-bold gradient-text">
                {activeSection === 'dashboard' && t.admin.dashboard}
                {activeSection === 'users' && t.admin.users}
                {activeSection === 'characters' && t.admin.characters}
                {activeSection === 'analytics' && 'Analytics'}
                {activeSection === 'settings' && t.admin.settings}
              </h1>
              <p className="text-muted-foreground">
                Bem-vindo de volta, Admin
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-neon-pink rounded-full" />
              </Button>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="w-4 h-4" />
                <span className="text-sm">{new Date().toLocaleDateString('pt-BR')}</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center">
                <span className="text-sm font-bold text-primary-foreground">A</span>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-6">
          {activeSection === 'dashboard' && renderDashboard()}
          {activeSection === 'users' && renderUsers()}
          {activeSection === 'characters' && renderCharacters()}
          {activeSection === 'analytics' && renderAnalytics()}
          {activeSection === 'settings' && renderSettings()}
        </div>
      </main>
    </div>
  );
}
