import { useState } from 'react'

function MonthlyTracker({ habits, theme }) {
  const today = new Date()
  const [viewMonth, setViewMonth] = useState(today.getMonth())
  const [viewYear, setViewYear] = useState(today.getFullYear())
  const currentDay = today.getDate()
  const currentMonth = today.getMonth()
  const currentYear = today.getFullYear()

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December']

  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate()
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1)
  const isCurrentMonth = viewMonth === currentMonth && viewYear === currentYear

  const storageKey = `lifeos-monthly-${viewYear}-${viewMonth}`
  const [monthlyData, setMonthlyData] = useState(() => {
    const saved = localStorage.getItem(storageKey)
    return saved ? JSON.parse(saved) : {}
  })

  function changeMonth(dir) {
    let m = viewMonth + dir
    let y = viewYear
    if (m > 11) { m = 0; y++ }
    if (m < 0) { m = 11; y-- }
    setViewMonth(m)
    setViewYear(y)
    const key = `lifeos-monthly-${y}-${m}`
    const saved = localStorage.getItem(key)
    setMonthlyData(saved ? JSON.parse(saved) : {})
  }

  function toggleDay(habitName, day) {
    if (isCurrentMonth && day > currentDay) return
    if (!isCurrentMonth && viewYear === currentYear && viewMonth > currentMonth) return
    const key = `${habitName}-${day}`
    const updated = { ...monthlyData, [key]: !monthlyData[key] }
    setMonthlyData(updated)
    localStorage.setItem(storageKey, JSON.stringify(updated))
  }

  function getCompletion(habitName) {
    const maxDay = isCurrentMonth ? currentDay : daysInMonth
    let done = 0
    for (let d = 1; d <= maxDay; d++) {
      if (monthlyData[`${habitName}-${d}`]) done++
    }
    return Math.round((done / maxDay) * 100)
  }

  if (habits.length === 0) {
    return (
      <div className="ml-64 min-h-screen flex items-center justify-center"
        style={{ background: theme.bg }}>
        <p style={{ color: theme.subtext }}>
          Pehle Dashboard pe jaake habits add karo! 🌿
        </p>
      </div>
    )
  }

  return (
    <div className="ml-64 min-h-screen" style={{ background: theme.bg }}>
      <div className="p-8">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-semibold mb-1" style={{ color: theme.text }}>
              📅 Monthly Tracker
            </h2>
            <p style={{ color: theme.subtext }}>
              {monthNames[viewMonth]} {viewYear}
            </p>
          </div>

          {/* Month navigation */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => changeMonth(-1)}
              className="w-9 h-9 rounded-full flex items-center justify-center transition-all"
              style={{ background: theme.card, border: `1px solid ${theme.border}`, color: theme.text }}
            >←</button>
            <span className="text-sm font-medium" style={{ color: theme.text }}>
              {monthNames[viewMonth].slice(0, 3)} {viewYear}
            </span>
            <button
              onClick={() => changeMonth(1)}
              className="w-9 h-9 rounded-full flex items-center justify-center transition-all"
              style={{ background: theme.card, border: `1px solid ${theme.border}`, color: theme.text }}
            >→</button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-2xl"
          style={{ border: `1px solid ${theme.border}` }}>
          <table className="w-full border-collapse">

            <thead>
              <tr>
                <th className="text-xs px-4 py-3 text-left sticky left-0 z-10 min-w-32 font-medium"
                  style={{ background: theme.card, color: theme.subtext, borderBottom: `1px solid ${theme.border}` }}>
                  Habit
                </th>
                {days.map(day => (
                  <th key={day}
                    className="text-xs px-2 py-3 min-w-8 text-center font-medium"
                    style={{
                      background: isCurrentMonth && day === currentDay ? '#7C3AED' : theme.card,
                      color: isCurrentMonth && day === currentDay ? 'white' : theme.subtext,
                      borderBottom: `1px solid ${theme.border}`
                    }}>
                    {day}
                  </th>
                ))}
                <th className="text-xs px-4 py-3 text-center font-medium min-w-16"
                  style={{ background: theme.card, color: theme.subtext, borderBottom: `1px solid ${theme.border}` }}>
                  %
                </th>
              </tr>
            </thead>

            <tbody>
              {habits.map((habit, hIndex) => (
                <tr key={hIndex} style={{ borderTop: `1px solid ${theme.border}` }}>

                  <td className="text-sm px-4 py-3 sticky left-0 z-10 font-medium"
                    style={{ background: theme.card, color: theme.text }}>
                    {habit.name}
                  </td>

                  {days.map(day => {
                    const isDone = monthlyData[`${habit.name}-${day}`]
                    const isFuture = isCurrentMonth && day > currentDay
                    return (
                      <td key={day} className="px-1 py-3 text-center"
                        style={{ background: theme.card }}>
                        <button
                          onClick={() => toggleDay(habit.name, day)}
                          className="w-6 h-6 rounded text-xs transition-all"
                          style={{
                            background: isFuture
                              ? theme.border
                              : isDone
                                ? '#7C3AED'
                                : theme.input,
                            color: isDone ? 'white' : 'transparent',
                            opacity: isFuture ? 0.3 : 1,
                            cursor: isFuture ? 'not-allowed' : 'pointer',
                            border: `1px solid ${theme.border}`
                          }}
                        >
                          {isDone && !isFuture ? '✓' : ''}
                        </button>
                      </td>
                    )
                  })}

                  <td className="px-4 py-3 text-center"
                    style={{ background: theme.card }}>
                    <span className="text-sm font-bold"
                      style={{
                        color: getCompletion(habit.name) >= 80
                          ? '#22c55e'
                          : getCompletion(habit.name) >= 50
                            ? '#f59e0b'
                            : '#ef4444'
                      }}>
                      {getCompletion(habit.name)}%
                    </span>
                  </td>

                </tr>
              ))}
            </tbody>

          </table>
        </div>

        {/* Legend */}
        <div className="flex gap-6 mt-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded" style={{ background: '#7C3AED' }}></div>
            <span className="text-xs" style={{ color: theme.subtext }}>Completed</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded" style={{ background: theme.input, border: `1px solid ${theme.border}` }}></div>
            <span className="text-xs" style={{ color: theme.subtext }}>Pending</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded" style={{ background: theme.border, opacity: 0.3 }}></div>
            <span className="text-xs" style={{ color: theme.subtext }}>Future</span>
          </div>
        </div>

      </div>
    </div>
  )
}

export default MonthlyTracker