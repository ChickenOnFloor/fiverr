'use client'
import { useState } from 'react'

type Line = { id: number; what: string; qty: number; rate: number }

const money = (n: number) => `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
const positive = (v: string) => Math.max(0, Number(v) || 0)

/* A working invoice: edit on the left, watch the paper update on the right. */
export function InvoiceBuilder() {
  const [client, setClient] = useState('Acme Studio')
  const [tax, setTax] = useState(8)
  const [lines, setLines] = useState<Line[]>([
    { id: 1, what: 'Website design', qty: 1, rate: 900 },
    { id: 2, what: 'Product photos', qty: 12, rate: 25 },
  ])

  const subtotal = lines.reduce((n, l) => n + l.qty * l.rate, 0)
  const taxed = (subtotal * tax) / 100
  const edit = (id: number, patch: Partial<Line>) => setLines((ls) => ls.map((l) => (l.id === id ? { ...l, ...patch } : l)))

  return (
    <div className="builder">
      <form className="form" onSubmit={(e) => e.preventDefault()}>
        <label className="field">
          <span>Bill to</span>
          <input value={client} onChange={(e) => setClient(e.target.value)} />
        </label>
        <fieldset>
          <legend>Items</legend>
          {lines.map((l, i) => (
            <div key={l.id} className="line-row">
              <input aria-label={`Item ${i + 1} description`} value={l.what} onChange={(e) => edit(l.id, { what: e.target.value })} />
              <input aria-label={`Item ${i + 1} quantity`} type="number" min="0" value={l.qty} onChange={(e) => edit(l.id, { qty: positive(e.target.value) })} />
              <input aria-label={`Item ${i + 1} price`} type="number" min="0" value={l.rate} onChange={(e) => edit(l.id, { rate: positive(e.target.value) })} />
              <button type="button" aria-label={`Remove item ${i + 1}`} onClick={() => setLines((ls) => ls.filter((x) => x.id !== l.id))}>✕</button>
            </div>
          ))}
          <button type="button" className="add-line" onClick={() => setLines((ls) => [...ls, { id: Math.max(0, ...ls.map((x) => x.id)) + 1, what: '', qty: 1, rate: 0 }])}>
            + Add item
          </button>
        </fieldset>
        <label className="field">
          <span>Tax: {tax}%</span>
          <input type="range" min="0" max="25" value={tax} onChange={(e) => setTax(Number(e.target.value))} />
        </label>
      </form>

      <div className="paper" aria-live="polite">
        <div className="flex items-start justify-between">
          <p className="paper-title">Invoice</p>
          <p className="stamp">Draft</p>
        </div>
        <p className="mt-4 text-sm opacity-60">Bill to</p>
        <p className="font-semibold">{client || '—'}</p>
        <table>
          <thead>
            <tr><th>Item</th><th>Qty</th><th>Amount</th></tr>
          </thead>
          <tbody>
            {lines.map((l) => (
              <tr key={l.id}><td>{l.what || '—'}</td><td>{l.qty}</td><td>{money(l.qty * l.rate)}</td></tr>
            ))}
          </tbody>
        </table>
        <dl>
          <div><dt>Subtotal</dt><dd>{money(subtotal)}</dd></div>
          <div><dt>Tax</dt><dd>{money(taxed)}</dd></div>
          <div className="total"><dt>Total due</dt><dd>{money(subtotal + taxed)}</dd></div>
        </dl>
      </div>
    </div>
  )
}
