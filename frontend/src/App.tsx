import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import AIAdvisor from './pages/AIAdvisor'
import Layout from './components/Layout'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/ai-advisor" element={<AIAdvisor />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App
