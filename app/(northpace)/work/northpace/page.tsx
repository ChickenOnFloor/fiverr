import { Timetable } from '@/components/northpace/Timetable'
import { TrialForm } from '@/components/northpace/TrialForm'
import { SplitReveal } from '@/components/shared/SplitReveal'

const PILLARS = [
  ['01', 'Strength', 'Barbells, coaching and a plan that adds weight at a pace you can keep.'],
  ['02', 'Engine', 'Rowers, sleds and intervals that build lungs without wrecking knees.'],
  ['03', 'Mobility', 'The quiet hour that lets you train again tomorrow.'],
]
const PRICES = [
  ['Drop in', '$18', 'per class'],
  ['Eight', '$110', 'classes a month'],
  ['Unlimited', '$149', 'a month'],
]

export default function Northpace() {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <header className="top">
        <a href="#main" className="brand">NORTHPACE</a>
        <nav aria-label="Sections">
          <a href="#train">Training</a>
          <a href="#week">Timetable</a>
          <a href="#join">Prices</a>
        </nav>
        <a href="#join" className="go">Free class</a>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero">
          <h1>
            <span>Show up.</span>
            <span className="hollow">Get strong.</span>
          </h1>
          <div className="hero-foot">
            <p>Small coached classes for people who are done guessing what to do in a gym.</p>
            <a href="#week" className="go">See this week</a>
          </div>
        </section>

        <div className="ticker" aria-hidden="true">
          <div>
            {[0, 1].map((h) => (
              <span key={h}>{['Coached', '12 per class', 'All levels', 'Open 6 days'].map((t) => <b key={t}>{t} ●</b>)}</span>
            ))}
          </div>
        </div>

        <section id="train" className="block">
          <SplitReveal className="h2">Three things, done well</SplitReveal>
          <ol className="pillars">
            {PILLARS.map(([n, t, d]) => (
              <li key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></li>
            ))}
          </ol>
        </section>

        <section id="week" className="block light">
          <SplitReveal className="h2">This week</SplitReveal>
          <Timetable />
        </section>

        <section id="join" className="block">
          <SplitReveal className="h2">Start with one on us</SplitReveal>
          <div className="join">
            <ul className="prices">
              {PRICES.map(([n, p, u]) => (
                <li key={n}><h3>{n}</h3><p><strong>{p}</strong> {u}</p></li>
              ))}
            </ul>
            <TrialForm />
          </div>
        </section>
      </main>

      <footer className="foot">Northpace is a made-up studio. Classes, prices and availability are sample data.</footer>
    </>
  )
}
