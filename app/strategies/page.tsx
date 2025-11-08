"use client"

import { StrategyCard } from "@/components/strategies/StrategyCard"
import { useStrategies } from "@/hooks/useStrategies"
import { LoadingSpinner } from "@/components/ui/LoadingSpinner"
import { ErrorMessage } from "@/components/ui/ErrorMessage"
import { Button } from "@/components/ui/Button"
import { Plus } from "lucide-react"

export default function StrategiesPage() {
  const { data: strategies, isLoading, error } = useStrategies()

  if (isLoading) return <LoadingSpinner />
  if (error) return <ErrorMessage message="Failed to load strategies" />

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Trading Strategies</h1>
        <Button className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add Strategy
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {strategies?.map((strategy) => (
          <StrategyCard key={strategy.id} strategy={strategy} />
        ))}
      </div>
    </div>
  )
}
