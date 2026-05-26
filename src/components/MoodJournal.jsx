import { useState } from 'react'

const moods = [
  { emoji: '😄', label: 'Great', color: '#A8EFC4', border: '#4CAF80' },
  { emoji: '🙂', label: 'Good', color: '#E8F0FF', border: '#A8C4FF' },
  { emoji: '😐', label: 'Okay', color: '#FFF8E8', border: '#FFD980' },
  { emoji: '😔', label: 'Low', color: '#FFE8EE', border: '#FFB3C6' },
  { emoji: '😩', label: 'Bad', color: '#F0E8FF', border: '#C4A8FF' },
]

const activities = [
  '🎨 Painting', '🚶 Walking', '💬 Talk to yourself', '🎵 Music',
  '📖 Reading', '🌿 Nature walk', '🧘 Meditation', '✍️ Journaling',
  '🎯 Set a small goal', '☕ Make tea & relax'
]

function MoodJournal({ theme }) {
  const todayKey = new Date().toDateString()
  const [selectedMood, setSelectedMood] = useState(() => {
    const saved = localStorage.getItem(`lifeos-mood-${todayKey}`)
    return saved ? JSON.parse(saved).mood : null
  })
  const [note, setNote] = useState(() => {
    const saved = localStorage.getItem(`lifeos-mood-${todayKey}`)
    return saved ? JSON.parse(saved).note : ''
  })
  const [saved, setSaved] = useState(false)
  const [selectedCard, setSelectedCard] = useState(null)
  const [activityDone, setActivityDone] = useState(null)
  const [afterMood, setAfterMood] = useState(null)

  // Poori history load karo
  const [allHistory] = useState(() => {
    const keys = Object.keys(localStorage)
      .filter(k => k.startsWith('lifeos-mood-'))
      .sort((a, b) => new Date(b.replace('lifeos-mood-', '')) - new Date(a.replace('lifeos-mood-', '')))

    return keys.map(key => {
      const date = key.replace('lifeos-mood-', '')
      const data = JSON.parse(localStorage.getItem(key))
      return { date, ...data }
    })
  })

  // Last 7 days analytics
  const last7 = allHistory.slice(0, 7)
  const sadCount = last7.filter(d => d.mood === 'Low' || d.mood === 'Bad').length
  const happyCount = last7.filter(d => d.mood === 'Great' || d.mood === 'Good').length
  const needsSupport = sadCount >= 3

  function saveMood() {
    if (!selectedMood) return
    const data = { mood: selectedMood, note, timestamp: new Date().toISOString() }
    localStorage.setItem(`lifeos-mood-${todayKey}`, JSON.stringify(data))
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  function saveActivity() {
    if (!activityDone || !afterMood) return
    const key = `lifeos-mood-${todayKey}`
    const existing = localStorage.getItem(key)
    const data = existing ? JSON.parse(existing) : {}
    data.activity = activityDone
    data.afterMood = afterMood
    localStorage.setItem(key, JSON.stringify(data))
    alert('Activity saved! 🎉')
  }

  return (
    <div className="ml-64 min-h-screen p-8" style={{ background: theme.bg }}>

      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-semibold mb-1" style={{ color: theme.text }}>
          😊 Mood Journal
        </h2>
        <p className="text-sm" style={{ color: theme.subtext }}>
          Aaj kaisa feel kar rahe ho?
        </p>
      </div>

      <div className="grid grid-cols-2 gap-6 mb-6">

        {/* Left — Today's mood */}
        <div className="rounded-2xl p-6" style={{ background: theme.card, border: `1px solid ${theme.border}` }}>
          <p className="text-sm font-medium mb-4" style={{ color: theme.text }}>
            Aaj ka mood
          </p>

          <div className="flex gap-2 mb-4">
            {moods.map(mood => (
              <button
                key={mood.label}
                onClick={() => setSelectedMood(mood.label)}
                className="flex-1 flex flex-col items-center gap-1 py-3 rounded-xl transition-all"
                style={{
                  background: selectedMood === mood.label ? mood.color : theme.input,
                  border: `2px solid ${selectedMood === mood.label ? mood.border : theme.border}`,
                  transform: selectedMood === mood.label ? 'scale(1.05)' : 'scale(1)'
                }}
              >
                <span className="text-2xl">{mood.emoji}</span>
                <span className="text-xs" style={{ color: theme.text }}>{mood.label}</span>
              </button>
            ))}
          </div>

          <textarea
            placeholder="Kuch likhna chahte ho? (optional)"
            value={note}
            onChange={e => setNote(e.target.value)}
            rows={3}
            className="w-full text-sm px-3 py-2 rounded-xl outline-none resize-none mb-3"
            style={{ background: theme.input, border: `1px solid ${theme.border}`, color: theme.text }}
          />

          <button onClick={saveMood}
            className="px-5 py-2 rounded-xl text-sm font-medium transition-all"
            style={{ background: '#7C3AED', color: 'white' }}>
            {saved ? '✓ Saved!' : 'Save Mood'}
          </button>
        </div>

        {/* Right — Analytics */}
        <div className="rounded-2xl p-6" style={{ background: theme.card, border: `1px solid ${theme.border}` }}>
          <p className="text-sm font-medium mb-4" style={{ color: theme.text }}>
            📊 Last 7 Days
          </p>

          <div className="flex gap-2 mb-4">
            <div className="flex-1 rounded-xl p-3 text-center" style={{ background: '#A8EFC4', border: '1px solid #4CAF80' }}>
              <p className="text-2xl font-bold" style={{ color: '#1a6b3a' }}>{happyCount}</p>
              <p className="text-xs" style={{ color: '#1a6b3a' }}>Happy days</p>
            </div>
            <div className="flex-1 rounded-xl p-3 text-center" style={{ background: '#FFE8EE', border: '1px solid #FFB3C6' }}>
              <p className="text-2xl font-bold" style={{ color: '#b03060' }}>{sadCount}</p>
              <p className="text-xs" style={{ color: '#b03060' }}>Low days</p>
            </div>
            <div className="flex-1 rounded-xl p-3 text-center" style={{ background: theme.input, border: `1px solid ${theme.border}` }}>
              <p className="text-2xl font-bold" style={{ color: theme.text }}>{last7.length}</p>
              <p className="text-xs" style={{ color: theme.subtext }}>Logged</p>
            </div>
          </div>

          {/* Activity suggestion */}
          {needsSupport && (
            <div className="rounded-xl p-4 mb-4" style={{ background: '#F0E8FF', border: '1px solid #C4A8FF' }}>
              <p className="text-sm font-medium mb-2" style={{ color: '#5b21b6' }}>
                💜 Thoda support chahiye lagta hai
              </p>
              <p className="text-xs mb-3" style={{ color: '#7c3aed' }}>
                Ye activities try karo — feel better hoga!
              </p>
              <div className="flex flex-wrap gap-2">
                {activities.slice(0, 4).map(a => (
                  <button key={a}
                    onClick={() => setActivityDone(a)}
                    className="text-xs px-3 py-1.5 rounded-full transition-all"
                    style={{
                      background: activityDone === a ? '#7C3AED' : 'white',
                      color: activityDone === a ? 'white' : '#7C3AED',
                      border: '1px solid #C4A8FF'
                    }}>
                    {a}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* After activity mood */}
          {activityDone && (
            <div>
              <p className="text-xs mb-2" style={{ color: theme.subtext }}>
                {activityDone} ke baad kaisa feel hua?
              </p>
              <div className="flex gap-2 mb-3">
                {moods.map(m => (
                  <button key={m.label}
                    onClick={() => setAfterMood(m.label)}
                    className="flex-1 py-2 rounded-lg text-center transition-all"
                    style={{
                      background: afterMood === m.label ? m.color : theme.input,
                      border: `1px solid ${afterMood === m.label ? m.border : theme.border}`
                    }}>
                    <span className="text-lg">{m.emoji}</span>
                  </button>
                ))}
              </div>
              <button onClick={saveActivity}
                className="text-xs px-4 py-2 rounded-lg font-medium"
                style={{ background: '#7C3AED', color: 'white' }}>
                Save Activity
              </button>
            </div>
          )}
        </div>

      </div>

      {/* Lifetime history */}
      <div className="rounded-2xl p-6" style={{ background: theme.card, border: `1px solid ${theme.border}` }}>
        <p className="text-sm font-medium mb-4" style={{ color: theme.text }}>
          📅 Poori History
        </p>

        {allHistory.length === 0 ? (
          <p className="text-xs text-center py-4" style={{ color: theme.subtext }}>
            Abhi koi mood logged nahi — aaj se shuru karo!
          </p>
        ) : (
          <div className="flex flex-col gap-2 max-h-80 overflow-y-auto">
            {allHistory.map((entry, i) => {
              const moodData = moods.find(m => m.label === entry.mood)
              return (
                <div key={i}
                  className="flex items-start gap-4 px-4 py-3 rounded-xl cursor-pointer transition-all"
                  style={{
                    background: selectedCard === i ? moodData?.color || theme.input : theme.input,
                    border: `1px solid ${selectedCard === i ? moodData?.border || theme.border : theme.border}`
                  }}
                  onClick={() => setSelectedCard(selectedCard === i ? null : i)}
                >
                  <span className="text-2xl">{moodData?.emoji || '😐'}</span>
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-medium" style={{ color: theme.text }}>
                        {entry.mood}
                      </span>
                      <span className="text-xs" style={{ color: theme.subtext }}>
                        {new Date(entry.date).toLocaleDateString('en-US', {
                          weekday: 'short', day: 'numeric', month: 'short', year: 'numeric'
                        })}
                      </span>
                    </div>

                    {/* Note — click karne pe dikhe */}
                    {selectedCard === i && entry.note && (
                      <p className="text-xs mt-1 italic" style={{ color: theme.subtext }}>
                        "{entry.note}"
                      </p>
                    )}
                    {selectedCard === i && entry.activity && (
                      <p className="text-xs mt-1" style={{ color: '#7C3AED' }}>
                        Activity: {entry.activity} → {entry.afterMood}
                      </p>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

    </div>
  )
}

export default MoodJournal