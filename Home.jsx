import React, { useState, useEffect, useRef, useMemo } from 'react'
import examPool from '../data/exam.js'
import { topicMeta } from '../data/theory.js'
import { fmt, shuffle, OPTION_LETTERS, arrangeOptions } from './util.jsx'

const EXAM_SIZE = 20
const EXAM_SECONDS = 60 * 60
const topicName = (id) => (topicMeta.find((t) => t.id === id)?.title ?? '')

function fmtTime(s) {
  const m = Math.floor(s / 60)
  const sec = s % 60
  return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
}

/* ---------- intro ---------- */
function Intro({ start }) {
  const [mode, setMode] = useState('end')
  return (
    <div className="card exam-intro">
      <span className="eyebrow">סימולציית מבחן</span>
      <h2>לפני שמתחילים</h2>
      <p className="section-lead">
        {EXAM_SIZE} שאלות · שעון {EXAM_SECONDS / 60} דקות · 4 מסיחים לכל שאלה, תשובה אחת נכונה — בדיוק כמו במבחן.
        השאלות מוגרלות מכל המצגות.
      </p>

      <h4 style={{ fontFamily: 'var(--serif)', marginTop: 22, marginBottom: 2 }}>מתי להציג הסברים?</h4>
      <div className="choice-row">
        <button className={`choice ${mode === 'each' ? 'sel' : ''}`} onClick={() => setMode('each')}>
          <b>אחרי כל שאלה</b>
          <span>ההסבר נפתח מיד עם הבחירה (מצב אימון). התשובה ננעלת.</span>
        </button>
        <button className={`choice ${mode === 'end' ? 'sel' : ''}`} onClick={() => setMode('end')}>
          <b>רק בסוף</b>
          <span>אפשר לדלג ולשנות תשובות עד ההגשה — כמו מבחן אמיתי.</span>
        </button>
      </div>

      <div className="q-actions" style={{ marginTop: 24 }}>
        <span className="hint">לחיצה על "התחל" מפעילה את השעון.</span>
        <button className="btn primary" onClick={() => start(mode)}>התחל מבחן ←</button>
      </div>
    </div>
  )
}

/* ---------- results ---------- */
function ScoreRing({ pct }) {
  const r = 64, c = 2 * Math.PI * r
  const color = pct >= 60 ? 'var(--ok)' : pct >= 45 ? 'var(--amber)' : 'var(--err)'
  return (
    <svg className="score-ring" viewBox="0 0 150 150">
      <circle cx="75" cy="75" r={r} fill="none" stroke="var(--line)" strokeWidth="12" />
      <circle
        cx="75" cy="75" r={r} fill="none" stroke={color} strokeWidth="12" strokeLinecap="round"
        strokeDasharray={c} strokeDashoffset={c * (1 - pct / 100)} transform="rotate(-90 75 75)"
      />
      <text x="75" y="70" textAnchor="middle" fontSize="34" fontWeight="900" fontFamily="var(--serif)" fill="var(--navy-deep)">{pct}</text>
      <text x="75" y="95" textAnchor="middle" fontSize="14" fill="var(--muted)">ציון</text>
    </svg>
  )
}

function Results({ questions, answers, retake }) {
  const views = questions.map((q) => arrangeOptions(q))
  const correct = questions.reduce((n, _q, i) => n + (answers[i] === views[i].a ? 1 : 0), 0)
  const pct = Math.round((correct / questions.length) * 100)
  return (
    <div>
      <div className="card result">
        <ScoreRing pct={pct} />
        <h2>{pct >= 60 ? 'עברת! 🎉' : 'עוד קצת תרגול'}</h2>
        <div className="score-line">{correct} תשובות נכונות מתוך {questions.length}</div>
        <div className="q-actions" style={{ justifyContent: 'center', marginTop: 22 }}>
          <button className="btn primary" onClick={retake}>מבחן חדש ←</button>
        </div>
      </div>

      <h3 style={{ fontFamily: 'var(--serif)', margin: '26px 0 12px' }}>סקירת שאלות</h3>
      <div className="review-list">
        {questions.map((q, i) => {
          const v = views[i]
          const ok = answers[i] === v.a
          return (
            <div className="review-item" key={q.id}>
              <div className="ri-head">
                <span className={`ri-badge ${ok ? 'ok' : 'no'}`}>{ok ? '✓' : '✗'}</span>
                <div>
                  <div style={{ fontWeight: 700, color: 'var(--navy-deep)' }}>{i + 1}. {fmt(q.q)}</div>
                  <div style={{ fontSize: 13.5, color: 'var(--muted)', margin: '3px 0 8px' }}>{topicName(q.topic)}</div>
                  <div style={{ fontSize: 14.5 }}>
                    <div>התשובה הנכונה: <b>{OPTION_LETTERS[v.a]}</b> — {fmt(v.o[v.a])}</div>
                    {!ok && answers[i] != null && (
                      <div style={{ color: 'var(--err)' }}>בחרת: {OPTION_LETTERS[answers[i]]} — {fmt(v.o[answers[i]])}</div>
                    )}
                    {answers[i] == null && <div style={{ color: 'var(--muted)' }}>לא נענתה</div>}
                    <div style={{ marginTop: 6, color: 'var(--ink-2)' }}>{fmt(q.e)}</div>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* ---------- running ---------- */
function Running({ questions, mode, onSubmit }) {
  const [answers, setAnswers] = useState(() => Array(questions.length).fill(null))
  const [locked, setLocked] = useState(() => Array(questions.length).fill(false))
  const [idx, setIdx] = useState(0)
  const [left, setLeft] = useState(EXAM_SECONDS)
  const submittedRef = useRef(false)

  useEffect(() => {
    const id = setInterval(() => {
      setLeft((s) => {
        if (s <= 1) { clearInterval(id); if (!submittedRef.current) { submittedRef.current = true; onSubmit(answers) } return 0 }
        return s - 1
      })
    }, 1000)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [answers])

  const q = questions[idx]
  const view = useMemo(() => arrangeOptions(q), [q.id])
  const answeredCount = answers.filter((a) => a !== null).length
  const showExplain = mode === 'each' && locked[idx]

  function choose(i) {
    if (mode === 'each' && locked[idx]) return
    setAnswers((prev) => { const n = [...prev]; n[idx] = i; return n })
    if (mode === 'each') setLocked((prev) => { const n = [...prev]; n[idx] = true; return n })
  }
  function goto(i) { setIdx(i); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  function submit() { if (!submittedRef.current) { submittedRef.current = true; onSubmit(answers) } }

  const timerCls = left <= 120 ? 'timer danger' : left <= 600 ? 'timer warn' : 'timer'

  return (
    <div>
      <div className="q-head">
        <span className="q-counter">שאלה {idx + 1} / {questions.length}</span>
        <div className="q-progress-wrap">
          <div className="q-progress"><span style={{ width: `${(answeredCount / questions.length) * 100}%` }} /></div>
        </div>
        <span className={timerCls}>{fmtTime(left)}</span>
      </div>

      <div className="exam-grid" style={{ marginBottom: 16 }}>
        {questions.map((_, i) => {
          let cls = 'exam-dot'
          if (answers[i] !== null) cls += ' done'
          if (i === idx) cls += ' current'
          return <button className={cls} key={i} onClick={() => goto(i)}>{i + 1}</button>
        })}
      </div>

      <div className="card q-card">
        <div className="q-topic-label">{topicName(q.topic)}</div>
        <div className="q-stem">{fmt(q.q)}</div>
        <div className="opts">
          {view.o.map((opt, i) => {
            let cls = 'opt'
            if (showExplain && i === view.a) cls += ' correct'
            else if (showExplain && i === answers[idx]) cls += ' wrong'
            else if (answers[idx] === i) cls += ' chosen'
            return (
              <button className={cls} key={i} onClick={() => choose(i)} disabled={showExplain}>
                <span className="mark">{OPTION_LETTERS[i]}</span>
                <span>{fmt(opt)}</span>
              </button>
            )
          })}
        </div>

        {showExplain && (
          <div className={`explain ${answers[idx] === view.a ? 'good' : 'bad'}`}>
            <div className="ex-title">{answers[idx] === view.a ? '✓ נכון' : '✗ לא נכון'} — התשובה: {OPTION_LETTERS[view.a]}</div>
            {fmt(q.e)}
          </div>
        )}

        <div className="q-actions">
          <button className="btn ghost" onClick={() => goto(Math.max(0, idx - 1))} disabled={idx === 0}>→ הקודמת</button>
          <div className="grow" />
          {idx < questions.length - 1
            ? <button className="btn" onClick={() => goto(idx + 1)}>הבאה ←</button>
            : <span className="hint" style={{ alignSelf: 'center' }}>הגעת לשאלה האחרונה</span>}
          <button className="btn amber" onClick={submit}>הגשה ({answeredCount}/{questions.length})</button>
        </div>
      </div>
    </div>
  )
}

/* ---------- container ---------- */
export default function Exam() {
  const [phase, setPhase] = useState('intro')
  const [mode, setMode] = useState('end')
  const [questions, setQuestions] = useState([])
  const [answers, setAnswers] = useState([])

  function start(chosenMode) {
    setMode(chosenMode)
    setQuestions(shuffle(examPool).slice(0, EXAM_SIZE))
    setPhase('running')
    window.scrollTo({ top: 0 })
  }
  function finish(a) { setAnswers(a); setPhase('done'); window.scrollTo({ top: 0 }) }
  function retake() { setPhase('intro'); window.scrollTo({ top: 0 }) }

  if (phase === 'intro') return <Intro start={start} />
  if (phase === 'running') return <Running questions={questions} mode={mode} onSubmit={finish} />
  return <Results questions={questions} answers={answers} retake={retake} />
}
