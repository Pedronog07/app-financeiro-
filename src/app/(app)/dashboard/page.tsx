import { createClient } from '@/lib/supabase/server'
import { SummaryCards } from '@/components/dashboard/summary-cards'
import { CategoryChart } from '@/components/dashboard/category-chart'
import { MonthFilter } from '@/components/dashboard/month-filter'
import type { Transaction } from '@/lib/supabase/types'

interface PageProps {
  searchParams: Promise<{ month?: string; year?: string }>
}

export default async function DashboardPage({ searchParams }: PageProps) {
  const params = await searchParams
  const supabase = await createClient()

  const now = new Date()
  const month = parseInt(params.month ?? String(now.getMonth() + 1))
  const year = parseInt(params.year ?? String(now.getFullYear()))

  const startDate = `${year}-${String(month).padStart(2, '0')}-01`
  const endDate = new Date(year, month, 0)
  const endDateStr = `${year}-${String(month).padStart(2, '0')}-${String(endDate.getDate()).padStart(2, '0')}`

  const { data: transactions } = await supabase
    .from('transactions')
    .select('*')
    .gte('date', startDate)
    .lte('date', endDateStr)
    .order('date', { ascending: false })

  const rows = (transactions ?? []) as Transaction[]

  const income = rows.filter(t => t.type === 'receita').reduce((s, t) => s + t.amount, 0)
  const expenses = rows.filter(t => t.type === 'despesa').reduce((s, t) => s + t.amount, 0)

  const expensesByCategory = rows
    .filter(t => t.type === 'despesa')
    .reduce<Record<string, number>>((acc, t) => {
      acc[t.category] = (acc[t.category] ?? 0) + t.amount
      return acc
    }, {})

  const incomeByCategory = rows
    .filter(t => t.type === 'receita')
    .reduce<Record<string, number>>((acc, t) => {
      acc[t.category] = (acc[t.category] ?? 0) + t.amount
      return acc
    }, {})

  const expenseChartData = Object.entries(expensesByCategory).map(([name, value]) => ({ name, value }))
  const incomeChartData = Object.entries(incomeByCategory).map(([name, value]) => ({ name, value }))

  const MONTH_NAMES = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro']

  return (
    <div className="p-6 space-y-6 max-w-5xl mx-auto w-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-0.5">{MONTH_NAMES[month - 1]} {year}</p>
        </div>
        <MonthFilter currentMonth={month} currentYear={year} />
      </div>

      <SummaryCards income={income} expenses={expenses} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <CategoryChart data={expenseChartData} title="Despesas por Categoria" />
        <CategoryChart data={incomeChartData} title="Receitas por Categoria" />
      </div>
    </div>
  )
}
