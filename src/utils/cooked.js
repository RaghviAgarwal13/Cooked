const LEVELS = [
  { label: 'Chilled', message: 'Plenty of time. Keep a steady pace.' },
  { label: 'Fine, stay focused', message: 'Doable, as long as you do not wander off.' },
  { label: 'Slightly toasted', message: 'Tight. Go for the high-weightage topics first.' },
  { label: 'Cooked', message: 'Pick the topics worth the most marks and start right now.' },
]
export const SUGGESTED_PANIC = [2, 4, 7, 9]

export function getVerdict({ hoursLeft, chapters, hoursPerChapter, panic }) {
  if (hoursLeft === null) return { status: 'no-exam' }
  if (chapters.length === 0) return { status: 'no-chapters' }
  if (hoursLeft <= 0) return { status: 'over' }

  const left = chapters.filter((c) => !c.done).length
  if (left === 0) {
    return { status: 'ready', level: 0, baseLevel: 0, label: 'Chilled', message: 'Everything is revised. Rest and sleep.' }
  }
  

  const hpc = hoursPerChapter > 0 ? hoursPerChapter : 1.5 // guard against empty or 0
  const needed = left * hpc
  const ratio = hoursLeft / needed // above 1 means you have more time than you need

 const baseLevel = ratio >= 1.5 ? 0 : ratio >= 1 ? 1 : ratio >= 0.6 ? 2 : 3
let level = baseLevel
if (panic >= 8 && level < 3) level++ // high panic nudges the verdict one step worse

return { status: 'ok', level, baseLevel, ...LEVELS[level], left, needed, hoursLeft }
}