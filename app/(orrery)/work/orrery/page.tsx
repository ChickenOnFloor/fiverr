import { Stage } from '@/components/orrery/Stage'
import { SplitReveal } from '@/components/shared/SplitReveal'
import { Finishes } from '@/components/orrery/Finishes'
import { Reserve } from '@/components/orrery/Reserve'

const CHAPTERS = [
  {
    id: 'case', label: '01 — Case', title: 'Shaped to catch light',
    text: 'One continuous curve runs from the crystal to the back, so a highlight travels round it as your wrist turns.',
    side: 'left',
  },
  {
    id: 'anatomy', label: '02 — Anatomy', title: 'Nothing hidden',
    text: 'Crystal, hands, dial, movement, back. Keep scrolling and every layer settles into place again.',
    side: 'right',
  },
  {
    id: 'movement', label: '03 — Movement', title: 'Turn it over',
    text: 'A clear back shows the wheels working and the balance swinging, which is the part worth owning.',
    side: 'left',
  },
]

const SPECS = [
  ['Case diameter', '39 mm'],
  ['Thickness', '10.4 mm'],
  ['Crystal', 'Sapphire, front and back'],
  ['Movement', 'Hand-wound mechanical'],
  ['Power reserve', '48 hours'],
  ['Water resistance', '50 m'],
  ['Strap', 'Leather, 20 mm'],
]

export default function Home() {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <header className="fixed inset-x-0 top-0 z-30 flex items-center justify-between bg-gradient-to-b from-bg from-40% to-transparent px-[var(--gutter)] py-6">
        <a href="#main" className="font-display text-2xl">Orrery</a>
        <nav aria-label="Sections" className="flex gap-6 text-sm">
          <a className="link" href="#case">Craft</a>
          <a className="link" href="#finishes">Finishes</a>
          <a className="link" href="#specs">Details</a>
        </nav>
      </header>

      <Stage />
      <div className="grain" aria-hidden="true" />

      <main id="main" tabIndex={-1} className="relative z-10">
        <div id="story">
          <section className="panel">
            <p className="label">Orrery No.1</p>
            <h1 className="hero font-display">
              <span className="line"><span>Time,</span></span>
              <span className="line"><span><em>taken apart.</em></span></span>
            </h1>
            <p className="mt-6 max-w-sm text-muted">A hand-wound watch you can see all the way through. Scroll to open it.</p>
          </section>

          {CHAPTERS.map((c) => (
            <section key={c.id} id={c.id} className={`panel ${c.side === 'right' ? 'panel-right' : ''}`}>
              <div className="copy">
                <p className="label">{c.label}</p>
                <SplitReveal className="title font-display">{c.title}</SplitReveal>
                <p className="mt-5 text-muted">{c.text}</p>
              </div>
            </section>
          ))}
        </div>

        <section id="finishes" className="panel">
          <div className="copy">
            <p className="label">Finishes</p>
            <SplitReveal className="title font-display">Choose how it ages</SplitReveal>
            <Finishes />
          </div>
        </section>

        <section id="specs" className="min-h-svh bg-bg px-[var(--gutter)] py-[clamp(6rem,14vh,12rem)]">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="label">Details</p>
              <SplitReveal className="title font-display">The numbers</SplitReveal>
            </div>
            <dl className="md:col-span-7">
              {SPECS.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-6 border-t border-line py-5">
                  <dt className="text-muted">{k}</dt>
                  <dd className="text-right">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-[clamp(6rem,18vh,14rem)] text-center">
            <SplitReveal className="giant font-display">See it in person</SplitReveal>
            <Reserve />
          </div>

          <footer className="mt-24 border-t border-line pt-6 text-sm text-muted">
            Orrery is a made-up brand. This is a design demo, its specifications are invented and nothing is for sale.
          </footer>
        </section>
      </main>
    </>
  )
}
