import type { DashboardSummary } from "@/types/dashboard"
import { TrendingUp, TrendingDown, DollarSign, Activity } from "lucide-react"

interface SummaryPanelProps {
  data?: DashboardSummary
}

export function SummaryPanel({ data }: SummaryPanelProps) {
  if (!data) return null

  const stats = [
    {
      name: "Total P&L",
      value: `$${data.totalPnL.toLocaleString()}`,
      change: data.pnlChange,
      icon: data.totalPnL >= 0 ? TrendingUp : TrendingDown,
      color: data.totalPnL >= 0 ? "text-green-600" : "text-red-600",
    },
    {
      name: "Active Trades",
      value: data.activeTrades.toString(),
      change: data.activeTradesChange,
      icon: Activity,
      color: "text-blue-600",
    },
    {
      name: "Total Trades",
      value: data.totalTrades.toString(),
      change: data.totalTradesChange,
      icon: DollarSign,
      color: "text-purple-600",
    },
    {
      name: "Win Rate",
      value: `${data.winRate}%`,
      change: data.winRateChange,
      icon: TrendingUp,
      color: "text-green-600",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <div key={stat.name} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <Icon className={`w-8 h-8 ${stat.color}`} />
            </div>
            <div className="mt-4 flex items-center">
              <span className={`text-sm font-medium ${stat.change >= 0 ? "text-green-600" : "text-red-600"}`}>
                {stat.change >= 0 ? "+" : ""}
                {stat.change}%
              </span>
              <span className="text-sm text-gray-500 ml-2">vs last period</span>
            </div>
          </div>
        )
      })}
    </div>
  )
}
