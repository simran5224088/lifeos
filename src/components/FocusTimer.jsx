import { useState, useEffect } from 'react'

const quotes = [
  "Focus on the step in front of you, not the whole staircase. 🌿",
  "You are capable of amazing things. 💜",
  "Small steps every day. 🔥",
  "Believe in yourself and keep going. ✨",
  "Progress, not perfection. 🌸",
  "You got this. Stay strong. 💪",
  "One task at a time. Breathe. 🍃",
  "Your future self will thank you. 🌙",
]

const balloonEmojis = ['🎈', '✨', '💜', '🌸', '🍃', '⭐', '🌙', '💫']

function Balloon({ id }) {
  const emoji = balloonEmojis[id % balloonEmojis.length]
  const left = `${10 + (id * 13) % 80}%`
  const duration = `${6 + (id % 4)}s`
  const delay = `${(id * 0.7) % 3}s`
  return (
    <div style={{
      position: 'absolute', left, bottom: '-50px',
      fontSize: '24px',
      animation: `floatUp ${duration} ${delay} infinite ease-in`,
      opacity: 0.7,
    }}>
      {emoji}
    </div>
  )
}

function FocusTimer({ setActivePage, isDark }) {
  const [inputMin, setInputMin] = useState(25)
  const [minutes, setMinutes] = useState(0)
  const [seconds, setSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [hasStarted, setHasStarted] = useState(false)
  const [quote, setQuote] = useState(quotes[0])
  const [balloons, setBalloons] = useState([])

  const totalSeconds = inputMin * 60
  const currentSeconds = minutes * 60 + seconds
  const progress = hasStarted ? ((totalSeconds - currentSeconds) / totalSeconds) * 100 : 0
  const circumference = 2 * Math.PI * 120
  const strokeDashoffset = circumference - (progress / 100) * circumference

  // theme colors
  const bg = isDark ? '#0f0f0f' : '#F0EDE8'
  const text = isDark ? '#e8e8e8' : '#1a1a1a'
  const subtext = isDark ? '#888' : '#7a7470'
  const btnBg = isDark ? '#1c1c1c' : '#E8E4DE'
  const circleBg = isDark ? '#1e293b' : '#DDD8D0'

  useEffect(() => {
    let interval
    if (isRunning) {
      interval = setInterval(() => {
        setSeconds(prev => {
          if (prev === 0) {
            setMinutes(m => {
              if (m === 0) { setIsRunning(false); return 0 }
              return m - 1
            })
            return 59
          }
          return prev - 1
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isRunning])

  useEffect(() => {
    if (isRunning) {
      setQuote(quotes[Math.floor(Math.random() * quotes.length)])
      setBalloons(Array.from({ length: 8 }, (_, i) => i))
    } else {
      setBalloons([])
    }
  }, [isRunning])

  function handleStart() {
    if (!hasStarted) {
      setMinutes(inputMin)
      setSeconds(0)
      setHasStarted(true)
    }
    setIsRunning(!isRunning)
  }

  function handleReset() {
    setIsRunning(false)
    setHasStarted(false)
    setMinutes(0)
    setSeconds(0)
    setBalloons([])
  }

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: bg }}>

      {/* Back button */}
      <button
        onClick={() => setActivePage('dashboard')}
        className="absolute top-6 left-6 w-10 h-10 rounded-full transition-all flex items-center justify-center text-xl"
        style={{ background: btnBg, color: subtext }}
      >
        ←
      </button>

      {/* Quote */}
      <p className="text-sm mb-12 italic text-center px-8 max-w-md"
        style={{ color: subtext }}>
        "{quote}"
      </p>

      {/* Circular timer */}
      <div className="relative flex items-center justify-center mb-12">
        <svg width="280" height="280">
          <circle cx="140" cy="140" r="120" fill="none" stroke={circleBg} strokeWidth="12" />
          <circle
            cx="140" cy="140" r="120"
            fill="none" stroke="#7C3AED" strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            transform="rotate(-90 140 140)"
            style={{ transition: 'stroke-dashoffset 1s linear' }}
          />
        </svg>
        <div className="absolute flex flex-col items-center">
          <span className="text-6xl font-bold tracking-widest" style={{ color: text }}>
            {hasStarted
              ? `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
              : '00:00'}
          </span>
          <span className="text-sm mt-2" style={{ color: subtext }}>
            {isRunning ? 'Focus karo 🔥' : hasStarted ? 'Paused ⏸' : 'Just keep doing ✨'}
          </span>
        </div>
      </div>

      {/* Minute setter */}
      {!isRunning && (
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => { setInputMin(m => Math.max(1, m - 5)); setHasStarted(false); setMinutes(0); setSeconds(0) }}
            className="w-10 h-10 rounded-full text-xl transition-all"
            style={{ background: btnBg, color: text }}
          >−</button>
          <span className="text-lg w-24 text-center" style={{ color: text }}>
            {inputMin} minutes
          </span>
          <button
            onClick={() => { setInputMin(m => Math.min(120, m + 5)); setHasStarted(false); setMinutes(0); setSeconds(0) }}
            className="w-10 h-10 rounded-full text-xl transition-all"
            style={{ background: btnBg, color: text }}
          >+</button>
        </div>
      )}

      {/* Buttons */}
      <div className="flex gap-4">
        <button onClick={handleStart}
          className="px-10 py-3 rounded-full text-lg font-semibold transition-all shadow-lg"
          style={{ background: '#7C3AED', color: 'white' }}>
          {isRunning ? '⏸ Pause' : '▶ Start'}
        </button>
        <button onClick={handleReset}
          className="px-6 py-3 rounded-full text-lg transition-all"
          style={{ background: btnBg, color: text }}>
          ↺ Reset
        </button>
      </div>

      {balloons.map(id => <Balloon key={id} id={id} />)}

      <style>{`
        @keyframes floatUp {
          0%   { transform: translateY(0px) rotate(0deg); opacity: 0.7; }
          50%  { transform: translateY(-50vh) rotate(10deg); opacity: 0.5; }
          100% { transform: translateY(-100vh) rotate(-10deg); opacity: 0; }
        }
      `}</style>
    </div>
  )
}

export default FocusTimer