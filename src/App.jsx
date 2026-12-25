import { useEffect, useState } from 'react'

const skies = { day: 'bg-linear-to-b bg-fixed from-[#2f659f] to-[#5f95c8]', sunset: 'bg-[#4b3f72]', night: 'bg-[#111a3a]' } 
const tints = { day: '', sunset: 'sepia-[.35] saturate-150', night: 'brightness-50 saturate-75' }
const hellos = ['hello', 'ආයුබෝවන්', 'வணக்கம்', 'السلام عليكم']
const projects = [
  ['Orragon', 'B2B procurement, made simple.', 'orragon', '254657833/Orragon-B2B-Procurement-and-Hospitality-Platform'],
  ['GroMart', 'Groceries without the effort.', 'gromart', '215614995/Online-Grocery-Delivery-App-GroMart'],
  ['Pantry Pal', 'Your pantry, full of ideas.', 'pantrypal', '202142031/Cooking-Recipe-App-Pantry-Pal'],
]
const skills = ['UX research', 'product design', 'design systems', 'interaction & motion', 'vibe-code & prototype', 'developer hand-off']
const steps = [['Research', 'Understand the people and the problem.'], ['Design', 'Shape flows, screens and systems.'], ['Ship', 'Prototype, test and hand off.']]
const jobs = [['Associate UI/UX Designer', 'Irusri Group · 2026 to now'], ['UX Design Intern', 'CodeCrafters · 2025']]
const testimonials = [] // add real ones: ['Their words', 'Name, role']
const resume = 'https://drive.google.com/file/d/1kAi6R9qWVA_bWmIqL6EgR8zupFSgo0Bq/view?usp=sharing'

const Section = ({ id, title, children }) => (
  <section id={id} className="mx-auto max-w-5xl scroll-mt-10 px-6 py-20">
    <h2 className="mb-8 text-4xl font-medium md:text-5xl">{title}</h2>
    {children}
  </section>
)

export default function App() {
  const [sky, setSky] = useState('day')
  const [hello, setHello] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setHello((n) => (n + 1) % hellos.length), 2500)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className={`min-h-screen font-sans text-white transition-colors duration-700 ${skies[sky]}`}>
      {sky === 'night' && [15, 40, 65, 85].map((x, i) => (
        <span key={x} className="fly" style={{ left: `${x}%`, top: '80%', animationDelay: `${i * 3}s` }} />
      ))}

      <nav className="absolute inset-x-0 z-10 flex flex-wrap justify-between gap-3 px-8 py-6">
        <b className="text-xl">nafla.</b>
        <div className="flex gap-5">
          <a href="#work">work</a><a href="#about">about</a><a href={resume}>résumé</a><a href="#contact">contact</a>
        </div>
      </nav>

      <div className="fixed bottom-4 right-4 z-20 flex gap-1 rounded-full bg-black/30 p-1">
        {[['day', '☀️'], ['sunset', '🌅'], ['night', '🌙']].map(([name, icon]) => (
          <button key={name} aria-label={name} onClick={() => setSky(name)}
            className={`rounded-full p-2 ${sky === name ? 'bg-white' : ''}`}>{icon}</button>
        ))}
      </div>

                        <header className="relative">
        <div className="relative z-10 px-8 pt-28 pb-8 md:absolute md:left-0 md:top-0 md:w-1/2 md:px-16 md:pb-0">
          <p className="text-xl"><b>{hellos[hello]}</b>, I'm Nafla</p>
          <h1 className="mt-3 text-4xl font-medium leading-tight lg:text-6xl">UI/UX designer for AI-powered products.</h1>
          <p className="mt-4 max-w-md text-lg">I turn complex workflows into simple, confident experiences.</p>
          <a href="#work" className="mt-6 inline-block rounded-full bg-white px-6 py-3 text-slate-900">view selected work →</a>
        </div>
        <img src="/images/hero.png" alt="Illustration of Nafla sketching by the sea"
          className={`block h-auto w-full mask-t-from-85% ${tints[sky]}`} />
      </header>

      <Section id="work" title="Selected work.">
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map(([name, title, file, path], i) => (
            <a key={name} href={`https://www.behance.net/gallery/${path}`} target="_blank" rel="noreferrer"
              className={`rounded-3xl bg-white p-4 text-slate-900 shadow-xl transition hover:-translate-y-2 ${i === 0 ? 'md:col-span-2' : ''}`}>
              <video src={`/images/${file}.mp4`} autoPlay muted loop playsInline className="aspect-video w-full rounded-2xl object-cover" />
              <h3 className="mt-4 text-2xl font-medium">{title}</h3>
              <p className="text-slate-500">{name} · view case study →</p>
            </a>
          ))}
        </div>
      </Section>

      <Section title="What I do.">
        {skills.map((s, i) => (
          <p key={s} className="border-t border-white/25 py-4 text-2xl transition-all hover:pl-4">
            <span className="mr-4 text-sm">0{i + 1}</span>{s}
          </p>
        ))}
      </Section>

      <Section title="How I work.">
        <div className="grid gap-4 md:grid-cols-3">
          {steps.map(([name, text]) => (
            <div key={name} className="rounded-3xl bg-white/10 p-6">
              <h3 className="text-2xl font-medium">{name}</h3><p className="mt-2">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="about" title="about me.">
        <p className="max-w-3xl text-2xl">I'm a UI/UX designer creating AI-powered SaaS and enterprise products across web and mobile.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {jobs.map(([role, place]) => (
            <div key={role} className="rounded-3xl bg-white p-6 text-slate-900">
              <h3 className="text-xl font-medium">{role}</h3><p className="text-slate-500">{place}</p>
            </div>
          ))}
        </div>
      </Section>

      {testimonials.length > 0 && (
        <Section title="In their words.">
          {testimonials.map(([quote, who]) => (
            <p key={who} className="mb-4 rounded-3xl bg-white/10 p-6 text-xl">{quote}<br /><small>{who}</small></p>
          ))}
        </Section>
      )}

      <footer id="contact" className="px-6 pb-28 pt-20 text-center">
        <h2 className="text-4xl font-medium md:text-5xl">let's build something lovely.</h2>
        <a href="mailto:rfnafla@gmail.com" className="mt-8 inline-block rounded-2xl bg-white px-8 py-4 text-slate-900">rfnafla@gmail.com →</a>
        <p className="mt-8"><a href="https://www.linkedin.com/in/nafla-razick/">LinkedIn</a> · <a href="https://www.behance.net/naflarazick">Behance</a> · <a href="https://dribbble.com/Naflarazick">Dribbble</a></p>
      </footer>
    </div>
  )
}