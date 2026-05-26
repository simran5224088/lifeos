import { useState } from 'react'

function HabitTracker({ habits, setHabits, theme }) {
  const [input, setInput] = useState('')

  function addHabit() {
    if (input.trim() === '') return
    setHabits([...habits, { name: input, done: false }])
    setInput('')
  }

  function toggleHabit(index) {
    const updated = [...habits]
    updated[index].done = !updated[index].done
    setHabits(updated)
  }

  function deleteHabit(index) {
    const updated = habits.filter((_, i) => i !== index)
    setHabits(updated)
  }

  return (
    <div className="rounded-2xl p-6 mb-6"
      style={{ background: theme.card, border: `1px solid ${theme.border}` }}>

      <h2 className="text-sm font-semibold mb-4" style={{ color: theme.text }}>
        🔥 Habit Tracker
      </h2>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Add New Habit"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addHabit()}
          className="flex-1 text-sm px-3 py-2 rounded-lg outline-none"
          style={{ background: theme.input, border: `1px solid ${theme.border}`, color: theme.text }}
        />
        <button
          onClick={addHabit}
          className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
          style={{ background: '#7C3AED', color: 'white' }}
        >
          + Add
        </button>
      </div>

      {habits.length === 0 && (
        <p className="text-xs text-center py-4" style={{ color: theme.subtext }}>
          No habits yet — add one above!
        </p>
      )}

      <div className="flex flex-col gap-2">
        {habits.map((habit, index) => (
          <div
            key={index}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg"
            style={{ background: theme.input }}
          >
            <input
              type="checkbox"
              checked={habit.done}
              onChange={() => toggleHabit(index)}
              className="w-4 h-4 accent-violet-600"
            />
            <span
              className="flex-1 text-sm"
              style={{
                color: habit.done ? theme.subtext : theme.text,
                textDecoration: habit.done ? 'line-through' : 'none'
              }}
            >
              {habit.name}
            </span>
            <button
              onClick={() => deleteHabit(index)}
              className="text-xs transition-all"
              style={{ color: theme.subtext }}
            >
              ✕
            </button>
          </div>
        ))}
      </div>

    </div>
  )
}

export default HabitTracker