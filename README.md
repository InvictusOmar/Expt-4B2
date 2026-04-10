# NEXUS — User Management Dashboard

A dark, orbital-aesthetic user management UI built with React + Vite.

## Tech stack

- **React 18** — functional components, hooks
- **Vite 4** — lightning-fast dev server & build
- **CSS Modules** — scoped styles per component
- **No external UI libraries** — every component is hand-crafted

---

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server (http://localhost:5173)
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

---

## Project structure

```
nexus-user-mgmt/
├── index.html
├── vite.config.js
├── package.json
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx              # React entry point
    ├── App.jsx               # Root component + layout
    ├── App.module.css
    │
    ├── data/
    │   └── users.js          # Mock data, constants, helpers
    │
    ├── hooks/
    │   ├── useUsers.js       # All user state & mutations
    │   └── useToast.js       # Toast notification state
    │
    ├── components/
    │   ├── TopBar.jsx / .module.css
    │   ├── Sidebar.jsx / .module.css
    │   ├── StatsGrid.jsx / .module.css
    │   ├── UserTable.jsx / .module.css
    │   ├── UserPanel.jsx / .module.css   ← slide-in detail panel
    │   ├── InviteModal.jsx / .module.css ← invite new user modal
    │   ├── BulkActionBar.jsx / .module.css
    │   └── Toast.jsx / .module.css
    │
    └── styles/
        ├── global.css        # Resets, shared utility classes
        └── variables.css     # CSS custom properties (design tokens)
```

---

## Features

| Feature | Description |
|---|---|
| **User table** | Sortable, filterable list of all workspace members |
| **Live search** | Filters by name, email, or department in real time |
| **Status filters** | Active / Pending / Suspended + Role filters |
| **Multi-sort** | Cycle through Name, Email, Role, Activity, Joined |
| **Side panel** | Click any row to open a detailed user profile |
| **Sparkline chart** | Per-user activity visualization in the panel |
| **Invite modal** | Role-picker grid, invite by email |
| **Bulk actions** | Select many → Change Role / Suspend / Remove |
| **CSV export** | Downloads real CSV of all users |
| **Toast notifications** | Every action confirms with an animated toast |
| **Responsive** | Adapts to narrow screens |

---

## Customisation

### Swap mock data for a real API

In `src/hooks/useUsers.js`, replace `useState(INITIAL_USERS)` with a `useEffect` that fetches from your API:

```js
useEffect(() => {
  fetch('/api/users')
    .then(r => r.json())
    .then(setUsers)
}, [])
```

### Change the colour palette

All design tokens live in `src/styles/variables.css`. Edit the `:root` block to reskin the entire app.

### Add new nav sections

Add entries to the `NAV_ITEMS` array in `src/data/users.js`. The sidebar renders them automatically.
