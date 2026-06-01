import Link from 'next/link'
import { TrendingUp, BarChart3, ShieldCheck, Smartphone, ArrowRight, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

const features = [
  {
    icon: BarChart3,
    title: 'Dashboard visual',
    description: 'Veja receitas, despesas e saldo em cards claros com gráficos de pizza por categoria.',
  },
  {
    icon: ShieldCheck,
    title: 'Dados protegidos',
    description: 'Autenticação segura via Supabase e Row Level Security — cada usuário acessa só os seus dados.',
  },
  {
    icon: Smartphone,
    title: 'Responsivo',
    description: 'Interface adaptável para desktop e celular. Gerencie suas finanças de qualquer dispositivo.',
  },
]

const benefits = [
  'Registro rápido de receitas e despesas',
  'Filtros por mês, categoria e tipo',
  'Busca por descrição',
  'Exportação em CSV',
  'Categorias pré-definidas',
  'Saldo em tempo real',
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <header className="border-b border-gray-100 dark:border-gray-800">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <TrendingUp className="h-5 w-5 text-white" />
            </div>
            <span className="font-bold text-gray-900 dark:text-white text-lg">Finanças</span>
          </div>
          <div className="flex gap-2">
            <Link href="/login">
              <Button variant="ghost" size="sm">Entrar</Button>
            </Link>
            <Link href="/register">
              <Button size="sm">Começar grátis</Button>
            </Link>
          </div>
        </div>
      </header>

      <section className="max-w-5xl mx-auto px-6 pt-20 pb-16 text-center">
        <span className="inline-flex items-center gap-1.5 bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-400 text-xs font-semibold px-3 py-1 rounded-full border border-blue-200 dark:border-blue-800 mb-6">
          <TrendingUp className="h-3.5 w-3.5" />
          Controle financeiro simples
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white leading-tight max-w-2xl mx-auto">
          Organize suas finanças{' '}
          <span className="text-blue-600">sem complicação</span>
        </h1>
        <p className="mt-5 text-lg text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
          Registre receitas e despesas, acompanhe seu saldo e visualize para onde vai seu dinheiro — tudo em um único lugar.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/register">
            <Button size="lg" className="gap-2 w-full sm:w-auto">
              Criar conta grátis <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/login">
            <Button size="lg" variant="outline" className="w-full sm:w-auto">
              Já tenho conta
            </Button>
          </Link>
        </div>
      </section>

      <section className="bg-gray-50 dark:bg-gray-900 py-16">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-center text-gray-900 dark:text-white mb-10">
            Tudo o que você precisa
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {features.map(({ icon: Icon, title, description }) => (
              <div key={title} className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-100 dark:border-gray-700">
                <div className="bg-blue-100 dark:bg-blue-950/50 w-10 h-10 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Uma visão completa do seu dinheiro
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mb-8 leading-relaxed">
              Chega de planilhas complicadas. Com o Finanças você tem controle total em poucos cliques.
            </p>
            <ul className="space-y-3">
              {benefits.map(b => (
                <li key={b} className="flex items-center gap-2.5 text-sm text-gray-700 dark:text-gray-300">
                  <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950/30 dark:to-blue-900/20 rounded-2xl p-8 border border-blue-100 dark:border-blue-800">
            <div className="space-y-3">
              {[
                { label: 'Receita Total', value: 'R$ 8.500,00', color: 'text-green-600', bg: 'bg-green-50 dark:bg-green-950/30' },
                { label: 'Despesa Total', value: 'R$ 3.240,00', color: 'text-red-500', bg: 'bg-red-50 dark:bg-red-950/30' },
                { label: 'Saldo', value: 'R$ 5.260,00', color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-950/30' },
              ].map(({ label, value, color, bg }) => (
                <div key={label} className={`${bg} rounded-xl p-4 flex justify-between items-center`}>
                  <span className="text-sm text-gray-500 dark:text-gray-400">{label}</span>
                  <span className={`font-bold ${color}`}>{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-blue-600 py-16">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Comece a controlar agora</h2>
          <p className="text-blue-100 mb-8">Crie sua conta gratuitamente e tenha controle total das suas finanças.</p>
          <Link href="/register">
            <Button size="lg" variant="secondary" className="gap-2">
              Criar conta grátis <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      <footer className="border-t border-gray-100 dark:border-gray-800 py-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Finanças Pessoais. Todos os direitos reservados.
      </footer>
    </div>
  )
}
