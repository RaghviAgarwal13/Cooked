import { useState } from 'react'
import { getHoursLeft } from '../utils/time'
import { getVerdict } from '../utils/cooked'

const SLEEP_HOURS = 6
const MORNING_BUFFER = 1.5 // time to wake up, eat, and travel

const COACH = [
  [
    'You are ahead of schedule. Keep this pace and do not start a new topic out of anxiety.',
    'Plenty of time means you can revise properly, not just skim.',
    'Use the extra time for one practice paper.',
  ],
  [
    'Doable. The only real enemy is your phone.',
    'Stay on one chapter at a time and it adds up.',
    'Revise, then close the book and see what stuck.',
  ],
  [
    'Time is tight, so cover the most important topics first.',
    'Skim the easy chapters and spend real effort on the heavy ones.',
    'You do not need perfect, you need enough.',
  ],
  [
    'Triage mode. Start with the topics most likely to be asked.',
    'Cover the basics of every chapter before going deep into any.',
    'A little of everything beats a lot of one thing.',
  ],
]

function snackFor(panic, hour) {
  if (panic >= 8)
    return {
      reason: `Panic is ${panic}/10, so something warm and comforting.`,
      items: ['Hot chai', 'Dark chocolate', 'Warm milk with a biscuit'],
    }
  if (hour >= 22 || hour < 5)
    return {
      reason: 'It is late, so something light that keeps you awake.',
      items: ['Coffee', 'Peanut chikki', 'Maggi', 'Chips'],
    }
  return {
    reason: 'Steady energy without the sugar crash.',
    items: ['A banana', 'Almonds and raisins', 'Fruit and curd', 'A sandwich'],
  }
}

const MESSAGES = {
  'no-exam': 'Set your exam date to get a plan.',
  'no-chapters': 'Add some chapters to your checklist to get a plan.',
  over: 'The exam has started. Good luck!',
  ready: 'Everything is revised. Eat something and get some sleep.',
}

export default function GamePlan({ exam, chapters, panic, hoursPerChapter }) {
  const [coachN, setCoachN] = useState(0)
  const [snackN, setSnackN] = useState(0)

  const hoursLeft = getHoursLeft(exam.date)
  const v = getVerdict({ hoursLeft, chapters, hoursPerChapter, panic })

  if (v.status !== 'ok') {
    return (
      <div>
        <h2 className="text-2xl font-bold">Game plan</h2>
        <div className="mt-4 rounded-2xl border border-line bg-card p-6">{MESSAGES[v.status]}</div>
      </div>
    )
  }

  // next move
  const next = chapters.find((c) => !c.done)
  const blockMin = panic >= 8 ? 15 : 25

  // coach line
  const lines = COACH[v.level]
  const coach = lines[coachN % lines.length]

  // snack
  const snack = snackFor(panic, new Date().getHours())
  const snackName = snack.items[snackN % snack.items.length]

  // sleep check
  const stopAt = new Date(new Date(exam.date).getTime() - (SLEEP_HOURS + MORNING_BUFFER) * 36e5)
  const studyHoursBeforeBed = (stopAt - Date.now()) / 36e5
  const stopLabel = stopAt.toLocaleString([], { weekday: 'short', hour: '2-digit', minute: '2-digit' })

  let sleepMsg
  if (studyHoursBeforeBed <= 0) sleepMsg = 'There is no room for a full night. Prioritise, and rest when you can.'
  else if (studyHoursBeforeBed < v.needed) sleepMsg = 'You will not fit every chapter before bed, so cover the most important ones first.'
  else sleepMsg = 'You can finish all your chapters and still sleep.'

  return (
    <div>
      <h2 className="text-2xl font-bold">Game plan</h2>

      <div className="mt-4 rounded-2xl border border-line bg-card p-6">
        <p className="text-sm font-bold uppercase tracking-wide text-accent">Next move</p>
        <p className="mt-2 text-2xl font-bold">{next.title}</p>
        <p className="mt-1">
          One {blockMin}-minute block, then a 5-minute break.
          {panic >= 8 && ' Take two minutes of slow breathing and some water first.'}
        </p>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-line bg-card p-6">
          <p className="text-sm font-bold uppercase tracking-wide text-accent">Coach</p>
          <p key={coachN} className="pop mt-2 min-h-20 text-lg">{coach}</p>
          <button onClick={() => setCoachN(coachN + 1)} className="mt-3 text-sm underline hover:text-accent">
            Another one
          </button>
        </div>

        <div className="rounded-2xl border border-line bg-card p-6">
          <p className="text-sm font-bold uppercase tracking-wide text-accent">Snack</p>
          <div key={snackN} className="pop mt-2 min-h-20">
            <p className="text-2xl font-bold">{snackName}</p>
            <p className="mt-1 text-sm">{snack.reason}</p>
          </div>
          <button onClick={() => setSnackN(snackN + 1)} className="mt-3 text-sm underline hover:text-accent">
            Something else
          </button>
        </div>
      </div>

      <div className="mt-4 rounded-2xl border border-line bg-card p-6">
        <p className="text-sm font-bold uppercase tracking-wide text-accent">Sleep check</p>
        {studyHoursBeforeBed > 0 && (
          <p className="mt-2 text-lg">
            Stop studying by <span className="font-bold">{stopLabel}</span> to get {SLEEP_HOURS} hours of sleep.
          </p>
        )}
        <p className="mt-1">{sleepMsg}</p>
      </div>
    </div>
  )
}