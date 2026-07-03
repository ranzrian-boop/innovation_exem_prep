import React from 'react'

// ממיר **טקסט** ל-<strong> ומחזיר מערך צמתים לתצוגה בטוחה (ללא dangerouslySetInnerHTML)
export function fmt(text) {
  if (text == null) return null
  const parts = String(text).split(/(\*\*[^*]+\*\*)/g)
  return parts.map((p, i) => {
    if (p.startsWith('**') && p.endsWith('**')) {
      return <strong key={i}>{p.slice(2, -2)}</strong>
    }
    return <React.Fragment key={i}>{p}</React.Fragment>
  })
}

// ערבוב Fisher–Yates (מחזיר עותק חדש)
export function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export const OPTION_LETTERS = ['א', 'ב', 'ג', 'ד', 'ה', 'ו']

// PRNG דטרמיניסטי (mulberry32) לפי hash של מזהה השאלה
function hashStr(s) {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) }
  return h >>> 0
}
function mulberry32(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// מסדר מחדש את מסיחי השאלה בסדר קבוע-לפי-מזהה, כדי לפזר את מיקום התשובה הנכונה.
// מחזיר { o: מסיחים מסודרים, a: אינדקס התשובה הנכונה החדש }
export function arrangeOptions(q) {
  const rnd = mulberry32(hashStr(q.id))
  const order = q.o.map((_, i) => i)
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1))
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  return { o: order.map((i) => q.o[i]), a: order.indexOf(q.a) }
}
