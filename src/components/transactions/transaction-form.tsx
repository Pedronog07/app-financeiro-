'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { toast } from 'sonner'
import { createClient } from '@/lib/supabase/client'
import { CATEGORIES, type Transaction } from '@/lib/supabase/types'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

const schema = z.object({
  description: z.string().min(1, 'Descrição obrigatória'),
  amount: z.string().min(1, 'Valor obrigatório').refine(v => parseFloat(v.replace(',', '.')) > 0, 'Valor deve ser positivo'),
  date: z.string().min(1, 'Data obrigatória'),
  type: z.enum(['receita', 'despesa']),
  category: z.string().min(1, 'Categoria obrigatória'),
})

type FormData = z.infer<typeof schema>

interface TransactionFormProps {
  open: boolean
  onClose: () => void
  onSuccess: () => void
  transaction?: Transaction
}

export function TransactionForm({ open, onClose, onSuccess, transaction }: TransactionFormProps) {
  const supabase = createClient()
  const [loading, setLoading] = useState(false)
  const isEdit = !!transaction

  const { register, handleSubmit, setValue, watch, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      description: transaction?.description ?? '',
      amount: transaction?.amount ? String(transaction.amount) : '',
      date: transaction?.date ?? new Date().toISOString().split('T')[0],
      type: transaction?.type ?? 'despesa',
      category: transaction?.category ?? '',
    },
  })

  const selectedType = watch('type')
  const selectedCategory = watch('category')

  async function onSubmit(data: FormData) {
    setLoading(true)
    const amount = parseFloat(data.amount.replace(',', '.'))

    const payload = {
      description: data.description,
      amount,
      date: data.date,
      type: data.type,
      category: data.category as import('@/lib/supabase/types').Category,
    }

    let error
    if (isEdit) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ;({ error } = await (supabase.from('transactions') as any).update(payload).eq('id', transaction.id))
    } else {
      const { data: { user } } = await supabase.auth.getUser()
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ;({ error } = await (supabase.from('transactions') as any).insert({ ...payload, user_id: user!.id }))
    }

    setLoading(false)

    if (error) {
      toast.error('Erro ao salvar transação')
      return
    }

    toast.success(isEdit ? 'Transação atualizada!' : 'Transação criada!')
    reset()
    onSuccess()
    onClose()
  }

  function handleClose() {
    reset()
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{isEdit ? 'Editar transação' : 'Nova transação'}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-1">
            <Label>Tipo</Label>
            <div className="grid grid-cols-2 gap-2">
              {(['receita', 'despesa'] as const).map(type => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setValue('type', type)}
                  className={`py-2 rounded-lg border text-sm font-medium transition-colors capitalize ${
                    selectedType === type
                      ? type === 'receita'
                        ? 'bg-green-600 text-white border-green-600'
                        : 'bg-red-500 text-white border-red-500'
                      : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
                  }`}
                >
                  {type === 'receita' ? 'Receita' : 'Despesa'}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1">
            <Label htmlFor="description">Descrição</Label>
            <Input id="description" placeholder="Ex: Almoço, Salário..." {...register('description')} />
            {errors.description && <p className="text-sm text-red-500">{errors.description.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <Label htmlFor="amount">Valor (R$)</Label>
              <Input id="amount" placeholder="0,00" {...register('amount')} />
              {errors.amount && <p className="text-sm text-red-500">{errors.amount.message}</p>}
            </div>
            <div className="space-y-1">
              <Label htmlFor="date">Data</Label>
              <Input id="date" type="date" {...register('date')} />
              {errors.date && <p className="text-sm text-red-500">{errors.date.message}</p>}
            </div>
          </div>

          <div className="space-y-1">
            <Label>Categoria</Label>
            <Select value={selectedCategory ?? ''} onValueChange={v => v && setValue('category', v)}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione..." />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map(cat => (
                  <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.category && <p className="text-sm text-red-500">{errors.category.message}</p>}
          </div>

          <div className="flex gap-2 pt-2">
            <Button type="button" variant="outline" className="flex-1" onClick={handleClose}>
              Cancelar
            </Button>
            <Button type="submit" className="flex-1" disabled={loading}>
              {loading ? 'Salvando...' : isEdit ? 'Salvar' : 'Criar'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
