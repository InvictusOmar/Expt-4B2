import React from 'react'
import { NAV_ITEMS } from '../data/users.js'
import styles from './Sidebar.module.css'

export default function Sidebar({ activeNav, onNav }) {
  const sections = [
    { key: 'workspace',  label: 'Workspace'  },
    { key: 'management', label: 'Management' },
  ]

  return (
    <aside className={styles.sidebar}>
      {sections.map(sec => (
        <div className={styles.section} key={sec.key}>
          <div className={styles.sectionLabel}>{sec.label}</div>
          {NAV_ITEMS
            .filter(n => n.section === sec.key)
            .map(item => (
              <div
                key={item.id}
                className={`${styles.navItem} ${activeNav === item.id ? styles.active : ''}`}
                onClick={() => onNav(item.id)}
              >
                <span className={styles.navIcon}>{item.icon}</span>
                <span className={styles.navLabel}>{item.label}</span>
                {item.badge != null && (
                  <span
                    className={styles.navBadge}
                    style={item.badgeDanger ? { background: 'var(--accent3)' } : {}}
                  >
                    {item.badge}
                  </span>
                )}
              </div>
            ))}
        </div>
      ))}

      <div className={styles.footer}>
        <div className={styles.teamCard}>
          <strong>Team Nexus ✦</strong>
          <span>47 of 65 seats used</span>
          <div className={styles.capacityBar}>
            <div className={styles.capacityFill} style={{ width: '72%' }} />
          </div>
        </div>
      </div>
    </aside>
  )
}
