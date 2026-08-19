import { useEffect, useState } from 'react'
import { profile } from '../data'
import { Menu, Close } from './Icons'

const links = [
  { n: '01.', label: 'About', href: '#about' },
  { n: '02.', label: 'Projects', href: '#projects' },
  { n: '03.', label: 'Experience', href: '#experience' },
  { n: '04.', label: 'Contact', href: '#contact' },
]

export default function Nav() {
  const [stuck, setStuck] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        stuck ? 'bg-ink/75 backdrop-blur-xl border-white/[0.07]' : 'border-transparent'
      }`}
    >
      <div className="max-w-site mx-auto px-5 sm:px-8 lg:px-16 h-[66px] flex items-center">
        <a href="#top" className="flex items-center gap-3">
          <span className="w-9 h-9 grid place-items-center rounded-[10px] border border-pink/30 bg-pink/[0.06] font-mono text-[14px] text-pink">
            M
          </span>
          <span className="font-mono text-[15px] tracking-tight">{profile.brand}</span>
        </a>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
          aria-expanded={open}
          className="ml-auto lg:hidden w-[42px] h-[42px] grid place-items-center rounded-[10px] border border-white/[0.12]"
        >
          {open ? <Close /> : <Menu />}
        </button>

        <div className="hidden lg:flex items-center gap-7 ml-auto">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-[14.5px] text-muted hover:text-paper transition-colors">
              <b className="font-mono font-normal text-[13px] text-pink mr-1.5">{l.n}</b>
              {l.label}
            </a>
          ))}
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/[0.12] px-[18px] py-2 text-[14px] font-medium transition-all hover:border-pink hover:text-pink hover:bg-pink/[0.07]"
          >
            Resume
          </a>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-ink/95 backdrop-blur-xl border-t border-white/[0.07] pb-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block px-5 sm:px-8 py-3.5 text-muted hover:text-paper"
            >
              <b className="font-mono font-normal text-[13px] text-pink mr-1.5">{l.n}</b>
              {l.label}
            </a>
          ))}
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="block mx-5 sm:mx-8 mt-3 text-center rounded-full border border-white/[0.12] px-[18px] py-2 text-[14px] font-medium"
          >
            Resume
          </a>
        </div>
      )}
    </nav>
  )
}
