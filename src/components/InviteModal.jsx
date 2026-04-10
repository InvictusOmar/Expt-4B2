import React, { useState } from 'react'
import { ROLES } from '../data/users.js'
import styles from './InviteModal.module.css'

const DEFAULT_FORM = { first: '', last: '', email: '', dept: '', role: 'viewer' }

export default function InviteModal({ open, onClose, onInvite }) {
  const [form, setForm] = useState(DEFAULT_FORM)

  if (!open) return null

  const set = (key) => (e) => setForm(f => ({ ...f, [key]: e.target.value }))

  const handleSubmit = () => {
    if (!form.email.trim()) return
    onInvite({ ...form })
    setForm(DEFAULT_FORM)
    onClose()
  }

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onClose()
  }

  return (
    <div className={styles.overlay} onClick={handleOverlayClick}>
      <div className={styles.modal}>
        <h2 className={styles.title}>Invite New User</h2>
        <p className={styles.sub}>Send an invite link to add someone to your workspace.</p>

        <div className={styles.row}>
          <div className="form-group">
            <label className="form-label">First name</label>
            <input className="form-input" placeholder="Ada" value={form.first} onChange={set('first')} />
          </div>
          <div className="form-group">
            <label className="form-label">Last name</label>
            <input className="form-input" placeholder="Lovelace" value={form.last} onChange={set('last')} />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Email address</label>
          <input
            className="form-input"
            placeholder="ada@example.com"
            type="email"
            value={form.email}
            onChange={set('email')}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Department</label>
          <input className="form-input" placeholder="Engineering" value={form.dept} onChange={set('dept')} />
        </div>

        <div className="form-group">
          <label className="form-label">Role</label>
          <div className={styles.roleGrid}>
            {Object.entries(ROLES).map(([key, cfg]) => (
              <div
                key={key}
                className={`${styles.roleOption} ${form.role === key ? styles.roleSelected : ''}`}
                onClick={() => setForm(f => ({ ...f, role: key }))}
              >
                <span className={styles.roleIcon}>{cfg.icon}</span>
                <span>{cfg.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.footer}>
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSubmit}>
            Send Invite ↗
          </button>
        </div>
      </div>
    </div>
  )
}
