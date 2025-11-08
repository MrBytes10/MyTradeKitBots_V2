export interface Trade {
  id: string
  asset: string
  direction: "LONG" | "SHORT"
  entryPrice: number
  exitPrice: number | null
  takeProfit: number
  stopLoss: number
  pnl: number
  strategy: string
  timestamp: string
  status: "OPEN" | "CLOSED"
}

export interface TradeFilters {
  strategy: string
  asset: string
  dateFrom: string
  dateTo: string
}
