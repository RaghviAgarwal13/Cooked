import useLocalStorage from './hooks/useLocalStorage'
import Navbar from './components/Navbar'
import PanicMeter from './components/PanicMeter'
import Countdown from './components/CountDown'
import Checklist from './components/Checklist'

const panicLevel = (p) => (p <= 3 ? 'calm' : p <= 7 ? 'tense' : 'storm')
const systemTheme = () =>
  window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'

export default function App() {
  const [theme, setTheme] = useLocalStorage('theme', systemTheme())
  const [panic, setPanic] = useLocalStorage('panic', 3)
  const [exam, setExam] = useLocalStorage('exam', { name: '', date: '' })
  const [chapters, setChapters] = useLocalStorage('chapters', [])

  return (
    <div id="top" data-theme={theme} data-panic={panicLevel(panic)} className="theme min-h-screen">
      <Navbar theme={theme} setTheme={setTheme} />

      <main className="mx-auto max-w-4xl space-y-16 px-4 py-10">
        <section id="countdown">
          <Countdown exam={exam} setExam={setExam} />
        </section>

        <section id="panic">
          <PanicMeter panic={panic} setPanic={setPanic} />
        </section>

        <section id="revision">
           <Checklist chapters={chapters} setChapters={setChapters} />
        </section>

        <section id="verdict" className="min-h-[40vh]">
          <h2 className="text-2xl font-bold">Am I cooked?</h2>
        </section>
      </main>
    </div>
  )
}