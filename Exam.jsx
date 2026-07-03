import React from 'react'
import { fmt } from './util.jsx'

// מרנדר בלוק תוכן בודד מספריית התאוריה
export default function Block({ block }) {
  switch (block.t) {
    case 'p':
      return <p>{fmt(block.text)}</p>
    case 'h4':
      return <h4>{fmt(block.text)}</h4>
    case 'ul':
      return (
        <ul>
          {block.items.map((it, i) => (
            <li key={i}>{fmt(it)}</li>
          ))}
        </ul>
      )
    case 'formula':
      return <div className="formula">{block.text}</div>
    case 'note':
      return (
        <div className="note">
          <span className="note-tag">הרחבה ·</span>
          {fmt(block.text)}
        </div>
      )
    case 'table':
      return (
        <table className="tbl">
          <thead>
            <tr>
              {block.head.map((h, i) => (
                <th key={i}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row, ri) => (
              <tr key={ri}>
                {row.map((cell, ci) => (
                  <td key={ci}>{fmt(cell)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )
    default:
      return null
  }
}
