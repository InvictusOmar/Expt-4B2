import React from 'react'
import styles from './BulkActionBar.module.css'

const ROLES = ['owner', 'admin', 'editor', 'viewer']

export default function BulkActionBar({ count, onChangeRole, onSuspend, onRemove, onClear }) {
  return (
    <div className={`${styles.bar} ${count > 0 ? styles.visible : ''}`} role="toolbar" aria-label="Bulk actions">
      <span className={styles.count}>{count}</span>
      <span className={styles.label}>selected</span>

      <div className={styles.divider} />

      <div className={styles.roleMenu}>
        <button className="btn btn-ghost" style={{ padding: '6px 12px', fontSize: 12 }}>
          Change Role ▾
        </button>
        <div className={styles.roleDropdown}>
          {ROLES.map(r => (
            <div key={r} className={styles.roleItem} onClick={() => onChangeRole(r)}>
              {r}
            </div>
          ))}
        </div>
      </div>

      <button
        className="btn btn-ghost"
        style={{ padding: '6px 12px', fontSize: 12 }}
        onClick={onSuspend}
      >
        Suspend
      </button>

      <button
        className="btn btn-ghost"
        style={{ padding: '6px 12px', fontSize: 12, color: 'var(--accent3)' }}
        onClick={onRemove}
      >
        Remove
      </button>

      <div className={styles.divider} />

      <button
        className="btn btn-ghost"
        style={{ padding: '6px 12px', fontSize: 12 }}
        onClick={onClear}
      >
        ✕ Clear
      </button>
    </div>
  )
}
