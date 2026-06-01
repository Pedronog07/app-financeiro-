import { Suspense } from 'react'
import { TransactionsClient } from '@/components/transactions/transactions-client'

export default function TransactionsPage() {
  return (
    <Suspense fallback={<div className="p-6 text-gray-400 text-sm">Carregando...</div>}>
      <TransactionsClient />
    </Suspense>
  )
}
