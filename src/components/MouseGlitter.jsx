import { useEffect, useState } from 'react'

function MouseGlitter() {
  const [sparkles, setSparkles] = useState([])

  useEffect(() => {
    function handleMouseMove(e) {
      const newSparkles = Array.from({ length: 3 }, () => ({
        id: Math.random(),
        x: e.clientX + (Math.random() - 0.5) * 20,
        y: e.clientY + (Math.random() - 0.5) * 20,
        char: ['✦', '✧', '⋆', '∗', '·', '•'][Math.floor(Math.random() * 7)],
        size: Math.random() * 10 + 6,
      }))

      setSparkles(prev => [...prev.slice(-40), ...newSparkles])

      newSparkles.forEach(s => {
        setTimeout(() => {
          setSparkles(prev => prev.filter(sp => sp.id !== s.id))
        }, 1400)
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, pointerEvents: 'none', zIndex: 9999 }}>
      {sparkles.map(s => (
        <div
          key={s.id}
          style={{
            position: 'absolute',
            left: s.x,
            top: s.y,
            fontSize: s.size,
            color: 'rgba(255,255,255,0.85)',
            textShadow: '0 0 4px rgba(255,255,255,0.6)',
            animation: 'sparkle 1.4s ease-out forwards',
            pointerEvents: 'none',
          }}
        >
          {s.char}
        </div>
      ))}
      <style>{`
        @keyframes sparkle {
          0%   { transform: translate(-50%, -50%) scale(1.1); opacity: 0.9; }
          60%  { transform: translate(-50%, -65%) scale(0.8); opacity: 0.5; }
          100% { transform: translate(-50%, -85%) scale(0.2); opacity: 0; }
        }
      `}</style>
    </div>
  )
}

export default MouseGlitter