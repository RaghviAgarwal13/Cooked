const links = [
  { href: '#countdown', label: 'Countdown' },
  { href: '#panic', label: 'Panic' },
  { href: '#revision', label: 'Revision' },
  { href: '#verdict', label: 'Am I cooked?' },
]

export default function Navbar({ theme, setTheme }) {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-card/80 backdrop-blur">
      <nav className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
        <a href="#top" className="text-xl font-bold text-accent">Cooked</a>

        <div className="flex items-center gap-5">
          <ul className="hidden gap-5 sm:flex">
            {links.map(l => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-accent">{l.label}</a>
              </li>
            ))}
          </ul>

          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label="Toggle dark mode"
            className="rounded-full border border-line px-3 py-1 text-sm"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>
      </nav>
    </header>
  )
}