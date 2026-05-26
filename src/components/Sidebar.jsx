function Sidebar({ activePage, setActivePage, isDark, setIsDark, theme, user, onLogout }) {
  const navItems = [
    { id: 'dashboard', icon: '🏠', label: 'Dashboard' },
    { id: 'habits', icon: '✅', label: 'Habits' },
    { id: 'timer', icon: '⏱️', label: 'Focus Timer' },
    { id: 'mood', icon: '😊', label: 'Mood' },
    { id: 'progress', icon: '📈', label: 'Progress' },
  ]

  return (
    <div className="h-screen w-64 fixed flex flex-col"
      style={{ background: theme.sidebar, borderRight: `1px solid ${theme.border}` }}>

      {/* Logo */}
      <div className="px-6 py-6 border-b" style={{ borderColor: theme.border }}>
        <h1 className="text-xl font-semibold" style={{ color: theme.text }}>
          LifeOS 🩷
        </h1>
        <p className="text-xs mt-1" style={{ color: theme.subtext }}>
          Your personal planner
        </p>
      </div>

      {/* Nav */}
      <nav className="flex flex-col gap-1 px-3 py-4 flex-1">
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => setActivePage(item.id)}
            className="text-left px-4 py-2.5 rounded-lg transition-all flex items-center gap-3 text-sm"
            style={{
              background: activePage === item.id
                ? isDark ? '#2d1f4e' : '#F5F0FF'
                : 'transparent',
              color: activePage === item.id ? '#7C3AED' : theme.subtext,
              fontWeight: activePage === item.id ? '500' : '400',
            }}
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Bottom section — flex column */}
      <div className="border-t flex flex-col"
        style={{ borderColor: theme.border }}>

        {/* User info */}
        {user && (
          <div className="px-4 py-3 border-b" style={{ borderColor: theme.border }}>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                style={{ background: '#7C3AED' }}>
                {user.email ? user.email[0].toUpperCase() : '?'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium truncate" style={{ color: theme.text }}>
                  {user.displayName || user.email}
                </p>
                {user.displayName && (
                  <p className="text-xs truncate" style={{ color: theme.subtext }}>
                    {user.email}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Logout + toggle */}
        <div className="px-4 py-3 flex items-center justify-between">
          <button
            onClick={onLogout}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all"
            style={{
              background: isDark ? '#2a2a2a' : '#FFF0F0',
              color: '#ef4444',
              border: '1px solid #ffcdd2'
            }}
          >
            🚪 Logout
          </button>

          <button
            onClick={() => setIsDark(!isDark)}
            className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium transition-all"
            style={{
              background: isDark ? '#2a2a2a' : '#F5F0FF',
              color: isDark ? '#e8e8e8' : '#7C3AED',
              border: `1px solid ${theme.border}`
            }}
          >
            {isDark ? '☀️' : '🌙'}
          </button>
        </div>

      </div>

    </div>
  )
}

export default Sidebar