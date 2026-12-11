'use client'
import { useState } from 'react'

const PLANS = [
  { name: 'Solo', month: 9, blurb: 'For one person sending a few invoices.', has: ['20 invoices a month', 'Payment reminders', 'PDF export'] },
  { name: 'Studio', month: 19, blurb: 'For small teams that bill every week.', has: ['Unlimited invoices', 'Recurring billing', '5 team members'], featured: true },
  { name: 'Agency', month: 49, blurb: 'For businesses with many clients.', has: ['Everything in Studio', 'Client portal', 'Unlimited members'] },
]

export function Pricing() {
  const [yearly, setYearly] = useState(true)

  return (
    <>
      <div className="toggle" role="group" aria-label="Billing period">
        <button type="button" aria-pressed={!yearly} onClick={() => setYearly(false)}>Monthly</button>
        <button type="button" aria-pressed={yearly} onClick={() => setYearly(true)}>Yearly · 2 months free</button>
      </div>
      <ul className="plans">
        {PLANS.map((p) => (
          <li key={p.name} className={p.featured ? 'plan featured' : 'plan'}>
            <h3>{p.name}</h3>
            <p className="blurb">{p.blurb}</p>
            <p className="amount">
              ${yearly ? p.month * 10 : p.month}
              <span>/{yearly ? 'year' : 'month'}</span>
            </p>
            <ul>{p.has.map((h) => <li key={h}>{h}</li>)}</ul>
            <a href="#try" className="pill">Try {p.name}</a>
          </li>
        ))}
      </ul>
    </>
  )
}
