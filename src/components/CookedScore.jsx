import { useState, useEffect } from 'react'
import { getVerdict } from '../utils/cooked'
import { getHoursLeft } from '../utils/time'

export default function CookedScore({ exam, chapters, panic, hoursPerChapter, setHoursPerChapter }) {
  const [, setNow] = useState(Date.now())

  // refresh every 30 seconds so the verdict updates as time passes
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 30000)
    return () => clearInterval(id)
  }, [])

  const hoursLeft = getHoursLeft(exam.date)
  const v = getVerdict({ hoursLeft, chapters, hoursPerChapter, panic })

  return (
    <div>
      <h2 className="text-2xl font-bold">Am I cooked?</h2>

      <label className="mt-4 flex items-center gap-3">
        <span>Hours you need per chapter:</span>
        <input
          type="number"
          min="0.25"
          step="0.25"
          value={hoursPerChapter}
          onChange={(e) => setHoursPerChapter(Number(e.target.value))}
          className="w-24 rounded-xl border border-line bg-card px-3 py-1"
        />
      </label>

      <div className="mt-6 rounded-2xl border border-line bg-card p-6">
        {v.status === 'no-exam' && <p>Set your exam date first, then I can judge you.</p>}
        {v.status === 'no-chapters' && <p>Add some chapters to your checklist so I know what you are up against.</p>}
        {v.status === 'over' && <p className="text-xl font-bold text-accent">The exam time has arrived. Go!</p>}

        {(v.status === 'ok' || v.status === 'ready') && (
          <>
            <p className="text-sm uppercase tracking-wide">Verdict</p>
            <p className="mt-1 text-4xl font-bold text-accent">{v.label}</p>
            <p className="mt-3 text-lg">{v.message}</p>
          </>
        )}

        {v.status === 'ok' && (
          <div className="mt-5 grid grid-cols-3 gap-3 text-center">
            {[
              ['Hours left', v.hoursLeft.toFixed(1)],
              ['Hours needed', v.needed.toFixed(1)],
              ['Chapters left', v.left],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl border border-line py-3">
                <div className="text-2xl font-bold">{value}</div>
                <div className="text-sm">{label}</div>
              </div>
            ))}
          </div>
        )}
        <div className="mt-5 grid grid-cols-4 gap-2">
        {['Chilled', 'Fine', 'Toasted', 'Cooked'].map((name, i) => (
    <div key={name} className="text-center text-xs">
      <div className={`h-3 rounded-full transition-all duration-500 ${i <= v.level ? 'bg-accent' : 'bg-line'}`} />
      <span className={`mt-1 inline-block ${i === v.level ? 'font-bold' : 'opacity-60'}`}>{name}</span>
    </div>
          ))}
          </div>
      </div>
    </div>
  )
}