'use client'
import { useState } from 'react'

export function TrialForm() {
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({})
  const [done, setDone] = useState('')

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name')).trim()
    const email = String(data.get('email')).trim()
    const found = {
      name: name ? undefined : 'Tell us your name.',
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? undefined : 'Enter an email like you@example.com.',
    }
    setErrors(found)
    // Demo only: nothing leaves the browser.
    setDone(found.name || found.email ? '' : `Nice one, ${name}. This is a demo, so nothing was sent.`)
  }

  return (
    <form className="trial" onSubmit={submit} noValidate>
      <label>
        <span>Name</span>
        <input name="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby="name-error" />
        <em id="name-error">{errors.name}</em>
      </label>
      <label>
        <span>Email</span>
        <input name="email" type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby="email-error" />
        <em id="email-error">{errors.email}</em>
      </label>
      <label>
        <span>Goal</span>
        <select name="goal">
          <option>Get stronger</option>
          <option>Get fitter</option>
          <option>Move without pain</option>
        </select>
      </label>
      <button type="submit" className="go">Claim my free class</button>
      <p className="done" role="status">{done}</p>
    </form>
  )
}
