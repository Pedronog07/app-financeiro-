'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

const MONTH_NAMES = ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez']

interface MonthFilterProps {
  currentMonth: number
  currentYear: number
}

export function MonthFilter({ currentMonth, currentYear }: MonthFilterProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  function navigate(month: number, year: number) {
    const params = new URLSearchParams(searchParams.toString())
    params.set('month', String(month))
    params.set('year', String(year))
    router.push(`/dashboard?${params.toString()}`)
  }

  function prev() {
    if (currentMonth === 1) navigate(12, currentYear - 1)
    else navigate(currentMonth - 1, currentYear)
  }

  function next() {
    if (currentMonth === 12) navigate(1, currentYear + 1)
    else navigate(currentMonth + 1, currentYear)
  }

  return (
    <div className="flex items-center gap-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-1.5">
      <Button variant="ghost" size="icon" className="h-7 w-7" onClick={prev}>
        <ChevronLeft className="h-4 w-4" />
      </Button>
      <span className="text-sm font-medium min-w-[90px] text-center text-gray-700 dark:text-gray-300">
        {MONTH_NAMES[currentMonth - 1]} {currentYear}
      </span>
      <Button variant="ghost" size="icon" className="h-7 w-7" onClick={next}>
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  )
}
