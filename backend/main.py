from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List
import os
from dotenv import load_dotenv

from database import get_db, engine
from models import Trade, Base
from schemas import TradeCreate, TradeResponse, AIRecommendation, ChatRequest, ChatResponse
from services.trade_service import TradeService
from services.groq_ai_service import GroqAIService

# Load environment variables
load_dotenv()

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="StockTrade AI API",
    description="AI-powered stock trading system with Groq LLM integration",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5174", "http://localhost:3000"],  # Frontend URLs
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize services
trade_service = TradeService()
groq_service = GroqAIService()

@app.get("/")
async def root():
    return {"message": "StockTrade AI API is running!"}

@app.get("/api/trades", response_model=List[TradeResponse])
async def get_trades(db: Session = Depends(get_db)):
    """Get all trades"""
    return trade_service.get_all_trades(db)

@app.post("/api/trades", response_model=TradeResponse)
async def create_trade(trade: TradeCreate, db: Session = Depends(get_db)):
    """Create a new trade"""
    return trade_service.create_trade(db, trade)

@app.get("/api/trades/{trade_id}", response_model=TradeResponse)
async def get_trade(trade_id: int, db: Session = Depends(get_db)):
    """Get a specific trade by ID"""
    trade = trade_service.get_trade_by_id(db, trade_id)
    if not trade:
        raise HTTPException(status_code=404, detail="Trade not found")
    return trade

@app.delete("/api/trades/{trade_id}")
async def delete_trade(trade_id: int, db: Session = Depends(get_db)):
    """Delete a trade"""
    success = trade_service.delete_trade(db, trade_id)
    if not success:
        raise HTTPException(status_code=404, detail="Trade not found")
    return {"message": "Trade deleted successfully"}

@app.get("/api/ai/recommendations", response_model=List[AIRecommendation])
async def get_ai_recommendations(db: Session = Depends(get_db)):
    """Get AI-powered trading recommendations"""
    trades = trade_service.get_all_trades(db)
    return await groq_service.get_recommendations(trades)

@app.post("/api/ai/chat", response_model=ChatResponse)
async def chat_with_ai(request: ChatRequest, db: Session = Depends(get_db)):
    """Chat with AI advisor"""
    trades = trade_service.get_all_trades(db)
    response = await groq_service.chat_with_ai(request.message, trades)
    return ChatResponse(response=response)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
