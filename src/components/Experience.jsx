import { timeline, profile } from '../data'
import useReveal from '../useReveal'
import { timelineIcons, Download } from './Icons'

function Row({ item, side }) {
  const [ref, cls] = useReveal()
  const Icon = timelineIcons[item.icon]
  const left = side === 'left'

  const card = (
    <div
      className={`panel p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:border-pink/30
                  ${left ? 'md:text-right md:col-start-1' : 'md:col-start-3'}`}
    >
      <div className={`flex items-center gap-2.5 font-mono text-[12px] tracking-[0.09em] text-muted mb-2.5 ${left ? 'md:justify-end' : ''}`}>
        <span className="text-pink"><Icon /></span>
        {item.period}
      </div>
      <h3 className="text-[18px] font-bold tracking-[-0.02em] m-0 mb-1">{item.title}</h3>
      <div className="font-mono text-[13px] text-lilac mb-3">{item.org}</div>
      <ul className="list-none m-0 p-0 space-y-2">
        {item.bullets.map((b, i) => (
          <li key={i} className="text-muted text-[14.5px] leading-[1.6]">
            <span className="text-dim">- </span>{b}
          </li>
        ))}
      </ul>
    </div>
  )

  return (
    <div ref={ref} className={`grid grid-cols-[34px_1fr] md:grid-cols-[1fr_60px_1fr] items-center mb-5 md:mb-6 ${cls}`}>
      {left ? (
        <>
          <div className="hidden md:block">{card}</div>
          <div className="col-start-1 md:col-start-2 justify-self-start md:justify-self-center w-[13px] h-[13px] rounded-full border-2 border-pink bg-ink shadow-[0_0_0_4px_rgba(255,143,199,0.10)]" />
          <div className="md:hidden">{card}</div>
        </>
      ) : (
        <>
          <div className="col-start-1 md:col-start-2 justify-self-start md:justify-self-center w-[13px] h-[13px] rounded-full border-2 border-pink bg-ink shadow-[0_0_0_4px_rgba(255,143,199,0.10)]" />
          {card}
        </>
      )}
    </div>
  )
}

export default function Experience() {
  const [headRef, headCls] = useReveal()
  const [btnRef, btnCls] = useReveal()

  return (
    <section id="experience" className="py-14 lg:py-24 relative z-10">
      <div className="site">
        <div ref={headRef} className={`md:text-center ${headCls}`}>
          <div className="eyebrow">03. WHERE I'VE BEEN</div>
          <h2 className="sec-title">
            Experience &amp; <span className="grad-text">Education</span>
          </h2>
          <p className="sec-sub md:mx-auto">
            Four years of keeping real systems alive before I ever wrote a line of C for a grade.
          </p>
        </div>

        <div className="relative pt-2">
          <div className="absolute top-0 bottom-0 left-[9px] md:left-1/2 md:-translate-x-1/2 w-px bg-gradient-to-b from-transparent via-white/[0.12] to-transparent" />
          {timeline.map((item, i) => (
            <Row key={item.title} item={item} side={i % 2 === 0 ? 'left' : 'right'} />
          ))}
        </div>

        <div ref={btnRef} className={`flex justify-center mt-10 ${btnCls}`}>
          <a className="pill pill-solid" href={profile.resume} target="_blank" rel="noopener noreferrer">
            <Download /> View Full Resume
          </a>
        </div>
      </div>
    </section>
  )
}
