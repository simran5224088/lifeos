import { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import FocusTimer from './components/FocusTimer'
import MonthlyTracker from './components/MonthlyTracker'
import MouseGlitter from './components/MouseGlitter'
import MoodJournal from './components/MoodJournal'
import Progress from './components/Progress'
import Auth from './components/Auth'

import { auth, db } from './firebase'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { doc, setDoc, getDoc } from 'firebase/firestore'

function App() {
  const [user, setUser] = useState(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [activePage, setActivePage] = useState('dashboard')
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('lifeos-theme') === 'dark'
  })
  const [habits, setHabits] = useState([])
  const [habitsLoaded, setHabitsLoaded] = useState(false)

  // Auth listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async currentUser => {
      setUser(currentUser)

      if (currentUser) {
        // User ka data Firebase se load karo
        const docRef = doc(db, 'users', currentUser.uid)
        const docSnap = await getDoc(docRef)

        if (docSnap.exists()) {
          const data = docSnap.data()
          let loadedHabits = data.habits || []

          // Daily reset — user specific
          const resetKey = `lifeos-reset-${currentUser.uid}`
          const today = new Date().toDateString()
          const lastReset = localStorage.getItem(resetKey)

          if (lastReset !== today) {
            loadedHabits = loadedHabits.map(h => ({ ...h, done: false }))
            localStorage.setItem(resetKey, today)
          }

          setHabits(loadedHabits)
        } else {
          setHabits([])
        }
      } else {
        setHabits([])
      }

      setHabitsLoaded(true)
      setAuthLoading(false)
    })

    return () => unsubscribe()
  }, [])

  // Habits save to Firebase — user specific
  useEffect(() => {
    if (!habitsLoaded) return
    if (!user) return
    if (habits.length === 0 && !habitsLoaded) return

    const timer = setTimeout(async () => {
      try {
        await setDoc(doc(db, 'users', user.uid), { habits }, { merge: true })
      } catch (err) {
        console.log('Save error:', err)
      }
    }, 500)

    return () => clearTimeout(timer)
  }, [habits, user, habitsLoaded])

  // Theme save
  useEffect(() => {
    localStorage.setItem('lifeos-theme', isDark ? 'dark' : 'light')
  }, [isDark])

  // Habit toggle + monthly sync
  function toggleHabitWithMonthly(index) {
    const today = new Date()
    const day = today.getDate()
    const month = today.getMonth()
    const year = today.getFullYear()
    const storageKey = `lifeos-monthly-${user?.uid}-${year}-${month}`

    const updatedHabits = [...habits]
    updatedHabits[index].done = !updatedHabits[index].done
    setHabits(updatedHabits)

    const monthlyRaw = localStorage.getItem(storageKey)
    const monthlyData = monthlyRaw ? JSON.parse(monthlyRaw) : {}
    monthlyData[`${updatedHabits[index].name}-${day}`] = updatedHabits[index].done
    localStorage.setItem(storageKey, JSON.stringify(monthlyData))
  }

  const theme = {
    bg: isDark ? '#0f0f0f' : '#EDE8E1',
    sidebar: isDark ? '#161616' : '#F5F0EA',
    card: isDark ? '#1c1c1c' : '#FFFFFF',
    border: isDark ? '#2a2a2a' : '#DDD6CC',
    text: isDark ? '#e8e8e8' : '#2D2A27',
    subtext: isDark ? '#888' : '#9B9590',
    input: isDark ? '#242424' : '#EDE8E1',
    accent: '#7C3AED',
    card1: isDark ? '#1c1c1c' : '#FFE8EE',
    card2: isDark ? '#1c1c1c' : '#E8F0FF',
    card3: isDark ? '#1c1c1c' : '#E8FFF2',
    border1: isDark ? '#2a2a2a' : '#FFB3C6',
    border2: isDark ? '#2a2a2a' : '#A8C4FF',
    border3: isDark ? '#2a2a2a' : '#A8EFC4',
  }

  // Loading screen
  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center"
        style={{ background: theme.bg }}>
        <p style={{ color: theme.subtext }}>Loading... 🌿</p>
      </div>
    )
  }

  // Login screen
  if (!user) {
    return <Auth theme={theme} />
  }

  // Main app
  return (
    <div className="flex min-h-screen" style={{ background: theme.bg }}>
      <MouseGlitter />

      {activePage !== 'timer' && (
        <Sidebar
          activePage={activePage}
          setActivePage={setActivePage}
          isDark={isDark}
          setIsDark={setIsDark}
          theme={theme}
          user={user}
          onLogout={() => signOut(auth)}
        />
      )}

      <div className="flex-1">
        {activePage === 'dashboard' && (
          <Dashboard
            habits={habits}
            setHabits={setHabits}
            toggleHabitWithMonthly={toggleHabitWithMonthly}
            theme={theme}
          />
        )}
        {activePage === 'timer' && (
          <FocusTimer setActivePage={setActivePage} isDark={isDark} />
        )}
        {activePage === 'habits' && (
          <MonthlyTracker
            habits={habits}
            theme={theme}
            userId={user?.uid}
          />
        )}
        {activePage === 'mood' && (
          <MoodJournal theme={theme} userId={user?.uid} />
        )}
        {activePage === 'progress' && (
          <Progress habits={habits} theme={theme} userId={user?.uid} />
        )}
      </div>
    </div>
  )
}

export default App