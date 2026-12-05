import useLocalStorage from './hooks/useLocalStorage'
import Navbar from './components/Navbar'
import PanicMeter from './components/PanicMeter'
import Countdown from './components/CountDown'
import Checklist from './components/Checklist'
import CookedScore from './components/CookedScore'
import Hero from './components/Hero'
import GamePlan from './components/GamePlan'

const panicLevel = (p) => (p <= 3 ? 'calm' : p <= 7 ? 'tense' : 'storm')
const systemTheme = () =>
  window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'

export default function App() {
  const [theme, setTheme] = useLocalStorage('theme', systemTheme())
  const [panic, setPanic] = useLocalStorage('panic', 3)
  const [exam, setExam] = useLocalStorage('exam', { name: '', date: '' })
  const [chapters, setChapters] = useLocalStorage('chapters', [])
  const [hoursPerChapter, setHoursPerChapter] = useLocalStorage('hoursPerChapter', 1.5)

  return (
    <div id="top" data-theme={theme} data-panic={panicLevel(panic)} className="theme min-h-screen">
      <Navbar theme={theme} setTheme={setTheme} />

      <main className="mx-auto max-w-4xl space-y-16 px-4 py-10">
        <Hero exam={exam} chapters={chapters} panic={panic} />
        <section id="countdown">
          <Countdown exam={exam} setExam={setExam} />
        </section>

       <section id="panic">
       <PanicMeter
          panic={panic}
          setPanic={setPanic}
          exam={exam}
          chapters={chapters}
          hoursPerChapter={hoursPerChapter}
        />
         </section>
        <section id="plan">
              <GamePlan exam={exam} chapters={chapters} panic={panic} hoursPerChapter={hoursPerChapter} />
         </section>

        <section id="revision">
           <Checklist chapters={chapters} setChapters={setChapters} />
        </section>

        <section id="verdict">
        <CookedScore
            exam={exam}
            chapters={chapters}
            panic={panic}
            hoursPerChapter={hoursPerChapter}
            setHoursPerChapter={setHoursPerChapter}
         />
       </section>
      </main>
    </div>
  )
}