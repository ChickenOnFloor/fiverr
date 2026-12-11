import { Stage } from '@/components/frosty/Stage'
import { SplitReveal } from '@/components/shared/SplitReveal'
import { Magnetic } from '@/components/shared/Magnetic'
import { Flavors } from '@/components/frosty/Flavors'
import { Shop } from '@/components/frosty/Shop'

export default function Home() {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <header className="fixed inset-x-0 top-0 z-30 flex items-center justify-between bg-gradient-to-b from-bg from-40% to-transparent px-[var(--gutter)] py-5">
        <a href="#main" className="font-display text-3xl italic text-berry">Frosty</a>
        <nav aria-label="Sections" className="flex gap-6 text-sm font-bold">
          <a className="link" href="#layers">Layers</a>
          <a className="link" href="#flavors">Flavors</a>
          <a className="link" href="#shop">Shop</a>
        </nav>
      </header>

      <Stage />

      <main id="main" tabIndex={-1} className="relative z-10">
        <div id="story">
          <section className="panel">
            <p className="label">Frosty cake shop</p>
            <h1 className="hero font-display">
              <span className="line"><span>Cake worth</span></span>
              <span className="line"><span><em>slowing down</em></span></span>
              <span className="line"><span>for.</span></span>
            </h1>
            <p className="mt-6 max-w-sm text-muted">Soft sponge, real cream and far too many strawberries.</p>
            <div className="mt-8">
              <Magnetic><a href="#shop" className="cta">Fill a box</a></Magnetic>
            </div>
          </section>

          <section id="layers" className="panel panel-right">
            <div className="copy">
              <p className="label">Layer by layer</p>
              <SplitReveal className="title font-display">Nothing but the good stuff</SplitReveal>
              <p className="mt-5 text-muted">Three sponges, two layers of cream, one glossy coat on top. Scroll on and it stacks itself back together.</p>
            </div>
          </section>

          <section className="panel">
            <div className="copy">
              <p className="label">On top</p>
              <SplitReveal className="title font-display">Finished by hand</SplitReveal>
              <p className="mt-5 text-muted">Piped swirls, whole strawberries, a scatter of sprinkles and one candle, because why wait for a birthday.</p>
            </div>
          </section>
        </div>

        <section id="flavors" className="panel">
          <div className="copy">
            <p className="label">Flavors</p>
            <SplitReveal className="title font-display">Pick your mood</SplitReveal>
            <Flavors />
          </div>
        </section>

        <section id="shop" className="min-h-svh bg-bg px-[var(--gutter)] py-[clamp(6rem,14vh,10rem)]">
          <p className="label">The counter</p>
          <SplitReveal className="title font-display">Take some home</SplitReveal>
          <Shop />
          <footer className="mt-20 border-t border-line pt-6 text-sm text-muted">
            Frosty is a made-up shop. This is a design sample: the menu and prices are invented and nothing can be bought.
          </footer>
        </section>
      </main>
    </>
  )
}
