import { projects } from '../data'
import useReveal from '../useReveal'
import { Folder, Github } from './Icons'

function Card({ p }) {
  const [ref, cls] = useReveal()
  return (
    <article
      ref={ref}
      className={`group panel p-7 flex flex-col transition-all duration-300 hover:-translate-y-1.5
                  hover:border-pink/30 hover:shadow-[0_22px_50px_rgba(0,0,0,0.5)]
                  hover:bg-[linear-gradient(160deg,rgba(255,143,199,0.10),#100D15_62%)] ${cls}`}
    >
      <div className="flex items-start justify-between mb-6">
        <div className="w-[52px] h-[52px] grid place-items-center rounded-[14px] border border-white/[0.12] text-pink transition-colors group-hover:border-pink group-hover:bg-pink/10">
          <Folder />
        </div>
        <a
          href={p.repo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${p.title} on GitHub`}
          className="text-dim hover:text-pink transition-colors"
        >
          <Github size={21} />
        </a>
      </div>

      <h3 className="text-[21px] font-bold tracking-[-0.02em] m-0 mb-2 transition-colors group-hover:text-pink">
        {p.title}
      </h3>
      <div className="font-mono text-[13.5px] text-pink leading-[1.5] mb-3.5">{p.tagline}</div>
      <p className="text-muted text-[15.5px] leading-[1.65] m-0 mb-6">{p.description}</p>

      <div className="flex flex-wrap gap-2 mt-auto">
        {p.tags.map((t) => (
          <span key={t} className="chip !text-xs !px-3 !py-1.5">{t}</span>
        ))}
      </div>
    </article>
  )
}

export default function Projects() {
  const [headRef, headCls] = useReveal()

  return (
    <section id="projects" className="py-20 lg:py-[124px] relative z-10">
      <div className="site">
        <div ref={headRef} className={headCls}>
          <div className="eyebrow">02. THINGS I'VE BUILT</div>
          <h2 className="sec-title">
            Selected <span className="grad-text">Projects</span>
          </h2>
          <p className="sec-sub">
            Two systems I took from an empty repo to something that actually runs - one in computer vision, one in
            network programming. More are on the way.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p) => (
            <Card key={p.title} p={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
