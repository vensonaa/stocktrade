from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime
from models import TradeType

class TradeBase(BaseModel):
    symbol: str
    quantity: float
    price: float
    trade_type: TradeType

class TradeCreate(TradeBase):
    pass

class TradeResponse(TradeBase):
    id: int
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True

class AIRecommendation(BaseModel):
    symbol: str
    action: str  # buy, sell, hold
    confidence: int  # 0-100
    reasoning: str
    price_target: Optional[float] = None

class ChatRequest(BaseModel):
    message: str

class ChatResponse(BaseModel):
    response: str
