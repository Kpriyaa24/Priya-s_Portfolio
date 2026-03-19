import { useState } from 'react'
import './App.css'
import Nav from './components/Nav/Nav'
import Home from './components/Home/Home'
import About from './components/About/About'
import Projects from './components/Projects/Projects'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import Skills from './components/Skills/Skills'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    {/* ya render karwate h..app.jsx me */}
    <Nav/>
    <Home/>
    <About/>
    
    <Skills/>
    <Projects/>
    <Contact/>
    <Footer/>

    </>
  )
}

export default App
