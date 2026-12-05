import { getHoursLeft } from '../utils/time'

export default function Hero({ exam, chapters, panic }) {
  const hoursLeft = getHoursLeft(exam.date)
  const done = chapters.filter((c) => c.done).length

  const chips = [
    ['Time left', hoursLeft === null ? '--' : hoursLeft > 0 ? `${Math.floor(hoursLeft)}h` : 'Now'],
    ['Panic', `${panic}/10`],
    ['Revised', `${done}/${chapters.length}`],
  ]

  return (
    <section className="py-8">
      <p className="pop text-sm font-bold uppercase tracking-widest text-accent">The night before</p>

      <h1
        className="pop mt-2 text-5xl font-extrabold leading-tight sm:text-7xl"
        style={{ animationDelay: '0.1s' }}
      >
        Exam tomorrow? Let's see how cooked you are.
      </h1>

      <p className="pop mt-4 max-w-xl text-lg" style={{ animationDelay: '0.2s' }}>
        A countdown, a checklist, a panic meter and snacks. One page to get you through exam night.
      </p>

      <div className="pop mt-6 flex flex-wrap gap-3" style={{ animationDelay: '0.3s' }}>
        {chips.map(([label, value]) => (
          <div key={label} className="card px-5 py-3">
            <div className="text-2xl font-bold text-accent">{value}</div>
            <div className="text-sm">{label}</div>
          </div>
        ))}
      </div>

      <a
        href="#countdown"
        className="pop mt-6 inline-block rounded-xl bg-accent px-6 py-3 font-bold text-page"
        style={{ animationDelay: '0.4s' }}
      >
        Start surviving
      </a>
    </section>
  )
}