// Written by ScrollTrigger and UI, read inside useFrame. No React re-renders.
export const FLAVORS = [
  { id: 'strawberry', name: 'Strawberry cloud', sponge: '#f6cf8e', cream: '#fff3e2', frosting: '#f27d9d', note: 'Vanilla sponge, whipped cream, strawberry buttercream.' },
  { id: 'chocolate', name: 'Midnight cocoa', sponge: '#6b3b2a', cream: '#c99270', frosting: '#4a2418', note: 'Cocoa sponge, salted caramel cream, dark chocolate drip.' },
  { id: 'pistachio', name: 'Pistachio garden', sponge: '#e9d79a', cream: '#fbf5de', frosting: '#a9c47c', note: 'Almond sponge, vanilla cream, pistachio buttercream.' },
]

export const stage = {
  story: 0, // 0..1 across hero + two chapters
  flavors: 0, // 0..1 as the flavor section arrives
  flavor: FLAVORS[0],
}
