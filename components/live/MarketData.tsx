"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown } from "lucide-react"

interface MarketPrice {
  symbol: string
  price: number
  change24h: number
  volume: number
}

export function MarketData() {
  const [marketData, setMarketData] = useState<MarketPrice[]>([
    { symbol: "BTC/USDT", price: 43250.5, change24h: 2.45, volume: 1250000000 },
    { symbol: "ETH/USDT", price: 2650.75, change24h: -1.23, volume: 850000000 },
    { symbol: "ADA/USDT", price: 0.485, change24h: 5.67, volume: 125000000 },
    { symbol: "SOL/USDT", price: 98.45, change24h: 3.21, volume: 95000000 },
  ])

  // Simulate real-time price updates
  useEffect(() => {
    const interval = setInterval(() => {
      setMarketData((prev) =>
        prev.map((item) => ({
          ...item,
          price: item.price * (1 + (Math.random() - 0.5) * 0.001), // Small random price movement
        })),
      )
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  return (
    <Card>
      <CardHeader>
        <CardTitle>Market Data</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {marketData.map((item) => (
            <div key={item.symbol} className="p-4 border rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-medium">{item.symbol}</h3>
                <div className={`flex items-center ${item.change24h >= 0 ? "text-green-600" : "text-red-600"}`}>
                  {item.change24h >= 0 ? (
                    <TrendingUp className="w-4 h-4 mr-1" />
                  ) : (
                    <TrendingDown className="w-4 h-4 mr-1" />
                  )}
                  {item.change24h.toFixed(2)}%
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-2xl font-bold">${item.price.toFixed(item.symbol.includes("ADA") ? 3 : 2)}</p>
                <p className="text-sm text-gray-500">Volume: ${(item.volume / 1000000).toFixed(1)}M</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
