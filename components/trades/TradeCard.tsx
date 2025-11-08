import type { Trade } from "@/types/trades"
import { TrendingUp, TrendingDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface TradeCardProps {
  trade: Trade
  compact?: boolean
}

export function TradeCard({ trade, compact = false }: TradeCardProps) {
  const isProfit = trade.pnl >= 0
  const isLong = trade.direction === "LONG"

  return (
    <div className={cn("bg-white border rounded-lg hover:shadow-md transition-shadow", compact ? "p-3" : "p-4")}>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center space-x-2">
          <span
            className={cn(
              "px-2 py-1 rounded text-xs font-medium",
              isLong ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800",
            )}
          >
            {trade.direction}
          </span>
          <span className="font-medium text-gray-900">{trade.asset}</span>
        </div>
        <div className={cn("flex items-center text-sm font-medium", isProfit ? "text-green-600" : "text-red-600")}>
          {isProfit ? <TrendingUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}$
          {trade.pnl.toLocaleString()}
        </div>
      </div>

      {!compact && (
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-gray-600">Entry:</span>
            <span className="ml-2 font-medium">${trade.entryPrice}</span>
          </div>
          <div>
            <span className="text-gray-600">Exit:</span>
            <span className="ml-2 font-medium">{trade.exitPrice ? `$${trade.exitPrice}` : "Open"}</span>
          </div>
          <div>
            <span className="text-gray-600">TP:</span>
            <span className="ml-2 font-medium">${trade.takeProfit}</span>
          </div>
          <div>
            <span className="text-gray-600">SL:</span>
            <span className="ml-2 font-medium">${trade.stopLoss}</span>
          </div>
        </div>
      )}

      <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
        <span>{trade.strategy}</span>
        <span>{new Date(trade.timestamp).toLocaleString()}</span>
      </div>
    </div>
  )
}
