import { useState } from 'react'
import { profile } from '../data'
import useReveal from '../useReveal'
import { Mail, Phone, Pin, Github, Linkedin, Send } from './Icons'

export default function Contact() {
  const [headRef, headCls] = useReveal()
  const [leftRef, leftCls] = useReveal()
  const [rightRef, rightCls] = useReveal()
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const send = () => {
    const subject = encodeURIComponent(form.name ? `Portfolio message from ${form.name}` : 'Portfolio message')
    const body = encodeURIComponent(form.message + (form.email ? `\n\n- ${form.name} (${form.email})` : ''))
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  const reach = [
    { icon: <Mail size={21} />, text: profile.email, href: `mailto:${profile.email}` },
    { icon: <Phone size={21} />, text: profile.phone, href: `tel:${profile.phoneHref}` },
    { icon: <Pin size={21} />, text: profile.location, href: null },
  ]

  return (
    <section id="contact" className="py-20 lg:py-[124px] relative z-10">
      <div className="site">
        <div ref={headRef} className={`md:text-center ${headCls}`}>
          <div className="eyebrow">04. WHAT'S NEXT</div>
          <h2 className="sec-title">
            Let's build something <span className="grad-text">together</span>.
          </h2>
          <p className="sec-sub md:mx-auto">
            I'm currently open to internships, junior roles and interesting engineering problems. My inbox is always
            open - I'll get back to you as soon as I can.
          </p>
        </div>

        <div className="grid lg:grid-cols-[.85fr_1.15fr] gap-6 mt-3.5">
          <div ref={leftRef} className={`panel p-7 sm:p-9 ${leftCls}`}>
            <div className="eyebrow !mb-6">REACH ME</div>
            {reach.map((r) => {
              const inner = (
                <>
                  <span className="w-[50px] h-[50px] shrink-0 grid place-items-center rounded-[14px] border border-white/[0.12] text-pink transition-colors group-hover:border-pink group-hover:bg-pink/[0.08]">
                    {r.icon}
                  </span>
                  <span className="text-[16.5px] text-[#DDD5E0] break-words">{r.text}</span>
                </>
              )
              return r.href ? (
                <a key={r.text} href={r.href} className="group flex items-center gap-4 mb-5">{inner}</a>
              ) : (
                <div key={r.text} className="group flex items-center gap-4 mb-5">{inner}</div>
              )
            })}

            <div className="h-px bg-white/[0.07] mt-7 mb-6" />

            <div className="flex gap-3">
              {[
                { href: profile.github, label: 'GitHub', icon: <Github size={21} /> },
                { href: profile.linkedin, label: 'LinkedIn', icon: <Linkedin size={21} /> },
                { href: `mailto:${profile.email}`, label: 'Email', icon: <Mail size={21} /> },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-[50px] h-[50px] grid place-items-center rounded-[14px] border border-white/[0.12] text-muted transition-all hover:text-pink hover:border-pink hover:bg-pink/[0.08] hover:-translate-y-0.5"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div ref={rightRef} className={`panel p-7 sm:p-9 ${rightCls}`}>
            <div className="grid sm:grid-cols-2 gap-[18px] mb-[18px]">
              <div>
                <label className="field-label" htmlFor="cname">NAME</label>
                <input id="cname" className="field-input" value={form.name} onChange={set('name')} placeholder="Jane Doe" />
              </div>
              <div>
                <label className="field-label" htmlFor="cmail">EMAIL</label>
                <input id="cmail" type="email" className="field-input" value={form.email} onChange={set('email')} placeholder="jane@example.com" />
              </div>
            </div>
            <div>
              <label className="field-label" htmlFor="cmsg">MESSAGE</label>
              <textarea
                id="cmsg"
                className="field-input min-h-[170px] resize-y leading-[1.6]"
                value={form.message}
                onChange={set('message')}
                placeholder="Tell me about your project or opportunity..."
              />
            </div>
            <button type="button" onClick={send} className="pill pill-solid w-full justify-center border-0 cursor-pointer mt-4">
              Send Message <Send />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
