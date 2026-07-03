import React, { useState } from 'react'
import Home from './components/Home.jsx'
import TheoryLibrary from './components/TheoryLibrary.jsx'
import Practice from './components/Practice.jsx'
import Exam from './components/Exam.jsx'

const TABS = [
  { id: 'home', label: 'בית' },
  { id: 'theory', label: 'תאוריה' },
  { id: 'practice', label: 'תרגול' },
  { id: 'exam', label: 'מבחן' },
]

export default function App() {
  const [view, setView] = useState('home')

  function go(v) { setView(v); window.scrollTo({ top: 0 }) }

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand" onClick={() => go('home')} style={{ cursor: 'pointer' }}>
          <div className="brand-mark">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 20 C 9 20, 13 15, 15 10 S 19 3, 20 3" />
              <circle cx="20" cy="3.5" r="1.8" fill="currentColor" stroke="none" />
            </svg>
          </div>
          <div>
            <div className="brand-title">חדשנות טכנולוגית</div>
            <div className="brand-sub">תרגול והכנה למבחן</div>
          </div>
        </div>
        <nav className="nav">
          {TABS.map((t) => (
            <button key={t.id} className={view === t.id ? 'active' : ''} onClick={() => go(t.id)}>
              {t.label}
            </button>
          ))}
        </nav>
      </header>

      <main>
        {view === 'home' && <Home go={go} />}
        {view === 'theory' && <TheoryLibrary />}
        {view === 'practice' && <Practice />}
        {view === 'exam' && <Exam />}
      </main>
    </div>
  )
}
