import useLocalStorage from './hooks/useLocalStorage'
import usePomodoro from './hooks/usePomodoro'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Countdown from './components/CountDown'
import PanicMeter from './components/PanicMeter'
import GamePlan from './components/GamePlan'
import Pomodoro from './components/Pomodoro'
import Checklist from './components/Checklist'
import CookedScore from './components/CookedScore'
import Reveal from './components/Reveal'

const panicLevel = (p) => (p <= 3 ? 'calm' : p <= 7 ? 'tense' : 'storm')
const systemTheme = () =>
  window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'

export default function App() {
  const [theme, setTheme] = useLocalStorage('theme', systemTheme())
  const [panic, setPanic] = useLocalStorage('panic', 3)
  const [exam, setExam] = useLocalStorage('exam', { name: '', date: '' })
  const [chapters, setChapters] = useLocalStorage('chapters', [])
  const [hoursPerChapter, setHoursPerChapter] = useLocalStorage('hoursPerChapter', 1.5)
  const timer = usePomodoro()

  const startFocus = (min) => {
    timer.startFocus(min)
    document.getElementById('focus')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div id="top" data-theme={theme} data-panic={panicLevel(panic)} className="theme min-h-screen">
      <div className="glow" aria-hidden="true" />
      <Navbar theme={theme} setTheme={setTheme} />

      <main className="mx-auto max-w-4xl space-y-16 px-4 py-10">
        <Hero exam={exam} chapters={chapters} panic={panic} />

        <section id="countdown">
          <Reveal>
            <Countdown exam={exam} setExam={setExam} />
          </Reveal>
        </section>

        <section id="panic">
          <Reveal>
            <PanicMeter
              panic={panic}
              setPanic={setPanic}
              exam={exam}
              chapters={chapters}
              hoursPerChapter={hoursPerChapter}
            />
          </Reveal>
        </section>

        <section id="plan">
          <Reveal>
            <GamePlan
              exam={exam}
              chapters={chapters}
              panic={panic}
              hoursPerChapter={hoursPerChapter}
              onStartFocus={startFocus}
            />
          </Reveal>
        </section>

        <section id="focus">
          <Reveal>
            <Pomodoro timer={timer} />
          </Reveal>
        </section>

        <section id="revision">
          <Reveal>
            <Checklist chapters={chapters} setChapters={setChapters} />
          </Reveal>
        </section>

        <section id="verdict">
          <Reveal>
            <CookedScore
              exam={exam}
              chapters={chapters}
              panic={panic}
              hoursPerChapter={hoursPerChapter}
              setHoursPerChapter={setHoursPerChapter}
            />
          </Reveal>
        </section>
      </main>
    </div>
  )
}