const FACES = ['😌', '😊', '🙂', '😐', '😬', '😰', '😨', '😱', '🤯', '💀']

const MESSAGES = [
  'Totally fine.',
  'Calm and cozy. Keep going.',
  'A little nervous? That is normal.',
  'Tense, but manageable.',
  'Focus on one chapter at a time.',
  'Take a deep breath. You have done harder things.',
  'Drink some water, then pick one topic.',
  'Okay, panic is loud.',
  'Stand up, stretch, then come back.',
  'Maximum panic. Breathe in, breathe out, then one small step.',
]

export default function PanicMeter({ panic, setPanic }) {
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
      </div>
    </div>
  )
}