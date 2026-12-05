const PRESETS = [15, 25, 50]
const RADIUS = 90
const CIRC = 2 * Math.PI * RADIUS

export default function Pomodoro({ timer }) {
  const {
    mode, secondsLeft, running, total, focusMin, sessions,
    start, pause, reset, switchMode, changeFocus, resetSessions,
  } = timer

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0')
  const ss = String(secondsLeft % 60).padStart(2, '0')
  const offset = CIRC * (1 - secondsLeft / total) // how much of the ring is "used up"

  return (
    <div>
      <h2 className="text-2xl font-bold">Focus timer</h2>

      <div className="card mt-4 flex flex-col items-center p-6">
        <div className="flex gap-2">
          {['focus', 'break'].map((m) => (
            <button
              key={m}
              onClick={() => switchMode(m)}
              disabled={running}
              className={`rounded-full px-5 py-1.5 font-bold capitalize disabled:opacity-50 ${
                mode === m ? 'bg-accent text-page' : 'border border-line'
              }`}
            >
              {m}
            </button>
          ))}
        </div>

        <div className="relative mt-6 h-56 w-56">
          <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90">
            <circle cx="100" cy="100" r={RADIUS} fill="none" strokeWidth="10" style={{ stroke: 'var(--line)' }} />
            <circle
              cx="100"
              cy="100"
              r={RADIUS}
              fill="none"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={CIRC}
              strokeDashoffset={offset}
              style={{ stroke: 'var(--accent)', transition: 'stroke-dashoffset 0.25s linear' }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-5xl font-extrabold tabular-nums">
              {mm}:{ss}
            </span>
            <span className="mt-1 text-sm uppercase tracking-widest text-accent">
              {mode === 'focus' ? 'Focus' : 'Break'}
            </span>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <button
            onClick={running ? pause : start}
            className="rounded-xl bg-accent px-8 py-2 text-lg font-bold text-page"
          >
            {running ? 'Pause' : 'Start'}
          </button>
          <button onClick={reset} className="rounded-xl border border-line px-6 py-2 text-lg">
            Reset
          </button>
        </div>

        {mode === 'focus' && (
          <div className="mt-5 flex items-center gap-2">
            <span className="text-sm">Length:</span>
            {PRESETS.map((n) => (
              <button
                key={n}
                onClick={() => changeFocus(n)}
                disabled={running}
                className={`rounded-full px-4 py-1 text-sm disabled:opacity-50 ${
                  focusMin === n ? 'bg-accent font-bold text-page' : 'border border-line'
                }`}
              >
                {n} min
              </button>
            ))}
          </div>
        )}

        <p className="mt-5 text-lg">
          Focus sessions done: <span className="font-bold text-accent">{sessions}</span>
        </p>
        {sessions > 0 && (
          <button onClick={resetSessions} className="mt-1 text-sm underline opacity-70 hover:text-accent">
            Reset count
          </button>
        )}
      </div>
    </div>
  )
}