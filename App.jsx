import React, { useState, useMemo } from 'react'
import { topicMeta } from '../data/theory.js'
import { questionsByTopic } from '../data/questions.js'
import { fmt, OPTION_LETTERS, arrangeOptions } from './util.jsx'

const DIFF_LABEL = { 1: 'קל', 2: 'בינוני', 3: 'מאתגר' }

function TopicPicker({ pick }) {
  return (
    <div>
      <span className="eyebrow">תרגול</span>
      <h2 style={{ marginTop: 4 }}>בחרו נושא לתרגול</h2>
      <p className="section-lead">כל נושא בנוי בקושי עולה — מזיהוי מושגים ועד תרחישים ושאלות משולבות. אחרי כל תשובה נפתח הסבר.</p>
      <div className="topic-grid">
        {topicMeta.map((t, i) => (
          <button className="topic-card" key={t.id} onClick={() => pick(t.id)}>
            <span className="topic-num">נושא {i + 1}</span>
            <h3>{t.title}</h3>
            <span className="topic-desc">{t.subtitle}</span>
            <div className="topic-foot">
              <span>{questionsByTopic[t.id].length} שאלות</span>
              <span>התחלה ←</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

function PracticeRun({ topicId, back }) {
  const questions = questionsByTopic[topicId]
  const [idx, setIdx] = useState(0)
  const [chosen, setChosen] = useState(null)
  const [correctCount, setCorrect] = useState(0)

  const q = questions[idx]
  const view = useMemo(() => arrangeOptions(q), [q.id])
  const answered = chosen !== null
  const isLast = idx === questions.length - 1
  const meta = topicMeta.find((t) => t.id === topicId)

  function choose(i) {
    if (answered) return
    setChosen(i)
    if (i === view.a) setCorrect((c) => c + 1)
  }
  function next() {
    if (isLast) return
    setIdx((n) => n + 1)
    setChosen(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const pct = Math.round(((idx + (answered ? 1 : 0)) / questions.length) * 100)

  return (
    <div>
      <div className="q-head">
        <button className="btn ghost" onClick={back}>→ נושאים</button>
        <span className={`diff d${q.d}`}>{DIFF_LABEL[q.d]}</span>
        <div className="q-progress-wrap">
          <div className="q-progress"><span style={{ width: `${pct}%` }} /></div>
        </div>
        <span className="q-counter">{idx + 1} / {questions.length}</span>
      </div>

      <div className="card q-card">
        <div className="q-topic-label">{meta.title}</div>
        <div className="q-stem">{fmt(q.q)}</div>

        <div className="opts">
          {view.o.map((opt, i) => {
            let cls = 'opt'
            if (answered && i === view.a) cls += ' correct'
            else if (answered && i === chosen) cls += ' wrong'
            else if (chosen === i) cls += ' chosen'
            return (
              <button className={cls} key={i} onClick={() => choose(i)} disabled={answered}>
                <span className="mark">{OPTION_LETTERS[i]}</span>
                <span>{fmt(opt)}</span>
              </button>
            )
          })}
        </div>

        {answered && (
          <div className={`explain ${chosen === view.a ? 'good' : 'bad'}`}>
            <div className="ex-title">{chosen === view.a ? '✓ נכון' : '✗ לא נכון'} — התשובה: {OPTION_LETTERS[view.a]}</div>
            {fmt(q.e)}
          </div>
        )}

        <div className="q-actions">
          <span className="q-counter" style={{ alignSelf: 'center' }}>נכונות עד כה: {correctCount}/{idx + (answered ? 1 : 0)}</span>
          {answered && !isLast && <button className="btn primary" onClick={next}>לשאלה הבאה ←</button>}
          {answered && isLast && <button className="btn amber" onClick={back}>סיום · חזרה לנושאים</button>}
        </div>
      </div>
    </div>
  )
}

export default function Practice() {
  const [topicId, setTopicId] = useState(null)
  if (!topicId) return <TopicPicker pick={setTopicId} />
  return <PracticeRun topicId={topicId} back={() => setTopicId(null)} />
}
