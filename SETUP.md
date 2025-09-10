# Quick Setup Guide

## 🚀 Fast Setup (Both Servers Running)

### Backend (FastAPI + Groq)
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
echo "GROQ_API_KEY=your_groq_api_key_here" > .env
echo "DATABASE_URL=sqlite:///./stocktrade.db" >> .env
python main.py
```
✅ Backend running at: http://localhost:8000

### Frontend (React + Vite)
```bash
cd frontend
npm install
npm run dev
```
✅ Frontend running at: http://localhost:5173

## 🔑 Getting Your Groq API Key

1. Visit [Groq Console](https://console.groq.com/)
2. Sign up/Login
3. Go to API Keys section
4. Create a new API key
5. Copy the key and replace `your_groq_api_key_here` in `.env`

## 🎯 What You Can Do

1. **Add Trades**: Go to Dashboard → Add new trades (symbol, quantity, price, buy/sell)
2. **View Portfolio**: See your total trades, portfolio value, and P&L
3. **AI Recommendations**: Visit AI Advisor → Get personalized trading suggestions
4. **Chat with AI**: Ask questions about market trends, stocks, or strategies

## 🛠️ Troubleshooting

### Groq API Issues
- Make sure your API key is valid and has credits
- The system will show fallback recommendations if Groq is unavailable

### Database Issues
- The SQLite database is created automatically
- If you need to reset: delete `stocktrade.db` and restart the backend

### CORS Issues
- Backend is configured to allow frontend at localhost:5173
- If using different ports, update CORS settings in `main.py`

## 📱 Features Working

✅ Trading Dashboard with vibrant UI  
✅ AI-powered recommendations  
✅ Interactive AI chat  
✅ Portfolio analytics  
✅ Responsive design  
✅ Real-time data updates  

Enjoy your AI-powered trading system! 🎉
