import { useState } from 'react'
import LandingPage from './components/LandingPage'
import LoveLetterScene from './components/LoveLetterScene'
import './App.css'

function App() {
  const [phase, setPhase] = useState('landing') // 'landing', 'letter'
  const [showTransition, setShowTransition] = useState(false)

  const handleStart = () => {
    setShowTransition(true)
    setTimeout(() => {
      setPhase('letter')
      setShowTransition(false)
    }, 1000)
  }

  return (
    <div className="app">
      {/* Transition overlay */}
      {showTransition && <div className="transition-overlay" />}

      {/* Phases */}
      {phase === 'landing' && <LandingPage onStart={handleStart} />}
      {phase === 'letter' && <LoveLetterScene />}
    </div>
  )
}

export default App
