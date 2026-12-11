'use client'
import { useState } from 'react'

const TABS = ['Overview', 'Settings', 'Backups']
const SWITCHES = [
  { id: 'restart', label: 'Restart if it crashes', on: true },
  { id: 'backup', label: 'Nightly backup', on: true },
  { id: 'allow', label: 'Allow list only', on: false },
]

/* A working mock of the control panel. State stays in the browser. */
export function Panel() {
  const [tab, setTab] = useState('Overview')
  const [running, setRunning] = useState(true)
  const [slots, setSlots] = useState(24)
  const [on, setOn] = useState<Record<string, boolean>>(() => Object.fromEntries(SWITCHES.map((s) => [s.id, s.on])))
  const [backups, setBackups] = useState(['Yesterday, 03:00', 'Monday, 03:00'])

  return (
    <div className="panel">
      <div className="panel-head">
        <p><span className="light" data-on={running || undefined} /> skyblock · {running ? 'online' : 'stopped'}</p>
        <button type="button" onClick={() => setRunning((r) => !r)}>{running ? 'Stop' : 'Start'}</button>
      </div>
      <div className="panel-tabs" role="group" aria-label="Panel section">
        {TABS.map((t) => <button key={t} type="button" aria-pressed={t === tab} onClick={() => setTab(t)}>{t}</button>)}
      </div>

      {tab === 'Overview' && (
        <div className="panel-body">
          {[['CPU', 38], ['Memory', 61], ['Disk', 22]].map(([name, value]) => (
            <div key={name} className="meter">
              <span>{name}</span>
              <div><i style={{ width: `${running ? value : 0}%` }} /></div>
              <span>{running ? value : 0}%</span>
            </div>
          ))}
        </div>
      )}

      {tab === 'Settings' && (
        <div className="panel-body">
          <label className="slider">
            <span>Player slots: <b>{slots}</b></span>
            <input type="range" min="4" max="100" value={slots} onChange={(e) => setSlots(Number(e.target.value))} />
          </label>
          {SWITCHES.map((s) => (
            <button key={s.id} type="button" role="switch" aria-checked={on[s.id]} className="switch" onClick={() => setOn((v) => ({ ...v, [s.id]: !v[s.id] }))}>
              {s.label}
              <i />
            </button>
          ))}
        </div>
      )}

      {tab === 'Backups' && (
        <div className="panel-body">
          <button type="button" className="make" onClick={() => setBackups((b) => ['Just now', ...b.filter((x) => x !== 'Just now')])}>Back up now</button>
          <ul>{backups.map((b) => <li key={b}>{b}<span>1.4 GB</span></li>)}</ul>
        </div>
      )}
    </div>
  )
}
