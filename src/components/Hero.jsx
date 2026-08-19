import { useEffect, useState } from 'react'
import { profile } from '../data'
import { Github, Linkedin, Mail, ArrowDown } from './Icons'

function useTypewriter(words) {
  const [text, setText] = useState('')

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setText(words[0])
      return
    }
    let w = 0, i = 0, deleting = false, timer
    const tick = () => {
      const word = words[w]
      setText(word.slice(0, i))
      if (!deleting && i < word.length) { i++; timer = setTimeout(tick, 65) }
      else if (!deleting) { deleting = true; timer = setTimeout(tick, 1900) }
      else if (i > 0) { i--; timer = setTimeout(tick, 32) }
      else { deleting = false; w = (w + 1) % words.length; timer = setTimeout(tick, 320) }
    }
    tick()
    return () => clearTimeout(timer)
  }, [words])

  return text
}

export default function Hero() {
  const typed = useTypewriter(profile.typed)

  return (
    <header id="top" className="min-h-[100svh] flex items-center pt-32 pb-16 lg:pt-28">
      <div className="site w-full grid lg:grid-cols-[1.15fr_.85fr] gap-12 lg:gap-20 items-center">
        <div>
          <div className="font-mono text-sm tracking-[0.32em] text-pink mb-5">HI, MY NAME IS</div>

          <h1 className="text-[46px] sm:text-7xl lg:text-[92px] font-extrabold leading-[1.02] tracking-[-0.035em] m-0 mb-1.5">
            {profile.name}
            <span className="text-pink">.</span>
          </h1>

          <h2 className="text-[32px] sm:text-5xl lg:text-[66px] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#8E8894] m-0 mb-8 min-h-[1.2em]">
            I build <span className="grad-text">{typed}</span>
            <span className="inline-block w-[3px] h-[0.85em] bg-pink align-[-0.08em] ml-1 animate-pulse" />
          </h2>

          <p className="text-muted text-[17.5px] max-w-[56ch] m-0 mb-9">
            I'm a third-year Computer Science student at <b className="text-paper font-semibold">HIT - Holon Institute of Technology</b>,
            working in C, C++ and Python. I work on computer vision, Linux and network protocols, and I build and ship
            websites on the side. Four years of hands-on technical experience sit behind all of it.
          </p>

          <div className="flex flex-wrap gap-3.5 mb-10">
            <a className="pill pill-solid" href="#projects">View My Work <ArrowDown /></a>
            <a className="pill pill-outline" href="#contact">Get In Touch <Mail size={17} /></a>
          </div>

          <div className="flex gap-5">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"
               className="text-dim hover:text-pink hover:-translate-y-0.5 transition-all"><Github size={24} /></a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
               className="text-dim hover:text-pink hover:-translate-y-0.5 transition-all"><Linkedin size={24} /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email"
               className="text-dim hover:text-pink hover:-translate-y-0.5 transition-all"><Mail size={24} /></a>
          </div>
        </div>

        <div className="grid place-items-center">
          <div className="relative w-[min(400px,80%)] aspect-square rounded-full p-[5px] bg-[linear-gradient(120deg,#FF8FC7,#FFB6DC_45%,#C79BFF)]">
            <div className="absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(255,143,199,0.28),transparent_68%)] blur-2xl -z-10" />
            <img
              src="/portrait.jpg"
              alt={profile.name}
              width="620"
              height="620"
              className="w-full h-full object-cover rounded-full border-[5px] border-ink"
            />
          </div>
        </div>
      </div>
    </header>
  )
}
