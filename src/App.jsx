import { Routes,Route } from 'react-router-dom'
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import Home from './pages/Home'
import Pnf from './pages/Pnf'
import { useState } from 'react'
import Contact from './pages/Contact'
import Projects from './pages/Projects'

function App() {
 const [darkMode, setDarkMode] = useState(true);

  return (
    <div className={darkMode ? "dark-theme" : "light-theme"}>
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />
      <Routes>
        <Route path="/" element={<Home darkMode={darkMode}/>} />
        <Route path="/projects" element={<Projects darkMode={darkMode}/>} />
        <Route path="/contact" element={<Contact darkMode={darkMode}/>} />
        <Route path="*" element={<Pnf/>} />
      </Routes>
      <Footer darkMode={darkMode} />
    </div>
  )
}

export default App
