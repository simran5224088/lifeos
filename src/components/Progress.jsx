const moods = ['Great', 'Good', 'Okay', 'Low', 'Bad']
const moodEmoji = { Great: '😄', Good: '🙂', Okay: '😐', Low: '😔', Bad: '😩' }
const moodScore = { Great: 5, Good: 4, Okay: 3, Low: 2, Bad: 1 }
const moodColors = { Great: '#4CAF80', Good: '#A8C4FF', Okay: '#FFD980', Low: '#FFB3C6', Bad: '#C4A8FF' }

function Progress({ habits, theme }) {
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (6 - i))
    return d
  })

  const moodData = last7Days.map(d => {
    const key = `lifeos-mood-${d.toDateString()}`
    const saved = localStorage.getItem(key)
    return {
      date: d.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric' }),
      mood: saved ? JSON.parse(saved).mood : null,
      score: saved ? moodScore[JSON.parse(saved).mood] : 0
    }
  })

  const today = new Date()
  const month = today.getMonth()
  const year = today.getFullYear()
  const monthlyData = JSON.parse(localStorage.getItem(`lifeos-monthly-${year}-${month}`) || '{}')
  const daysInMonth = today.getDate()

  const habitStats = habits.map(habit => {
    let done = 0
    for (let d = 1; d <= daysInMonth; d++) {
      if (monthlyData[`${habit.name}-${d}`]) done++
    }
    return {
      name: habit.name,
      done,
      total: daysInMonth,
      percent: Math.round((done / daysInMonth) * 100)
    }
  })

  const maxBarHeight = 140

  return (
    <div className="ml-64 min-h-screen p-8" style={{ background: theme.bg }}>

      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-semibold mb-1" style={{ color: theme.text }}>
          📈 Progress
        </h2>
        <p className="text-sm" style={{ color: theme.subtext }}>
          Your weekly overview
        </p>
      </div>

      {/* Top 2 cards */}
      <div className="grid grid-cols-2 gap-6 mb-6">

        {/* LEFT — Habit bar graph */}
        <div className="rounded-2xl p-6" style={{ background: theme.card, border: `1px solid ${theme.border}` }}>
          <h3 className="text-sm font-semibold mb-6" style={{ color: theme.text }}>
            🔥 Habit Completion — This Month
          </h3>

          {habits.length === 0 ? (
            <p className="text-xs text-center py-8" style={{ color: theme.subtext }}>
              No habits yet — add some first!
            </p>
          ) : (
            <div className="flex items-end justify-around gap-3" style={{ height: maxBarHeight + 60 }}>
              {habitStats.map((stat, i) => {
                const barHeight = Math.max((stat.percent / 100) * maxBarHeight, 6)
                const barColor = stat.percent >= 80
                  ? 'linear-gradient(180deg, #4CAF80, #a8efbc)'
                  : stat.percent >= 50
                    ? 'linear-gradient(180deg, #FFD980, #ffe9a8)'
                    : 'linear-gradient(180deg, #7C3AED, #a78bfa)'
                return (
                  <div key={i} className="flex flex-col items-center gap-2 flex-1">
                    <span className="text-xs font-medium" style={{
                      color: stat.percent >= 80 ? '#4CAF80' : stat.percent >= 50 ? '#c8a000' : '#7C3AED'
                    }}>
                      {stat.percent}%
                    </span>
                    <div className="w-full rounded-t-xl transition-all duration-700"
                      style={{ height: barHeight, background: barColor, minHeight: 6 }} />
                    <span className="text-xs text-center" style={{ color: theme.subtext }}>
                      {stat.name.length > 8 ? stat.name.slice(0, 8) + '...' : stat.name}
                    </span>
                    <span className="text-xs" style={{ color: theme.subtext }}>
                      {stat.done}/{stat.total}
                    </span>
                  </div>
                )
              })}
            </div>
          )}

          <div className="flex gap-4 mt-4 justify-center">
            <div className="flex items-center gap-1">
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#4CAF80' }} />
              <span className="text-xs" style={{ color: theme.subtext }}>80%+ Great</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#FFD980' }} />
              <span className="text-xs" style={{ color: theme.subtext }}>50%+ Good</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#7C3AED' }} />
              <span className="text-xs" style={{ color: theme.subtext }}>Keep going</span>
            </div>
          </div>
        </div>

        {/* RIGHT — Mood % breakdown */}
        <div className="rounded-2xl p-6" style={{ background: theme.card, border: `1px solid ${theme.border}` }}>
          <h3 className="text-sm font-semibold mb-4" style={{ color: theme.text }}>
            😊 Mood — Last 7 Days Breakdown
          </h3>

          {moodData.filter(d => d.mood).length === 0 ? (
            <p className="text-xs text-center py-8" style={{ color: theme.subtext }}>
              No mood logged yet!
            </p>
          ) : (
            <div className="flex flex-col gap-4">
              {Object.entries(moodColors).map(([label, color]) => {
                const count = moodData.filter(d => d.mood === label).length
                const total = moodData.filter(d => d.mood).length
                const percent = total > 0 ? Math.round((count / total) * 100) : 0
                if (count === 0) return null
                return (
                  <div key={label}>
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{moodEmoji[label]}</span>
                        <span className="text-sm font-medium" style={{ color: theme.text }}>{label}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs" style={{ color: theme.subtext }}>
                          {count} day{count > 1 ? 's' : ''}
                        </span>
                        <span className="text-sm font-bold" style={{ color: theme.text }}>
                          {percent}%
                        </span>
                      </div>
                    </div>
                    <div className="rounded-full h-2.5" style={{ background: theme.border }}>
                      <div
                        className="h-2.5 rounded-full transition-all duration-700"
                        style={{ width: `${percent}%`, background: color }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

      </div>

      {/* Weekly summary */}
      <div className="rounded-2xl p-6" style={{ background: theme.card, border: `1px solid ${theme.border}` }}>
        <h3 className="text-sm font-semibold mb-4" style={{ color: theme.text }}>
          📋 Weekly Summary
        </h3>

        <div className="grid grid-cols-4 gap-4">
          <div className="rounded-xl p-4 text-center" style={{ background: theme.card1, border: `1px solid ${theme.border1}` }}>
            <p className="text-2xl font-bold mb-1" style={{ color: theme.text }}>
              {moodData.filter(d => d.mood).length}
            </p>
            <p className="text-xs" style={{ color: theme.subtext }}>Days logged</p>
          </div>

          <div className="rounded-xl p-4 text-center" style={{ background: theme.card2, border: `1px solid ${theme.border2}` }}>
            <p className="text-2xl font-bold mb-1" style={{ color: theme.text }}>
              {moodData.filter(d => d.mood === 'Great' || d.mood === 'Good').length}
            </p>
            <p className="text-xs" style={{ color: theme.subtext }}>Good days</p>
          </div>

          <div className="rounded-xl p-4 text-center" style={{ background: theme.card3, border: `1px solid ${theme.border3}` }}>
            <p className="text-2xl font-bold mb-1" style={{ color: theme.text }}>
              {habitStats.length > 0
                ? Math.round(habitStats.reduce((a, b) => a + b.percent, 0) / habitStats.length)
                : 0}%
            </p>
            <p className="text-xs" style={{ color: theme.subtext }}>Avg habit score</p>
          </div>

          <div className="rounded-xl p-4 text-center" style={{ background: '#F0E8FF', border: '1px solid #C4A8FF' }}>
            <p className="text-2xl font-bold mb-1" style={{ color: theme.text }}>
              {habitStats.filter(h => h.percent >= 80).length}
            </p>
            <p className="text-xs" style={{ color: theme.subtext }}>Habits on track</p>
          </div>
        </div>
      </div>

    </div>
  )
}

export default Progress