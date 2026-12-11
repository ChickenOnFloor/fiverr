import { Panel } from '@/components/nodefield/Panel'
import { Terminal } from '@/components/nodefield/Terminal'
import { SplitReveal } from '@/components/shared/SplitReveal'

const FEATURES = [
  ['One-click start', 'Pick a size and a region. Your server is ready while you invite friends.'],
  ['Backups every night', 'Roll back a griefed world or a bad update in two clicks.'],
  ['A panel anyone can use', 'No command line needed to restart, change slots or add a moderator.'],
]
const PLANS = [
  { name: 'Camp', price: 4, ram: '3 GB', slots: 12, note: 'For a few friends' },
  { name: 'Town', price: 9, ram: '8 GB', slots: 40, note: 'For a growing community', featured: true },
  { name: 'City', price: 18, ram: '16 GB', slots: 100, note: 'For busy public servers' },
]
const FAQ = [
  ['How long does setup take?', 'Usually about a minute from choosing a plan to joining your server.'],
  ['Can I move my existing world?', 'Yes. Upload it in the panel before the first start.'],
  ['Can I change plans later?', 'Yes, up or down at any time. Your files stay where they are.'],
]

export default function Nodefield() {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <header className="top">
        <a href="#main" className="brand">NODEFIELD</a>
        <nav aria-label="Sections">
          <a href="#panel">Panel</a>
          <a href="#plans">Plans</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a href="#plans" className="cta">Start a server</a>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero">
          <p className="tag">Game server hosting</p>
          <h1>Your world.<br />Always on.</h1>
          <div className="hero-grid">
            <div>
              <p className="lede">Rent a server, invite your friends and keep playing after you log off.</p>
              <div className="actions">
                <a href="#plans" className="cta">View plans</a>
                <a href="#panel" className="cta ghost">Try the panel</a>
              </div>
              <dl className="facts">
                <div><dt>from</dt><dd>$4</dd></div>
                <div><dt>regions</dt><dd>3</dd></div>
                <div><dt>backups</dt><dd>Nightly</dd></div>
              </dl>
            </div>
            <Terminal />
          </div>
        </section>

        <section id="panel" className="block inverted">
          <p className="tag">Live preview</p>
          <SplitReveal className="h2">Run it from one panel</SplitReveal>
          <Panel />
        </section>

        <section className="block">
          <ol className="features">
            {FEATURES.map(([title, text], i) => (
              <li key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{text}</p></li>
            ))}
          </ol>
        </section>

        <section id="plans" className="block">
          <p className="tag">Pricing</p>
          <SplitReveal className="h2">Pick a size</SplitReveal>
          <ul className="plans">
            {PLANS.map((p) => (
              <li key={p.name} className={p.featured ? 'plan featured' : 'plan'}>
                <h3>{p.name}</h3>
                <p className="note">{p.note}</p>
                <p className="price">${p.price}<span>/month</span></p>
                <ul>
                  <li>{p.ram} memory</li>
                  <li>{p.slots} player slots</li>
                  <li>Nightly backups</li>
                </ul>
                <a href="#panel" className="cta">Choose {p.name}</a>
              </li>
            ))}
          </ul>
        </section>

        <section id="faq" className="block narrow">
          <SplitReveal className="h2">Questions</SplitReveal>
          {FAQ.map(([q, a]) => (
            <details key={q}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </section>
      </main>

      <footer className="foot">Nodefield is a made-up company. Plans, prices and server data are samples, and nothing can be bought.</footer>
    </>
  )
}
