import { useState } from 'react'
import type { Bootstrap } from '../../shared/types'
import { Icon } from '../components/icons'
import { Button, Chip, Field, Notice, Panel } from '../components/ui'
import { useApp } from '../context'
import { api, formatDate } from '../lib'

export function SettingsView({ data }: { data: Bootstrap }) {
  const { session, refresh, setError, navigate } = useApp()
  const [name, setName] = useState(data.dashboard.profile.displayName)
  const [goal, setGoal] = useState(data.plan.weeklyGoal)
  const [busy, setBusy] = useState(false)
  const [saved, setSaved] = useState(false)

  async function save() {
    setBusy(true)
    setError('')
    setSaved(false)
    try {
      await api('/api/profile', { method: 'PUT', json: { displayName: name, weeklyGoal: goal } })
      await refresh(true)
      setSaved(true)
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Could not save your profile.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="stack">
      <header className="page-head">
        <div>
          <span className="eyebrow">Account</span>
          <h1>Settings</h1>
          <p>Your training preferences, data controls and the boundaries of this programme.</p>
        </div>
      </header>

      <div className="dash-grid">
        <Panel eyebrow="Profile" title="Identity">
          <Field label="Display name" hint="Shown only to you.">
            <input
              type="text"
              maxLength={80}
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </Field>
          <Field label="Weekly training goal" hint="Scheduled days per week. The default split uses 5.">
            <input
              type="number"
              min={1}
              max={7}
              value={goal}
              onChange={(event) => setGoal(Math.max(1, Math.min(7, Number(event.target.value) || 1)))}
            />
          </Field>
          <div className="row">
            <Button variant="primary" onClick={() => void save()} loading={busy}>
              Save changes
            </Button>
            <Button variant="quiet" icon="calendar" onClick={() => navigate('/calendar')}>
              Weekly schedule
            </Button>
          </div>
          {saved && <Notice tone="success">Settings saved.</Notice>}
          <p className="fine-print">
            Member since {formatDate(data.dashboard.profile.createdAt, 'long')} · Account ID{' '}
            <span className="mono">{data.dashboard.profile.sub.slice(0, 12)}…</span>
          </p>
        </Panel>

        <Panel eyebrow="Data" title="Own your record">
          <p className="muted">
            Every workout, set, rating, journal entry and measurement lives in your account’s own
            database rows. Export a complete JSON backup at any time.
          </p>
          <div className="row">
            <a className="btn btn--outline btn--md" href="/api/export" download>
              <Icon name="download" size={17} />
              <span>Export all data</span>
            </a>
            <Button variant="quiet" icon="lock" onClick={() => navigate('/journal')}>
              Journal & measurements
            </Button>
          </div>
          <Notice tone="info" title="Storage">
            Data is stored in the app’s private D1 database, scoped by your account ID. The free
            Cloudflare D1 tier covers roughly 5 GB of storage and millions of reads per day — far beyond
            a personal training log. No paid service is required.
          </Notice>
          <p className="fine-print">
            Backups: use Export regularly and keep the file somewhere you control. Deleting your
            account’s site project removes its database.
          </p>
        </Panel>
      </div>

      <div className="dash-grid">
        <Panel eyebrow="Account" title="Access">
          {session?.mode === 'local' ? (
            <>
              <Chip tone="accent">Local preview identity</Chip>
              <p className="muted">
                This loopback development session uses one clearly labelled preview identity. Published
                builds require Sign in with Freebuff, and no hosted data is anonymous.
              </p>
            </>
          ) : session?.user ? (
            <>
              <p className="muted">
                Signed in as{' '}
                <strong>{session.user.name || session.user.email || session.user.sub}</strong>. Private
                routes authenticate every request and reject cross-origin writes.
              </p>
              <form method="post" action="/auth/freebuff/signout">
                <Button type="submit" variant="outline" icon="signout">
                  Sign out
                </Button>
              </form>
            </>
          ) : (
            <p className="muted">Not signed in.</p>
          )}
        </Panel>

        <Panel eyebrow="Safety" title="Train responsibly">
          <ul className="guidance-list">
            <li>Progress only when three clean sessions agree — not after a single good day.</li>
            <li>Never train through sharp pain, joint swelling or dizziness.</li>
            <li>Handstands and advanced skills require a safe exit and clear space.</li>
            <li>Optional equipment is never required for any level, milestone or badge.</li>
            <li>Recovery ratings are self-reported, not medical assessments.</li>
          </ul>
          <Notice tone="warn" title="Not medical advice">
            Solo Leveling is a training and journaling tool. It cannot diagnose injuries or replace a
            physiotherapist, doctor or qualified coach. If something hurts persistently, stop and seek
            professional advice.
          </Notice>
        </Panel>
      </div>

      <Panel eyebrow="About" title="Solo Leveling">
        <p className="muted max-copy">
          A long-term personal fitness platform built around five connected pathways: upper-body
          development, lower-body strength, core control, calisthenics skills, and mobility & posture.
          The original five-day home programme is always available as the starting point, and every
          progression step is earned through measured, repeated, well-rated work.
        </p>
        <div className="about-tags">
          <Chip tone="muted">No gym equipment required</Chip>
          <Chip tone="muted">Server-side XP, no duplicate farming</Chip>
          <Chip tone="muted">Per-account data isolation</Chip>
          <Chip tone="muted">Conservative progression engine</Chip>
        </div>
      </Panel>
    </div>
  )
}
