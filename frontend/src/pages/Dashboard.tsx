import { useState, useEffect } from 'react'
import type { Trade } from '../types/Trade'

const Dashboard = () => {
  const [trades, setTrades] = useState<Trade[]>([])
  const [loading, setLoading] = useState(true)
  const [newTrade, setNewTrade] = useState({
    symbol: '',
    quantity: '',
    price: '',
    trade_type: 'buy' as 'buy' | 'sell',
  })

  useEffect(() => {
    fetchTrades()
  }, [])

  const fetchTrades = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/trades')
      if (response.ok) {
        const data = await response.json()
        setTrades(data)
      }
    } catch (error) {
      console.error('Error fetching trades:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const response = await fetch('http://localhost:8000/api/trades', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...newTrade,
          quantity: parseFloat(newTrade.quantity),
          price: parseFloat(newTrade.price),
        }),
      })
      
      if (response.ok) {
        setNewTrade({ symbol: '', quantity: '', price: '', trade_type: 'buy' })
        fetchTrades()
      }
    } catch (error) {
      console.error('Error creating trade:', error)
    }
  }

  const totalValue = trades.reduce((sum, trade) => {
    return sum + (trade.quantity * trade.price)
  }, 0)

  const profitLoss = trades.reduce((sum, trade) => {
    const currentValue = trade.quantity * trade.price
    const originalValue = trade.quantity * trade.price // Simplified for demo
    return sum + (trade.trade_type === 'sell' ? currentValue - originalValue : 0)
  }, 0)

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Trading Dashboard
        </h1>
        <p className="text-lg text-gray-600">
          Manage your stock trades with AI-powered insights
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Trades</p>
              <p className="text-3xl font-bold text-blue-600">{trades.length}</p>
            </div>
            <div className="text-4xl">📊</div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Portfolio Value</p>
              <p className="text-3xl font-bold text-green-600">${totalValue.toFixed(2)}</p>
            </div>
            <div className="text-4xl">💰</div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">P&L</p>
              <p className={`text-3xl font-bold ${profitLoss >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                ${profitLoss.toFixed(2)}
              </p>
            </div>
            <div className="text-4xl">{profitLoss >= 0 ? '📈' : '📉'}</div>
          </div>
        </div>
      </div>

      {/* Add Trade Form */}
      <div className="card">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Add New Trade</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Symbol
            </label>
            <input
              type="text"
              value={newTrade.symbol}
              onChange={(e) => setNewTrade({ ...newTrade, symbol: e.target.value.toUpperCase() })}
              className="input-field"
              placeholder="e.g., AAPL"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Quantity
            </label>
            <input
              type="number"
              value={newTrade.quantity}
              onChange={(e) => setNewTrade({ ...newTrade, quantity: e.target.value })}
              className="input-field"
              placeholder="100"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Price
            </label>
            <input
              type="number"
              step="0.01"
              value={newTrade.price}
              onChange={(e) => setNewTrade({ ...newTrade, price: e.target.value })}
              className="input-field"
              placeholder="150.00"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Type
            </label>
            <select
              value={newTrade.trade_type}
              onChange={(e) => setNewTrade({ ...newTrade, trade_type: e.target.value as 'buy' | 'sell' })}
              className="input-field"
            >
              <option value="buy">Buy</option>
              <option value="sell">Sell</option>
            </select>
          </div>
          
          <div className="md:col-span-2 lg:col-span-4">
            <button type="submit" className="btn-primary">
              Add Trade
            </button>
          </div>
        </form>
      </div>

      {/* Trades Table */}
      <div className="card">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Trades</h2>
        {trades.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-6xl mb-4">📝</div>
            <p className="text-gray-500">No trades yet. Add your first trade above!</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Symbol
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Quantity
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Price
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {trades.map((trade) => (
                  <tr key={trade.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {trade.symbol}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        trade.trade_type === 'buy' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {trade.trade_type.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {trade.quantity}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      ${trade.price.toFixed(2)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      ${(trade.quantity * trade.price).toFixed(2)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(trade.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard
