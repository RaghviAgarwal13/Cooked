import { useState, useEffect } from 'react'

const pad = (n) => String(n).padStart(2, '0')

function splitTime(ms) {
  const total = Math.floor(ms / 1000)
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  }
}

export default function Countdown({ exam, setExam }) {
  const [, setNow] = useState(Date.now())

  // re-render every second so the numbers tick
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])

  const ms = exam.date ? new Date(exam.date) - Date.now() : null
  const t = ms !== null && ms > 0 ? splitTime(ms) : null

  return (
    <div>
      <h2 className="text-2xl font-bold">Exam countdown</h2>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <input
          type="text"
          placeholder="Exam name (e.g. Digital Systems)"
          value={exam.name}
          onChange={(e) => setExam({ ...exam, name: e.target.value })}
          className="rounded-xl border border-line bg-card px-4 py-2"
        />
        <input
          type="datetime-local"
          value={exam.date}
          onChange={(e) => setExam({ ...exam, date: e.target.value })}
          className="rounded-xl border border-line bg-card px-4 py-2"
        />
      </div>

      <div className="mt-6 rounded-2xl border border-line bg-card p-6">
        {ms === null && <p>Set your exam date above to start the countdown.</p>}

        {ms !== null && ms <= 0 && (
          <p className="text-xl font-bold text-accent">Exam time. You've got this.</p>
        )}

        {t && (
          <>
            <p className="mb-4">
              Time left for <span className="font-bold">{exam.name || 'your exam'}</span>
            </p>
            <div className="grid grid-cols-4 gap-3 text-center">
              {[['Days', t.days], ['Hours', t.hours], ['Min', t.minutes], ['Sec', t.seconds]].map(
                ([label, value]) => (
                  <div key={label} className="rounded-xl border border-line py-3">
                    <div className="text-3xl font-bold text-accent">{pad(value)}</div>
                    <div className="text-sm">{label}</div>
                  </div>
                )
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}