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
    <header id="top" className="min-h-[100svh] flex items-center pt-28 pb-14">
      <div className="site w-full grid lg:grid-cols-[1.15fr_.85fr] gap-10 lg:gap-16 items-center">
        <div>
          <div className="font-mono text-[12.5px] tracking-[0.3em] text-pink mb-4">HI, MY NAME IS</div>

          <h1 className="text-[38px] sm:text-[52px] lg:text-[68px] font-extrabold leading-[1.03] tracking-[-0.038em] m-0 mb-1">
            {profile.name}
            <span className="text-pink">.</span>
          </h1>

          <h2 className="text-[26px] sm:text-[38px] lg:text-[50px] font-extrabold leading-[1.1] tracking-[-0.035em] text-[#8E8894] m-0 mb-7 min-h-[2.2em] sm:min-h-[1.25em]">
            I build <span className="grad-text">{typed}</span>
            <span className="inline-block w-[3px] h-[0.85em] bg-pink align-[-0.08em] ml-1 animate-pulse" />
          </h2>

          <p className="text-muted text-[15.5px] max-w-[56ch] m-0 mb-8">
            I'm a third-year Computer Science student at <b className="text-paper font-semibold">HIT - Holon Institute of Technology</b>,
            working in C, C++ and Python. I work on computer vision, Linux and network protocols, and I build and ship
            websites on the side. Four years of hands-on technical experience sit behind all of it.
          </p>

          <div className="flex flex-wrap gap-3 mb-8">
            <a className="pill pill-solid" href="#projects">View My Work <ArrowDown /></a>
            <a className="pill pill-outline" href="#contact">Get In Touch <Mail size={17} /></a>
          </div>

          <div className="flex gap-5">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"
               className="text-dim hover:text-pink hover:-translate-y-0.5 transition-all"><Github size={21} /></a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
               className="text-dim hover:text-pink hover:-translate-y-0.5 transition-all"><Linkedin size={21} /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email"
               className="text-dim hover:text-pink hover:-translate-y-0.5 transition-all"><Mail size={21} /></a>
          </div>
        </div>

        <div className="grid place-items-center">
          <div className="relative w-[min(320px,70%)] aspect-square">
            {/* wide diffuse halo */}
            <div className="absolute -inset-[28%] rounded-full blur-3xl pointer-events-none
                            bg-[radial-gradient(circle,rgba(255,143,199,0.45),rgba(199,155,255,0.28)_42%,transparent_72%)]" />
            {/* tighter inner bloom */}
            <div className="absolute -inset-[10%] rounded-full blur-2xl pointer-events-none
                            bg-[radial-gradient(circle,rgba(255,182,220,0.35),transparent_65%)]" />
            {/* rotating gradient ring */}
            <div className="spin-slow absolute inset-0 rounded-full
                            bg-[conic-gradient(from_0deg,#FF8FC7,#FFB6DC,#C79BFF,#FF8FC7)]" />
            {/* dark gap between ring and photo */}
            <div className="absolute inset-[5px] rounded-full bg-ink" />
            {/* photo, clipped to a perfect circle */}
            <div className="absolute inset-[9px] rounded-full overflow-hidden">
              <img
                src="/portrait.jpg"
                alt={profile.name}
                width="620"
                height="620"
                className="block w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
