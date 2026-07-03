import q1 from './questions1.js'
import q2 from './questions2.js'
import q3 from './questions3.js'
import q4 from './questions4.js'

// בנק התרגול לפי נושא (מזהה הנושא => מערך שאלות בסדר קושי עולה)
export const questionsByTopic = {
  t1: q1,
  t2: q2,
  t3: q3,
  t4: q4,
}

export const practiceCounts = {
  t1: q1.length,
  t2: q2.length,
  t3: q3.length,
  t4: q4.length,
}
