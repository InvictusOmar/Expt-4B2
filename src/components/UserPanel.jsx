import React, { useMemo } from 'react'
import { getInitials, getAvatarClass, ROLES } from '../data/users.js'
import styles from './UserPanel.module.css'

export default function UserPanel({ user, onClose, onUpdate, onRemove, showToast }) {
  const bars = useMemo(
    () => Array.from({ length: 12 }, () => Math.round(20 + Math.random() * 60)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [user?.id]
  )

  if (!user) return null

  const handleSuspend = () => {
    onUpdate(user.id, { status: 'suspended', online: 'offline' })
    showToast(`${user.first} has been suspended`)
    onClose()
  }

  const handleActivate = () => {
    onUpdate(user.id, { status: 'active' })
    showToast(`${user.first} reactivated`)
    onClose()
  }

  const handleResetPw = () => showToast('Password reset email sent!')
  const handleImpersonate = () => showToast(`Viewing workspace as ${user.first}…`)

  return (
    <aside className={`${styles.panel} ${user ? styles.open : ''}`}>
      <button className={styles.close} onClick={onClose} title="Close">✕</button>

      <div className={`${styles.avatar} ${getAvatarClass(user.id)}`}>
        {getInitials(user.first, user.last)}
      </div>

      <h2 className={styles.name}>{user.first} {user.last}</h2>

      <div className={styles.roleRow}>
        <span className={`badge badge-${user.role}`}>
          {ROLES[user.role]?.icon} {user.role}
        </span>
        <span className="status-badge">
          <span className={`status-dot dot-${user.status}`} />
          {user.status}
        </span>
      </div>

      {/* Contact */}
      <section className={styles.section}>
        <div className={styles.sectionTitle}>Contact</div>
        <div className={styles.field}>
          <span className={styles.fieldLabel}>Email</span>
          <span className={styles.fieldVal}>{user.email}</span>
        </div>
        <div className={styles.field}>
          <span className={styles.fieldLabel}>Department</span>
          <span className={styles.fieldVal}>{user.dept}</span>
        </div>
        <div className={styles.field}>
          <span className={styles.fieldLabel}>Member since</span>
          <span className={styles.fieldVal}>{user.joined}</span>
        </div>
        <div className={styles.field}>
          <span className={styles.fieldLabel}>Presence</span>
          <span className={styles.fieldVal} style={{ textTransform: 'capitalize' }}>{user.online}</span>
        </div>
      </section>

      {/* Activity sparkline */}
      <section className={styles.section}>
        <div className={styles.sectionTitle}>Activity — last 12 weeks</div>
        <div className={styles.sparkline}>
          {bars.map((h, i) => (
            <div key={i} className={styles.sparkBar} style={{ height: `${h}px` }} />
          ))}
        </div>
      </section>

      {/* Engagement */}
      <section className={styles.section}>
        <div className={styles.sectionTitle}>Engagement score</div>
        <div className="activity-bar-wrap" style={{ marginTop: 6 }}>
          <div className="activity-bar" style={{ height: 6 }}>
            <div className="activity-fill" style={{ width: `${user.activity}%` }} />
          </div>
          <span className="activity-pct">{user.activity}%</span>
        </div>
      </section>

      {/* Actions */}
      <section className={styles.actions}>
        <button className={styles.actionBtn} onClick={handleResetPw}>
          🔑 Reset Password
        </button>
        <button className={styles.actionBtn} onClick={handleImpersonate}>
          👁 View as User
        </button>
        {user.status === 'suspended' ? (
          <button className={styles.actionBtn} onClick={handleActivate}>
            ✓ Reactivate User
          </button>
        ) : (
          <button className={`${styles.actionBtn} ${styles.danger}`} onClick={handleSuspend}>
            ⊘ Suspend User
          </button>
        )}
        <button
          className={`${styles.actionBtn} ${styles.danger}`}
          onClick={() => { onRemove(user.id); onClose() }}
        >
          🗑 Remove from Workspace
        </button>
      </section>
    </aside>
  )
}
