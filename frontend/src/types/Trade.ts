export interface Trade {
  id: number
  symbol: string
  quantity: number
  price: number
  trade_type: 'buy' | 'sell'
  created_at: string
  updated_at: string
}

export interface CreateTradeRequest {
  symbol: string
  quantity: number
  price: number
  trade_type: 'buy' | 'sell'
}

// Default export for compatibility
export default Trade
