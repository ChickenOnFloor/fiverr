import { InvoiceBuilder } from '@/components/tidebill/InvoiceBuilder'
import { Pricing } from '@/components/tidebill/Pricing'
import { Tilt } from '@/components/tidebill/Tilt'
import { SplitReveal } from '@/components/shared/SplitReveal'

const BARS = [38, 52, 45, 70, 61, 84, 76, 96]
const ROWS = [
  ['Acme Studio', 'INV-041', '$1,296.00', 'Paid'],
  ['Blue Kite Co.', 'INV-040', '$420.00', 'Sent'],
  ['Marlow & Sons', 'INV-039', '$2,150.00', 'Paid'],
  ['Pine Café', 'INV-038', '$310.00', 'Overdue'],
]
const FAQ = [
  ['Can I use my own logo and colors?', 'Yes. Every invoice and reminder can carry your brand.'],
  ['What happens when an invoice is late?', 'You choose the schedule, and polite reminders go out on it until the invoice is paid.'],
  ['Can I leave whenever I like?', 'Yes. Export your invoices and cancel from settings.'],
]

export default function Tidebill() {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <header className="top">
        <a href="#main" className="brand">≋ Tidebill</a>
        <nav aria-label="Sections">
          <a href="#try">Try it</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">Questions</a>
        </nav>
        <a href="#pricing" className="pill">Start free</a>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero">
          <p className="eyebrow">Invoicing for people who would rather be working</p>
          <h1>Send it. <em>Get paid.</em></h1>
          <p className="sub">Make a clean invoice in under a minute and let Tidebill do the chasing.</p>
          <div className="actions">
            <a href="#try" className="pill dark">Build an invoice</a>
            <a href="#pricing" className="pill line">See pricing</a>
          </div>
          <Tilt>
            <div className="dash" role="img" aria-label="Tidebill dashboard showing income and recent invoices">
              <aside>
                <b>≋</b>
                <span className="on">Overview</span><span>Invoices</span><span>Clients</span><span>Reports</span>
              </aside>
              <div className="dash-main">
                <div className="stats">
                  <div><small>Collected this month</small><strong>$8,420</strong></div>
                  <div><small>Waiting</small><strong>$1,310</strong></div>
                  <div className="lime"><small>Average days to pay</small><strong>6</strong></div>
                </div>
                <div className="bars">{BARS.map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
                <ul>
                  {ROWS.map(([who, no, sum, state]) => (
                    <li key={no}><span>{who}</span><span className="dim">{no}</span><span>{sum}</span><em data-state={state}>{state}</em></li>
                  ))}
                </ul>
              </div>
            </div>
          </Tilt>
        </section>

        <section id="try" className="band">
          <p className="eyebrow">Try it here</p>
          <SplitReveal className="h2">This one actually works</SplitReveal>
          <InvoiceBuilder />
        </section>

        <section id="pricing" className="block">
          <p className="eyebrow">Pricing</p>
          <SplitReveal className="h2">Pick a plan, keep your money</SplitReveal>
          <Pricing />
        </section>

        <section id="faq" className="block narrow">
          <SplitReveal className="h2">Fair questions</SplitReveal>
          {FAQ.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </section>
      </main>

      <footer className="foot">
        <p className="brand">≋ Tidebill</p>
        <p>Tidebill is a made-up product. Its figures, prices and clients are sample data.</p>
      </footer>
    </>
  )
}
