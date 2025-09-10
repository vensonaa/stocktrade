import os
import json
from typing import List
from schemas import TradeResponse, AIRecommendation

class GroqAIService:
    def __init__(self):
        self.api_key = os.getenv("GROQ_API_KEY")
        self.model = "llama3-8b-8192"  # Fast and efficient model
        self.client = None
        
        if self.api_key:
            try:
                from groq import Groq
                self.client = Groq(api_key=self.api_key)
            except Exception as e:
                print(f"Warning: Could not initialize Groq client: {e}")
                self.client = None

    async def get_recommendations(self, trades: List[TradeResponse]) -> List[AIRecommendation]:
        """Generate AI-powered trading recommendations based on user's trade history"""
        
        # Analyze user's trading patterns
        trade_summary = self._analyze_trades(trades)
        
        prompt = f"""
        You are an expert financial advisor. Based on the following trading history, provide 3-5 specific stock recommendations.
        
        Trading History Summary:
        {trade_summary}
        
        Please provide recommendations in the following JSON format:
        [
            {{
                "symbol": "AAPL",
                "action": "buy",
                "confidence": 85,
                "reasoning": "Strong fundamentals and positive momentum",
                "price_target": 180.00
            }}
        ]
        
        Actions should be: "buy", "sell", or "hold"
        Confidence should be 0-100
        Include price_target for buy recommendations
        Focus on diversification and risk management
        """
        
        if not self.client:
            return self._create_fallback_recommendations()
            
        try:
            response = self.client.chat.completions.create(
                messages=[{"role": "user", "content": prompt}],
                model=self.model,
                temperature=0.3,
                max_tokens=1000
            )
            
            content = response.choices[0].message.content
            
            # Try to parse JSON response
            try:
                recommendations_data = json.loads(content)
                recommendations = []
                for rec in recommendations_data:
                    recommendations.append(AIRecommendation(**rec))
                return recommendations
            except json.JSONDecodeError:
                # Fallback if JSON parsing fails
                return self._create_fallback_recommendations()
                
        except Exception as e:
            print(f"Error getting AI recommendations: {e}")
            return self._create_fallback_recommendations()

    async def chat_with_ai(self, message: str, trades: List[TradeResponse]) -> str:
        """Chat with AI advisor about trading"""
        
        trade_summary = self._analyze_trades(trades)
        
        prompt = f"""
        You are a helpful AI trading advisor. The user has the following trading history:
        
        {trade_summary}
        
        User question: {message}
        
        Please provide a helpful, informative response about trading, market analysis, or investment strategies.
        Keep your response concise but informative. If the user asks about specific stocks, provide analysis based on general market knowledge.
        """
        
        if not self.client:
            return "I apologize, but the AI service is not available. Please check your API key configuration."
            
        try:
            response = self.client.chat.completions.create(
                messages=[{"role": "user", "content": prompt}],
                model=self.model,
                temperature=0.7,
                max_tokens=500
            )
            
            return response.choices[0].message.content
            
        except Exception as e:
            print(f"Error in AI chat: {e}")
            return "I apologize, but I'm experiencing technical difficulties. Please try again later."

    def _analyze_trades(self, trades: List[TradeResponse]) -> str:
        """Analyze trading history and create a summary"""
        if not trades:
            return "No trading history available."
        
        total_trades = len(trades)
        buy_trades = len([t for t in trades if t.trade_type == "buy"])
        sell_trades = len([t for t in trades if t.trade_type == "sell"])
        
        symbols = list(set([t.symbol for t in trades]))
        total_value = sum([t.quantity * t.price for t in trades])
        
        return f"""
        Total Trades: {total_trades}
        Buy Orders: {buy_trades}
        Sell Orders: {sell_trades}
        Symbols Traded: {', '.join(symbols)}
        Total Portfolio Value: ${total_value:.2f}
        """

    def _create_fallback_recommendations(self) -> List[AIRecommendation]:
        """Create fallback recommendations when AI fails"""
        return [
            AIRecommendation(
                symbol="AAPL",
                action="buy",
                confidence=75,
                reasoning="Apple continues to show strong fundamentals with consistent revenue growth and innovation in services.",
                price_target=180.00
            ),
            AIRecommendation(
                symbol="MSFT",
                action="buy",
                confidence=80,
                reasoning="Microsoft's cloud business and AI integration provide strong growth potential.",
                price_target=400.00
            ),
            AIRecommendation(
                symbol="GOOGL",
                action="hold",
                confidence=65,
                reasoning="Google faces regulatory challenges but maintains strong search dominance and AI capabilities.",
                price_target=None
            )
        ]
