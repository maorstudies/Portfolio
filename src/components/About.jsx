import { skills, spokenLanguages } from '../data'
import useReveal from '../useReveal'

export default function About() {
  const [copyRef, copyCls] = useReveal()
  const [cardRef, cardCls] = useReveal()

  return (
    <section id="about" className="py-20 lg:py-[124px] relative z-10">
      <div className="site grid lg:grid-cols-[1.05fr_.95fr] gap-10 lg:gap-16 items-start">
        <div ref={copyRef} className={copyCls}>
          <div className="eyebrow">01. ABOUT ME</div>
          <h2 className="sec-title">
            Computer Science student, <span className="grad-text">software engineer</span>.
          </h2>
          <div className="text-muted space-y-5 max-w-[58ch]">
            <p>
              Hello! I'm <b className="text-paper font-semibold">Maor Sabatani</b>, a third-year Computer Science
              student at <span className="text-pink font-medium">HIT - Holon Institute of Technology</span>, currently
              holding a GPA of 86.75.
            </p>
            <p>
              I'm a fast learner with strong analytical skills and a real appetite for technical problem-solving. My
              coursework covers Data Structures, Algorithms, Computer Networking, Object-Oriented Programming and
              Introduction to Data Science - and I pair that foundation with hands-on projects across computer vision,
              networking and system-level tooling.
            </p>
            <p>
              Alongside the degree I also <b className="text-paper font-semibold">build and deliver websites</b> for
              clients, which keeps me shipping to real users and to real deadlines.
            </p>
            <p>
              Before university I spent four years in technical roles, including managing{' '}
              <b className="text-paper font-semibold">classified naval computing systems</b> in the Israeli Navy. That's
              where I learned to debug systems I couldn't take offline, and to stay calm while doing it.
            </p>
          </div>
        </div>

        <div ref={cardRef} className={`panel p-6 sm:p-9 ${cardCls}`}>
          <div className="eyebrow !mb-6">TECHNICAL SKILLS</div>
          {skills.map((group) => (
            <div key={group.label} className="mb-5 last:mb-0">
              <h4 className="text-[14.5px] font-normal text-dim m-0 mb-3">{group.label}</h4>
              <div className="flex flex-wrap gap-2.5">
                {group.items.map((s) => (
                  <span key={s} className="chip">{s}</span>
                ))}
              </div>
            </div>
          ))}
          <div className="h-px bg-white/[0.07] my-6" />
          <h4 className="text-[14.5px] font-normal text-dim m-0 mb-3">Languages</h4>
          <div className="flex flex-wrap gap-2.5">
            {spokenLanguages.map((l) => (
              <span key={l} className="chip">{l}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
