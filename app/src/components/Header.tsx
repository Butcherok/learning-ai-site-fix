import { useState } from 'react'

const links = [
  { href: '#features', label: 'Why us' },
  { href: '#products', label: 'Coffee' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#contact', label: 'Contact' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-10 bg-white/90 backdrop-blur shadow-sm">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 h-16">
        <a href="#" className="text-xl font-bold text-amber-900">Pine &amp; Pixel</a>
        <nav className="hidden md:flex gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-stone-700 hover:text-amber-800">{l.label}</a>
          ))}
        </nav>
        <button
          className="md:hidden text-3xl w-11 h-11"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? '✕' : '☰'}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" className="md:hidden absolute top-16 left-0 w-full bg-white flex flex-col gap-4 p-6 z-0">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-stone-700 py-1" onClick={() => setOpen(false)}>{l.label}</a>
          ))}
        </nav>
      )}
    </header>
  )
}
