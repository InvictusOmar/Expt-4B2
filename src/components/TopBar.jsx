import React from 'react'
import styles from './TopBar.module.css'

export default function TopBar({ search, onSearch }) {
  return (
    <header className={styles.topbar}>
      <div className={styles.logo}>
        <div className={styles.logoIcon}>⬡</div>
        NEXUS
      </div>

      <div className={styles.actions}>
        <div className={styles.searchWrap}>
          <span className={styles.searchIcon}>⌕</span>
          <input
            className={styles.searchInput}
            placeholder="Search users…"
            value={search}
            onChange={e => onSearch(e.target.value)}
          />
        </div>

        <button className={styles.notifBtn} title="Notifications">
          🔔
          <span className={styles.notifDot} />
        </button>

        <div className={styles.avatarTop} title="Your profile">
          AD
        </div>
      </div>
    </header>
  )
}
