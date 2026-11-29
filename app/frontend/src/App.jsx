
import React, { useEffect, useState } from 'react'
import {
  Droplets, ClipboardList, Activity, RefreshCw,
  Send, CheckCircle2, AlertTriangle
} from 'lucide-react'

const API = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'

const STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar',
  'Chhattisgarh', 'Goa', 'Gujarat', 'Haryana',
  'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala',
  'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya',
  'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan',
  'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Andaman and Nicobar Islands', 'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi', 'Jammu and Kashmir', 'Ladakh',
  'Lakshadweep', 'Puducherry'
]

const emptyForm = {
  citizenName: '',
  phone: '',
  state: '',
  city: '',
  address: '',
  description: ''
}

export default function App() {
  const [summary, setSummary] = useState({
    totalComplaints: 0,
    openComplaints: 0,
    inProgressComplaints: 0,
    resolvedComplaints: 0
  })
  const [complaints, setComplaints] = useState([])
  const [readings, setReadings] = useState([])
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const [form, setForm] = useState(emptyForm)

  async function load() {
    try {
      const [s, c, r] = await Promise.all([
        fetch(`${API}/api/dashboard/summary`),
        fetch(`${API}/api/complaints`),
        fetch(`${API}/api/water/readings`)
      ])
      if (!s.ok || !c.ok || !r.ok) throw new Error()
      setSummary(await s.json())
      setComplaints(await c.json())
      setReadings(await r.json())
      setMessage('')
    } catch {
      setMessage('Backend is not reachable. Start Docker Compose and refresh.')
    }
  }

  useEffect(() => { load() }, [])

  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function submit(e) {
    e.preventDefault()
    setBusy(true)
    setMessage('')

    try {
      const payload = {
        citizenName: form.citizenName,
        phone: form.phone,
        city: `${form.city}, ${form.state}`,
        address: form.address,
        description: form.description
      }

      const response = await fetch(`${API}/api/complaints`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })

      if (!response.ok) {
        const detail = await response.text()
        throw new Error(detail || 'Could not register complaint')
      }

      const created = await response.json()
      setMessage(`Complaint #${created.id} registered successfully.`)
      setForm(emptyForm)
      await load()
    } catch (err) {
      setMessage(err.message)
    } finally {
      setBusy(false)
    }
  }

  async function updateStatus(id, status) {
    try {
      const response = await fetch(
        `${API}/api/complaints/${id}/status?status=${status}`,
        { method: 'PATCH' }
      )
      if (!response.ok) throw new Error('Status update failed')
      await load()
    } catch (err) {
      setMessage(err.message)
    }
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark"><Droplets size={25} /></div>
          <div>
            <b>JALA MITRA</b>
            <small>SMART CITY WATER INTELLIGENCE</small>
          </div>
        </div>
        <div className="top-note">
          <span className="live-dot"></span> INDIA-WIDE DEMO
        </div>
      </header>

      <main>
        <section className="hero">
          <div>
            <p className="eyebrow">EVERY DROP MATTERS. EVERY CITY COUNTS.</p>
            <h1>Smarter water management<br /><em>starts with us.</em></h1>
            <p className="hero-copy">
              Report leaks, follow community water issues and view demo
              tank-level readings across India.
            </p>
          </div>
          <div className="hero-icon"><Droplets size={90} strokeWidth={1.2} /></div>
        </section>

        {message && <div className="notice"><AlertTriangle size={17} />{message}</div>}

        <section className="stats">
          <Stat icon={<ClipboardList />} label="Total complaints" value={summary.totalComplaints} />
          <Stat icon={<AlertTriangle />} label="Open" value={summary.openComplaints} />
          <Stat icon={<Activity />} label="In progress" value={summary.inProgressComplaints} />
          <Stat icon={<CheckCircle2 />} label="Resolved" value={summary.resolvedComplaints} />
        </section>

        <div className="content-grid">
          <section className="panel">
            <div className="section-heading">
              <div>
                <p className="eyebrow">CITIZEN SERVICES</p>
                <h2>Report a water leak</h2>
              </div>
              <span className="tag">NEW COMPLAINT</span>
            </div>

            <form onSubmit={submit} className="complaint-form">
              <label>
                Full name
                <input name="citizenName" value={form.citizenName}
                  onChange={change} required maxLength="100"
                  placeholder="Your name" />
              </label>

              <label>
                Phone number
                <input name="phone" value={form.phone}
                  onChange={change} required
                  pattern="[0-9+() -]{7,20}" placeholder="Contact number" />
              </label>

              <label>
                State / Union Territory
                <select name="state" value={form.state} onChange={change} required>
                  <option value="">Select State / UT</option>
                  {STATES.map(state => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
              </label>

              <label>
                City / Town / Village
                <input name="city" value={form.city}
                  onChange={change} required maxLength="60"
                  placeholder="Enter your city or village" />
              </label>

              <label className="full">
                Location / Complete address
                <input name="address" value={form.address}
                  onChange={change} required maxLength="250"
                  placeholder="Street, area, district or landmark" />
              </label>

              <label className="full">
                Describe the issue
                <textarea name="description" value={form.description}
                  onChange={change} required minLength="10" maxLength="1500"
                  placeholder="Describe where water is leaking and what you noticed..." />
              </label>

              <button className="primary full" disabled={busy}>
                {busy ? 'Submitting...' : 'Submit complaint'} <Send size={16} />
              </button>
            </form>
          </section>

          <section className="panel water-panel">
            <div className="section-heading">
              <div>
                <p className="eyebrow">WATER INTELLIGENCE</p>
                <h2>Community tank levels</h2>
              </div>
              <button className="icon-button" onClick={load} title="Refresh">
                <RefreshCw size={17} />
              </button>
            </div>
            <p className="muted small">
              Illustrative readings only — not live sensor data.
            </p>
            <div className="reading-list">
              {readings.map((r, i) => (
                <div className="reading" key={i}>
                  <div className="reading-top">
                    <div><b>{r.city}</b><small>{r.source}</small></div>
                    <strong>{r.levelPercent}%</strong>
                  </div>
                  <div className="meter">
                    <span style={{ width: `${r.levelPercent}%` }} />
                  </div>
                  <span className={`condition ${r.condition.toLowerCase()}`}>
                    {r.condition}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section className="panel complaints-panel">
          <div className="section-heading">
            <div>
              <p className="eyebrow">ADMIN VIEW</p>
              <h2>Complaint management</h2>
            </div>
            <button className="secondary" onClick={load}>
              <RefreshCw size={15} /> Refresh
            </button>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ID</th><th>Citizen</th><th>City / State</th>
                  <th>Issue</th><th>Status</th><th>Admin action</th>
                </tr>
              </thead>
              <tbody>
                {complaints.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="empty">
                      No complaints yet. Submit a demo complaint above.
                    </td>
                  </tr>
                ) : complaints.map(c => (
                  <tr key={c.id}>
                    <td>#{c.id}</td>
                    <td>{c.citizenName}<small>{c.phone}</small></td>
                    <td>{c.city}<small>{c.address}</small></td>
                    <td>{c.description}</td>
                    <td>
                      <span className={`status ${c.status.toLowerCase()}`}>
                        {c.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td>
                      <select value={c.status}
                        onChange={e => updateStatus(c.id, e.target.value)}>
                        <option value="OPEN">Open</option>
                        <option value="IN_PROGRESS">In progress</option>
                        <option value="RESOLVED">Resolved</option>
                        <option value="REJECTED">Rejected</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <footer>
          <span>JALA MITRA</span> · Smart City Water Intelligence Platform
          <span className="muted"> · Demo data</span>
        </footer>
      </main>
    </div>
  )
}

function Stat({ icon, label, value }) {
  return (
    <div className="stat">
      <div className="stat-icon">{icon}</div>
      <div><strong>{value}</strong><small>{label}</small></div>
    </div>
  )
}
