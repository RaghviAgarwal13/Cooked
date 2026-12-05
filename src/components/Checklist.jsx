import { useState } from 'react'

export default function Checklist({ chapters, setChapters }) {
  const [title, setTitle] = useState('')

  const done = chapters.filter((c) => c.done).length
  const pct = chapters.length ? Math.round((done / chapters.length) * 100) : 0

  const addChapter = (e) => {
    e.preventDefault() // stops the page from reloading on submit
    const clean = title.trim()
    if (!clean) return
    setChapters([...chapters, { id: Date.now(), title: clean, done: false }])
    setTitle('')
  }

  const toggle = (id) =>
    setChapters(chapters.map((c) => (c.id === id ? { ...c, done: !c.done } : c)))

  const remove = (id) => setChapters(chapters.filter((c) => c.id !== id))

  return (
    <div>
      <h2 className="text-2xl font-bold">Revision checklist</h2>

      <form onSubmit={addChapter} className="mt-4 flex gap-3">
        <input
          type="text"
          placeholder="Add a chapter or topic"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="flex-1 rounded-xl border border-line bg-card px-4 py-2"
        />
        <button
          type="submit"
          className="rounded-xl bg-accent px-5 py-2 font-bold text-page"
        >
          Add
        </button>
      </form>

      <div className="mt-6 rounded-2xl border border-line bg-card p-6">
        <div className="h-3 w-full overflow-hidden rounded-full bg-line">
          <div
            className="h-full rounded-full bg-accent transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
        <p className="mt-2 text-sm">
          {done} of {chapters.length} done ({pct}%)
        </p>

        {chapters.length === 0 && (
          <p className="mt-4">Nothing here yet. Add your first chapter above.</p>
        )}

        <ul className="mt-4 space-y-2">
          {chapters.map((c) => (
            <li
              key={c.id}
              className="flex items-center justify-between rounded-xl border border-line px-4 py-2"
            >
              <label className="flex flex-1 cursor-pointer items-center gap-3">
                <input
                  type="checkbox"
                  checked={c.done}
                  onChange={() => toggle(c.id)}
                  className="h-4 w-4 accent-accent"
                />
                <span className={c.done ? 'line-through opacity-60' : ''}>{c.title}</span>
              </label>
              <button
                onClick={() => remove(c.id)}
                aria-label={`Delete ${c.title}`}
                className="px-2 hover:text-accent"
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}