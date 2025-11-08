"use client"

import type { Trade } from "@/types/trades"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TradeCard } from "@/components/trades/TradeCard"
import { Button } from "@/components/ui/Button"
import { X } from "lucide-react"

interface ActivePositionsProps {
  trades: Trade[]
}

export function ActivePositions({ trades }: ActivePositionsProps) {
  const activeTrades = trades.filter((trade) => trade.status === "OPEN")

  const handleCloseTrade = (tradeId: string) => {
    // TODO: Replace with real API call to close trade
    console.log("Close trade:", tradeId)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Active Positions ({activeTrades.length})</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activeTrades.length > 0 ? (
            activeTrades.map((trade) => (
              <div key={trade.id} className="relative">
                <TradeCard trade={trade} />
                <Button
                  variant="outline"
                  size="sm"
                  className="absolute top-2 right-2 bg-transparent"
                  onClick={() => handleCloseTrade(trade.id)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-center py-8">No active positions</p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
