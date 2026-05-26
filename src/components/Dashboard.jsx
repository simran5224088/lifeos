import { useState } from 'react'
import HabitTracker from './HabitTracker'

function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good Morning! 🌿'
  if (hour < 18) return 'Good Afternoon! ☀️'
  return 'Good Evening! 🌙'
}

function getDate() {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  })
}

function Dashboard({ habits, setHabits, toggleHabitWithMonthly, theme }) {
  const total = habits.length
  const completed = habits.filter(h => h.done).length
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('lifeos-todos')
    return saved ? JSON.parse(saved) : []
  })
  const [todoInput, setTodoInput] = useState('')

  function addTodo() {
    if (todoInput.trim() === '') return
    const updated = [...todos, { text: todoInput, done: false }]
    setTodos(updated)
    localStorage.setItem('lifeos-todos', JSON.stringify(updated))
    setTodoInput('')
  }

  function toggleTodo(index) {
    const updated = [...todos]
    updated[index].done = !updated[index].done
    setTodos(updated)
    localStorage.setItem('lifeos-todos', JSON.stringify(updated))
  }

  function deleteTodo(index) {
    const updated = todos.filter((_, i) => i !== index)
    setTodos(updated)
    localStorage.setItem('lifeos-todos', JSON.stringify(updated))
  }

  return (
    <div className="ml-64 min-h-screen p-8" style={{ background: theme.bg }}>

      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-semibold mb-1" style={{ color: theme.text }}>
          {getGreeting()}
        </h2>
        <p className="text-sm" style={{ color: theme.subtext }}>
          {getDate()}
        </p>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-3 gap-4 mb-8">

        <div className="rounded-2xl p-5" style={{ background: theme.card1, border: `1px solid ${theme.border1}` }}>
          <p className="text-xs font-medium mb-3" style={{ color: theme.subtext }}>HABITS TODAY</p>
          <p className="text-4xl font-semibold mb-3" style={{ color: theme.text }}>
            {completed}/{total}
          </p>
          <div className="rounded-full h-1.5" style={{ background: theme.border }}>
            <div
              className="h-1.5 rounded-full transition-all duration-500"
              style={{
                width: total === 0 ? '0%' : `${(completed / total) * 100}%`,
                background: 'linear-gradient(90deg, #7C3AED, #a78bfa)'
              }}
            />
          </div>
        </div>

        <div className="rounded-2xl p-5" style={{ background: theme.card2, border: `1px solid ${theme.border2}` }}>
          <p className="text-xs font-medium mb-3" style={{ color: theme.subtext }}>REMAINING</p>
          <p className="text-4xl font-semibold mb-3" style={{ color: theme.text }}>
            {total - completed}
          </p>
          <p className="text-xs" style={{ color: theme.subtext }}>
            {total - completed === 0 && total > 0 ? '🎉 All done!' : 'habits left'}
          </p>
        </div>

        <div className="rounded-2xl p-5" style={{ background: theme.card3, border: `1px solid ${theme.border3}` }}>
          <p className="text-xs font-medium mb-3" style={{ color: theme.subtext }}>COMPLETION</p>
          <p className="text-4xl font-semibold mb-3" style={{ color: theme.text }}>
            {total === 0 ? '0%' : `${Math.round((completed / total) * 100)}%`}
          </p>
          <p className="text-xs" style={{ color: theme.subtext }}>Keep going 💪</p>
        </div>

      </div>

      {/* Two column layout */}
      <div className="grid grid-cols-2 gap-6 mb-6">

        {/* To Do List */}
        <div className="rounded-2xl p-6" style={{ background: theme.card, border: `1px solid ${theme.border}` }}>
          <h3 className="text-sm font-semibold mb-4" style={{ color: theme.text }}>
            📋 Today's To-Do
          </h3>

          <div className="flex gap-2 mb-4">
            <input
              type="text"
              placeholder="Add a task..."
              value={todoInput}
              onChange={e => setTodoInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && addTodo()}
              className="flex-1 text-sm px-3 py-2 rounded-lg outline-none"
              style={{ background: theme.input, border: `1px solid ${theme.border}`, color: theme.text }}
            />
            <button
              onClick={addTodo}
              className="px-3 py-2 rounded-lg text-sm font-medium transition-all"
              style={{ background: '#7C3AED', color: 'white' }}
            >
              + Add
            </button>
          </div>

          <div className="flex flex-col gap-2">
            {todos.length === 0 && (
              <p className="text-xs text-center py-4" style={{ color: theme.subtext }}>
                No tasks yet — add one above!
              </p>
            )}
            {todos.map((todo, i) => (
              <div key={i} className="flex items-center gap-3 px-3 py-2.5 rounded-lg"
                style={{ background: theme.input }}>
                <input
                  type="checkbox"
                  checked={todo.done}
                  onChange={() => toggleTodo(i)}
                  className="w-4 h-4 accent-violet-600"
                />
                <span className="flex-1 text-sm"
                  style={{
                    color: todo.done ? theme.subtext : theme.text,
                    textDecoration: todo.done ? 'line-through' : 'none'
                  }}>
                  {todo.text}
                </span>
                <button onClick={() => deleteTodo(i)}
                  className="text-xs transition-all"
                  style={{ color: theme.subtext }}>✕</button>
              </div>
            ))}
          </div>
        </div>

        {/* Today's Habits — ab click karne pe monthly bhi sync hoga! */}
        <div className="rounded-2xl p-6" style={{ background: theme.card, border: `1px solid ${theme.border}` }}>
          <h3 className="text-sm font-semibold mb-4" style={{ color: theme.text }}>
            🔥 Today's Habits
          </h3>

          {habits.length === 0 ? (
            <p className="text-xs text-center py-4" style={{ color: theme.subtext }}>
              No habits yet — go to Habits page!
            </p>
          ) : (
            <div className="flex flex-col gap-3">
              {habits.map((habit, i) => (
                <div key={i}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all"
                  style={{ background: theme.input }}
                  onClick={() => toggleHabitWithMonthly(i)}
                >
                  <div className="w-4 h-4 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all"
                    style={{
                      background: habit.done ? '#7C3AED' : 'transparent',
                      borderColor: habit.done ? '#7C3AED' : theme.border
                    }}>
                    {habit.done && <span className="text-white text-xs">✓</span>}
                  </div>
                  <span className="flex-1 text-sm" style={{
                    color: habit.done ? theme.subtext : theme.text,
                    textDecoration: habit.done ? 'line-through' : 'none'
                  }}>
                    {habit.name}
                  </span>
                  <span className="text-xs" style={{ color: habit.done ? '#7C3AED' : theme.subtext }}>
                    {habit.done ? '✓ Done' : 'Pending'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Habit Tracker */}
      <HabitTracker habits={habits} setHabits={setHabits} theme={theme} />

    </div>
  )
}

export default Dashboard