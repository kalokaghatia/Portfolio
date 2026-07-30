import { Routes, Route, useLocation } from 'react-router-dom'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Home from './pages/Home'
import Progetti from './pages/Progetti'
import Contatti from './pages/Contatti'
import './App.css'

function App() {
  const { pathname } = useLocation()

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/progetti" element={<Progetti />} />
        <Route path="/contatti" element={<Contatti />} />
      </Routes>
      {pathname !== '/progetti' && <Footer />}
    </div>
  )
}

export default App
