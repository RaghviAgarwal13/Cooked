import useLocalStorage from './hooks/useLocalStorage'
import Navbar from './components/Navbar'

const panicLevel = (p) => (p <= 3 ? 'calm' : p <= 7 ? 'tense' : 'storm')
const systemTheme = () =>
  window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'

export default function App() {
  const [theme, setTheme] = useLocalStorage('theme', systemTheme())
  const [panic, setPanic] = useLocalStorage('panic', 3)

  return (
    <div id="top" data-theme={theme} data-panic={panicLevel(panic)} className="theme min-h-screen">
      <Navbar theme={theme} setTheme={setTheme} />

      <main className="mx-auto max-w-4xl space-y-16 px-4 py-10">
        <section id="countdown" className="min-h-[40vh]">
          <h2 className="text-2xl font-bold">Countdown</h2>
        </section>

        <section id="panic" className="min-h-[40vh]">
          <h2 className="text-2xl font-bold">Panic meter</h2>
          <input
            type="range" min="1" max="10" value={panic}
            onChange={(e) => setPanic(Number(e.target.value))}
            className="mt-4 w-full"
          />
          <p className="mt-2">Panic level: {panic}</p>
        </section>

        <section id="revision" className="min-h-[40vh]">
          <h2 className="text-2xl font-bold">Revision</h2>
        </section>

        <section id="verdict" className="min-h-[40vh]">
          <h2 className="text-2xl font-bold">Am I cooked?</h2>
        </section>
      </main>
    </div>
  )
}