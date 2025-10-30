import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Pricing from './pages/Pricing'
import Testimonials from './pages/Testimonials'
import WaitingList from './pages/WaitingList'

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Routes>
        <Route path="/" element={<Pricing />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/waiting-list" element={<WaitingList />} />
      </Routes>
    </div>
  )
}

export default App
