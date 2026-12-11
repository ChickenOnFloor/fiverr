/* eslint-disable @next/next/no-img-element */
import { Cakes } from '@/components/mehran/Cakes'
import { Flavours } from '@/components/mehran/Flavours'
import { Hero } from '@/components/mehran/Hero'
import { Menu, Photo, Price } from '@/components/mehran/Menu'
import { SplitReveal } from '@/components/shared/SplitReveal'
import { find, MENU, SHOP } from '@/lib/mehran'

const LEGENDS = [
  { id: 'specials:Special Falooda', urdu: 'فالودہ' },
  { id: 'specials:Kulfi Malai Falooda', urdu: 'قلفی' },
  { id: 'specials:Mehran Special (Signature)', urdu: 'خاص' },
]

const deals = MENU.find((c) => c.id === 'deals')!.items.slice(0, 4)
const SIZES = ['1 L', '2.5 L', '3 × 1 L', '10 L']
const TICKER = ['Falooda', 'Kulfi', 'Gelato', 'Waffles', 'Cold Plate', 'Shakes', 'Boba', 'Ice Cream Cakes']

export default function Home() {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <header className="header">
        <a href="#main" className="logo">
          <img src={SHOP.logo} alt="Mehran Ice Cream, home" width={600} height={600} />
        </a>
        <nav aria-label="Sections">
          <a href="#flavours">Flavours</a>
          <a href="#legends">Legends</a>
          <a href="#cakes">Cakes</a>
          <a href="#menu">Menu</a>
        </nav>
        <span />
      </header>

      <main id="main" tabIndex={-1}>
        <Hero />

        <div className="ticker" aria-hidden="true">
          <div>
            {[0, 1].map((half) => (
              <span key={half}>
                {TICKER.map((t) => <b key={t}>{t}<i>✦</i></b>)}
              </span>
            ))}
          </div>
        </div>

        <Flavours />

        <section id="legends" className="section">
          <p className="label">House legends</p>
          <SplitReveal className="title">The ones people <em>come back for</em></SplitReveal>
          <ol className="legends">
            {LEGENDS.map((l, i) => {
              const item = find(l.id)
              return (
                <li key={l.id}>
                  <div className="legend-photo">
                    <Photo item={item} />
                    <span className="urdu" lang="ur" dir="rtl">{l.urdu}</span>
                  </div>
                  <div className="legend-text">
                    <span className="num" aria-hidden="true">0{i + 1}</span>
                    <h3>{item.name.replace(' (Signature)', '')}</h3>
                    <p>{item.note}</p>
                    <div className="mt-5 flex flex-wrap items-center gap-4">
                      <Price item={item} />
                    </div>
                  </div>
                </li>
              )
            })}
          </ol>
        </section>

        <section className="section deals" aria-labelledby="deals-title">
          <p className="label">Bucket deals</p>
          <h2 id="deals-title" className="title">Feed the <em>whole house</em></h2>
          <ul className="tickets">
            {deals.map((d, i) => (
              <li key={d.id} className="ticket">
                <p className="size">{SIZES[i]}</p>
                <p className="ticket-note">{d.note}</p>
                <div className="tear" />
                <Price item={d} />
              </li>
            ))}
          </ul>
        </section>

        <Cakes />

        <section id="menu" className="section">
          <p className="label">Everything</p>
          <SplitReveal className="title">The whole <em>counter</em></SplitReveal>
          <Menu />
        </section>

        <footer id="visit" className="footer">
          <p className="urdu footer-urdu" lang="ur" dir="rtl">آئیے، کچھ میٹھا ہو جائے</p>
          <SplitReveal className="giant">Come hungry</SplitReveal>
          <p className="disclaimer">
            Design concept, not the official Mehran Ice Cream website. Name, logo, photos and prices belong to Mehran Ice Cream and were taken from mehranicecream.com.
          </p>
        </footer>
      </main>
    </>
  )
}
