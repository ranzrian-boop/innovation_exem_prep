import React, { useState } from 'react'
import { theory } from '../data/theory.js'
import Block from './BlockRenderer.jsx'

export default function TheoryLibrary() {
  const [topicIdx, setTopicIdx] = useState(0)
  const topic = theory[topicIdx]

  function jumpTo(sectionId) {
    const el = document.getElementById(sectionId)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="lib">
      <aside className="lib-side">
        <div className="card">
          <div className="grp-title">נושאים</div>
          {theory.map((t, i) => (
            <button
              key={t.id}
              className={i === topicIdx ? 'active' : ''}
              onClick={() => { setTopicIdx(i); window.scrollTo({ top: 0 }) }}
            >
              {t.title}
            </button>
          ))}
          <div className="grp-title" style={{ marginTop: 8 }}>בתוך הנושא</div>
          {topic.sections.map((s) => (
            <button key={s.id} onClick={() => jumpTo(s.id)}>
              {s.title}
            </button>
          ))}
        </div>
      </aside>

      <div className="doc">
        <span className="eyebrow">{topic.subtitle}</span>
        <h2 style={{ marginTop: 4, marginBottom: 18 }}>{topic.title}</h2>
        {topic.sections.map((s) => (
          <section className="sec" id={s.id} key={s.id}>
            <h3>{s.title}</h3>
            {s.blocks.map((b, i) => (
              <Block block={b} key={i} />
            ))}
          </section>
        ))}
      </div>
    </div>
  )
}
