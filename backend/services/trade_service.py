from sqlalchemy.orm import Session
from typing import List, Optional
from models import Trade
from schemas import TradeCreate, TradeResponse

class TradeService:
    def get_all_trades(self, db: Session) -> List[TradeResponse]:
        """Get all trades from database"""
        trades = db.query(Trade).order_by(Trade.created_at.desc()).all()
        return [TradeResponse.model_validate(trade) for trade in trades]

    def get_trade_by_id(self, db: Session, trade_id: int) -> Optional[TradeResponse]:
        """Get a specific trade by ID"""
        trade = db.query(Trade).filter(Trade.id == trade_id).first()
        if trade:
            return TradeResponse.model_validate(trade)
        return None

    def create_trade(self, db: Session, trade_data: TradeCreate) -> TradeResponse:
        """Create a new trade"""
        trade = Trade(**trade_data.model_dump())
        db.add(trade)
        db.commit()
        db.refresh(trade)
        return TradeResponse.model_validate(trade)

    def delete_trade(self, db: Session, trade_id: int) -> bool:
        """Delete a trade by ID"""
        trade = db.query(Trade).filter(Trade.id == trade_id).first()
        if trade:
            db.delete(trade)
            db.commit()
            return True
        return False
