/* eslint-disable @next/next/no-img-element */
import { SplitReveal } from '@/components/shared/SplitReveal'
import { ME, PROJECTS } from '@/lib/me'

const SERVICES = [
  ['Landing pages', 'One focused page for a product, app or launch.'],
  ['Business websites', 'For shops, studios and restaurants, with menus, timetables or bookings.'],
  ['Redesigns', 'Your brand and content, in a layout that works on phones.'],
  ['Motion and 3D', 'Scroll animation and interactive 3D where it helps sell.'],
]
const STEPS = [
  ['Brief', 'You tell me what you sell and what visitors should do.'],
  ['Design', 'You see the look and layout before the full build.'],
  ['Build', 'I develop it and send you a preview link to try.'],
  ['Hand over', 'You get the files and notes on how to change content.'],
]

export default function Home() {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <header className="top">
        <a href="#main" className="name">{ME.name}</a>
        <nav aria-label="Sections">
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#process">Process</a>
        </nav>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero">
          <p className="eyebrow">{ME.role}</p>
          <h1>Websites that feel <em>made for you,</em> not picked from a template.</h1>
          <div className="hero-row">
            <p>Fast, responsive sites with thoughtful motion. Below are working concept projects you can open and try.</p>
            <a href="#work" className="btn">See the work</a>
          </div>
        </section>

        <section id="work" className="block">
          <SplitReveal className="h2">Selected work</SplitReveal>
          <p className="note">These are concept projects built to show what I can do, not paid client work. The brands are made up, except the redesign exercise that says otherwise.</p>
          <ul className="work">
            {PROJECTS.map((p) => (
              <li key={p.slug}>
                <a href={`/work/${p.slug}`}>
                  <div className="shot-frame"><img src={`/shots/${p.slug}.jpg`} alt={`${p.title} home screen`} width={1280} height={769} /></div>
                  <div className="meta">
                    <h3>{p.title}</h3>
                    <p>{p.kind}</p>
                  </div>
                  <p className="text">{p.text}</p>
                  <ul>{p.skills.map((s) => <li key={s}>{s}</li>)}</ul>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="services" className="block dark">
          <SplitReveal className="h2">What I build</SplitReveal>
          <ul className="services">
            {SERVICES.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
          </ul>
        </section>

        <section id="process" className="block">
          <SplitReveal className="h2">How a project goes</SplitReveal>
          <ol className="steps">
            {STEPS.map(([t, d], i) => <li key={t}><span>{i + 1}</span><h3>{t}</h3><p>{d}</p></li>)}
          </ol>
        </section>

        <footer className="foot">
          <p className="big">Have something in mind?</p>
          {ME.fiverr
            ? <a className="btn" href={ME.fiverr} target="_blank" rel="noopener noreferrer">Message me on Fiverr</a>
            : <p>Message me to talk about it.</p>}
          <small>© {ME.name}</small>
        </footer>
      </main>
    </>
  )
}
