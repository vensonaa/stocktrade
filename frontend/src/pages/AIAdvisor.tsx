import { useState, useEffect } from 'react'

interface AIRecommendation {
  symbol: string
  action: 'buy' | 'sell' | 'hold'
  confidence: number
  reasoning: string
  price_target?: number
}

const AIAdvisor = () => {
  const [recommendations, setRecommendations] = useState<AIRecommendation[]>([])
  const [loading, setLoading] = useState(false)
  const [query, setQuery] = useState('')
  const [chatHistory, setChatHistory] = useState<Array<{ role: 'user' | 'assistant', content: string }>>([])

  const getRecommendations = async () => {
    setLoading(true)
    try {
      const response = await fetch('http://localhost:8000/api/ai/recommendations')
      if (response.ok) {
        const data = await response.json()
        setRecommendations(data)
      }
    } catch (error) {
      console.error('Error fetching recommendations:', error)
    } finally {
      setLoading(false)
    }
  }

  const askAI = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim()) return

    const userMessage = { role: 'user' as const, content: query }
    setChatHistory(prev => [...prev, userMessage])
    setLoading(true)

    try {
      const response = await fetch('http://localhost:8000/api/ai/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: query }),
      })
      
      if (response.ok) {
        const data = await response.json()
        const aiMessage = { role: 'assistant' as const, content: data.response }
        setChatHistory(prev => [...prev, aiMessage])
      }
    } catch (error) {
      console.error('Error asking AI:', error)
      const errorMessage = { role: 'assistant' as const, content: 'Sorry, I encountered an error. Please try again.' }
      setChatHistory(prev => [...prev, errorMessage])
    } finally {
      setLoading(false)
      setQuery('')
    }
  }

  useEffect(() => {
    getRecommendations()
  }, [])

  const getActionColor = (action: string) => {
    switch (action) {
      case 'buy': return 'text-green-600 bg-green-100'
      case 'sell': return 'text-red-600 bg-red-100'
      case 'hold': return 'text-yellow-600 bg-yellow-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'buy': return '📈'
      case 'sell': return '📉'
      case 'hold': return '⏸️'
      default: return '❓'
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          AI Trading Advisor
        </h1>
        <p className="text-lg text-gray-600">
          Get intelligent insights and recommendations for your trading decisions
        </p>
      </div>

      {/* AI Recommendations */}
      <div className="card">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">AI Recommendations</h2>
          <button 
            onClick={getRecommendations}
            disabled={loading}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Loading...' : 'Refresh Recommendations'}
          </button>
        </div>

        {loading && recommendations.length === 0 ? (
          <div className="flex justify-center items-center h-32">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recommendations.map((rec, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-md border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-900">{rec.symbol}</h3>
                  <div className="text-2xl">{getActionIcon(rec.action)}</div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-600">Action:</span>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getActionColor(rec.action)}`}>
                      {rec.action.toUpperCase()}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-600">Confidence:</span>
                    <span className="text-sm font-semibold text-gray-900">{rec.confidence}%</span>
                  </div>
                  
                  {rec.price_target && (
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-600">Target Price:</span>
                      <span className="text-sm font-semibold text-gray-900">${rec.price_target}</span>
                    </div>
                  )}
                  
                  <div className="pt-3 border-t border-gray-200">
                    <p className="text-sm text-gray-600">{rec.reasoning}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* AI Chat */}
      <div className="card">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Ask AI Advisor</h2>
        
        {/* Chat History */}
        <div className="bg-gray-50 rounded-lg p-4 h-96 overflow-y-auto mb-4">
          {chatHistory.length === 0 ? (
            <div className="flex items-center justify-center h-full text-gray-500">
              <div className="text-center">
                <div className="text-4xl mb-2">🤖</div>
                <p>Ask me anything about trading, market analysis, or investment strategies!</p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {chatHistory.map((message, index) => (
                <div key={index} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                    message.role === 'user' 
                      ? 'bg-primary-500 text-white' 
                      : 'bg-white text-gray-900 border border-gray-200'
                  }`}>
                    <p className="text-sm">{message.content}</p>
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-white text-gray-900 border border-gray-200 px-4 py-2 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-600"></div>
                      <span className="text-sm">AI is thinking...</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Chat Input */}
        <form onSubmit={askAI} className="flex space-x-4">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="input-field flex-1"
            placeholder="Ask about market trends, specific stocks, or trading strategies..."
            disabled={loading}
          />
          <button 
            type="submit" 
            disabled={loading || !query.trim()}
            className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  )
}

export default AIAdvisor
