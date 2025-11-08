export interface Strategy {
  id: string
  name: string
  asset: string
  isActive: boolean
  takeProfit: number
  stopLoss: number
  pnl: number
  totalTrades: number
  winRate: number
}
