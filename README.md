# StockTrade AI - GenAI Stock Trading System

A modern, AI-powered stock trading system built with React, FastAPI, and Groq LLM integration.

## Features

- 📊 **Trading Dashboard**: Manage your stock trades with a beautiful, responsive interface
- 🤖 **AI Advisor**: Get intelligent trading recommendations powered by Groq LLM
- 💬 **AI Chat**: Interactive chat with AI for market analysis and trading advice
- 📈 **Real-time Analytics**: Track portfolio performance and P&L
- 🎨 **Vibrant UI**: Modern design with TailwindCSS and gradient themes

## Tech Stack

### Frontend
- React 18 with TypeScript
- Vite for fast development
- TailwindCSS for styling
- React Router for navigation

### Backend
- FastAPI with Python
- SQLAlchemy with SQLite
- Groq LLM integration
- CORS enabled for frontend communication

## Setup Instructions

### Prerequisites
- Node.js 18+ and npm
- Python 3.8+
- Groq API key (get from [Groq Console](https://console.groq.com/))

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\\Scripts\\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Set up environment variables:
```bash
cp env_example.txt .env
# Edit .env and add your Groq API key
# Or create .env manually with:
# GROQ_API_KEY=your_groq_api_key_here
# DATABASE_URL=sqlite:///./stocktrade.db
```

5. Run the backend server:
```bash
python main.py
```

The API will be available at `http://localhost:8000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

## API Endpoints

### Trades
- `GET /api/trades` - Get all trades
- `POST /api/trades` - Create a new trade
- `GET /api/trades/{id}` - Get a specific trade
- `DELETE /api/trades/{id}` - Delete a trade

### AI Features
- `GET /api/ai/recommendations` - Get AI trading recommendations
- `POST /api/ai/chat` - Chat with AI advisor

## Usage

1. **Add Trades**: Use the dashboard to add buy/sell trades for different stocks
2. **Get AI Recommendations**: Visit the AI Advisor page to see personalized recommendations
3. **Chat with AI**: Ask questions about market trends, specific stocks, or trading strategies
4. **Track Performance**: Monitor your portfolio value and P&L on the dashboard

## Environment Variables

Create a `.env` file in the backend directory:

```
GROQ_API_KEY=your_groq_api_key_here
DATABASE_URL=sqlite:///./stocktrade.db
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License
