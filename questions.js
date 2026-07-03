import t1 from './theory1.js'
import t2 from './theory2.js'
import t3 from './theory3.js'
import t4 from './theory4.js'

export const theory = [t1, t2, t3, t4]

export const topicMeta = theory.map((t) => ({
  id: t.id,
  title: t.title,
  subtitle: t.subtitle,
  sectionCount: t.sections.length,
}))
