import { profile } from '../data'
import { Github, Linkedin, Mail } from './Icons'

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.07] py-7 relative z-10">
      <div className="site flex flex-wrap items-center justify-between gap-4">
        <p className="font-mono text-[12.5px] text-dim m-0">
          © 2026 {profile.name} - Designed &amp; built with React + Tailwind.
        </p>
        <div className="flex gap-5">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-dim hover:text-pink transition-colors"><Github size={18} /></a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-dim hover:text-pink transition-colors"><Linkedin size={18} /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="text-dim hover:text-pink transition-colors"><Mail size={18} /></a>
        </div>
      </div>
    </footer>
  )
}
