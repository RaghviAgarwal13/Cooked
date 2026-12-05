const links = [
  { href: '#countdown', label: 'Countdown' },
  { href: '#panic', label: 'Panic' },
  { href: '#plan', label: 'Game plan' },
  { href: '#focus', label: 'Focus' },
  { href: '#revision', label: 'Revision' },
  { href: '#verdict', label: 'Am I cooked?' },
]

export default function Navbar({ theme, setTheme }) {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-card/80 backdrop-blur">
      <nav className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
        <a href="#top" className="text-3xl font-extrabold tracking-tight text-accent">
          Cooked
        </a>

        <div className="flex items-center gap-6">
          <ul className="hidden gap-6 text-lg font-medium md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-accent">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label="Toggle dark mode"
            className="theme-toggle rounded-full border border-line bg-card px-4 py-2 text-xl"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>
      </nav>
    </header>
  )
}