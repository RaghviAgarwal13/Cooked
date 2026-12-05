import useVerdict from '../hooks/useVerdict'
import { SUGGESTED_PANIC } from '../utils/cooked'

const FACES = ['😌', '😊', '🙂', '😐', '😬', '😰', '😨', '😱', '🤯', '💀']

const MESSAGES = [
  'Totally fine. Sip some chai.',
  'Calm and cozy. Keep going.',
  'A little nervous? That is normal.',
  'Tense, but manageable.',
  'Focus on one chapter at a time.',
  'Take a deep breath. You have done harder things.',
  'Drink some water, then pick one topic.',
  'Okay, panic is loud. Do 5 minutes of the easiest topic.',
  'Stand up, stretch, then come back.',
  'Maximum panic. Breathe in, breathe out, then one small step.',
]

export default function PanicMeter({ panic, setPanic, exam, chapters, hoursPerChapter }) {
  const v = useVerdict({ exam, chapters, hoursPerChapter, panic })

  const hasNumbers = v.status === 'ok' || v.status === 'ready'
  const suggested = hasNumbers ? SUGGESTED_PANIC[v.baseLevel] : null
  const gap = hasNumbers ? panic - suggested : 0

  let checkMsg = ''
  if (gap >= 3) checkMsg = 'You are panicking more than the numbers justify. You are doing better than you think.'
  else if (gap <= -3) checkMsg = 'The numbers say it is tighter than you feel. A good moment to start now.'
  else checkMsg = 'Your feeling and your numbers roughly agree.'

  return (
    <div>
      <h2 className="text-2xl font-bold">Panic meter</h2>

      <div className="mt-4 rounded-2xl border border-line bg-card p-6">
        <div className="flex items-center justify-between">
          <span className="text-5xl">{FACES[panic - 1]}</span>
          <span className="text-4xl font-bold text-accent">{panic}/10</span>
        </div>

        <input
          type="range"
          min="1"
          max="10"
          value={panic}
          onChange={(e) => setPanic(Number(e.target.value))}
          className="mt-5 w-full accent-accent"
        />

        <p className="mt-4 text-lg">{MESSAGES[panic - 1]}</p>

        {hasNumbers && (
          <div className="mt-5 rounded-xl border border-line p-4">
            <p className="text-sm font-bold uppercase tracking-wide text-accent">Reality check</p>
            <p className="mt-1">
              Your checklist and time left point to about <span className="font-bold">{suggested}/10</span>.
            </p>
            <p className="mt-1">{checkMsg}</p>
            {gap !== 0 && (
              <button
                onClick={() => setPanic(suggested)}
                className="mt-2 text-sm underline hover:text-accent"
              >
                Match the numbers
              </button>
            )}
          </div>
        )}

        {!hasNumbers && (
          <p className="mt-5 text-sm opacity-70">
            Set an exam date and add chapters to get a reality check.
          </p>
        )}
      </div>
    </div>
  )
}