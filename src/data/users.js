// ─── Mock user data ───────────────────────────────────────────────
export const INITIAL_USERS = [
  { id: 1,  first: 'Priya',   last: 'Sharma',   email: 'priya.sharma@nexus.io',  role: 'owner',  status: 'active',    joined: 'Jan 2023', activity: 92, online: 'online',  dept: 'Engineering' },
  { id: 2,  first: 'Marcus',  last: 'Webb',     email: 'marcus.webb@nexus.io',   role: 'admin',  status: 'active',    joined: 'Feb 2023', activity: 78, online: 'online',  dept: 'Product' },
  { id: 3,  first: 'Yuki',    last: 'Tanaka',   email: 'yuki.t@nexus.io',        role: 'admin',  status: 'active',    joined: 'Mar 2023', activity: 85, online: 'away',    dept: 'Design' },
  { id: 4,  first: 'Arjun',   last: 'Nair',     email: 'arjun.n@nexus.io',       role: 'editor', status: 'active',    joined: 'Apr 2023', activity: 60, online: 'online',  dept: 'Engineering' },
  { id: 5,  first: 'Sofia',   last: 'Herrera',  email: 'sofia.h@nexus.io',       role: 'editor', status: 'active',    joined: 'May 2023', activity: 45, online: 'away',    dept: 'Marketing' },
  { id: 6,  first: 'Ethan',   last: 'Cross',    email: 'ethan.c@nexus.io',       role: 'viewer', status: 'pending',   joined: 'Jun 2023', activity: 12, online: 'offline', dept: 'Sales' },
  { id: 7,  first: 'Amara',   last: 'Osei',     email: 'amara.o@nexus.io',       role: 'editor', status: 'active',    joined: 'Jun 2023', activity: 71, online: 'online',  dept: 'Design' },
  { id: 8,  first: 'Liam',    last: 'Park',     email: 'liam.p@nexus.io',        role: 'viewer', status: 'suspended', joined: 'Jul 2023', activity: 5,  online: 'offline', dept: 'Support' },
  { id: 9,  first: 'Nina',    last: 'Kovacs',   email: 'nina.k@nexus.io',        role: 'admin',  status: 'active',    joined: 'Aug 2023', activity: 89, online: 'online',  dept: 'Engineering' },
  { id: 10, first: 'Tariq',   last: 'Hassan',   email: 'tariq.h@nexus.io',       role: 'viewer', status: 'active',    joined: 'Sep 2023', activity: 33, online: 'away',    dept: 'Sales' },
  { id: 11, first: 'Isabel',  last: 'Cruz',     email: 'isabel.c@nexus.io',      role: 'editor', status: 'active',    joined: 'Oct 2023', activity: 55, online: 'online',  dept: 'Marketing' },
  { id: 12, first: 'Kenji',   last: 'Mori',     email: 'kenji.m@nexus.io',       role: 'viewer', status: 'pending',   joined: 'Nov 2023', activity: 8,  online: 'offline', dept: 'Sales' },
  { id: 13, first: 'Fatima',  last: 'Al-Amin',  email: 'fatima.a@nexus.io',      role: 'admin',  status: 'active',    joined: 'Nov 2023', activity: 80, online: 'online',  dept: 'Product' },
  { id: 14, first: 'Devon',   last: 'Miles',    email: 'devon.m@nexus.io',       role: 'editor', status: 'suspended', joined: 'Dec 2023', activity: 3,  online: 'offline', dept: 'Support' },
  { id: 15, first: 'Chloe',   last: 'Dupont',   email: 'chloe.d@nexus.io',       role: 'viewer', status: 'active',    joined: 'Jan 2024', activity: 41, online: 'away',    dept: 'Design' },
];

// ─── Role config ──────────────────────────────────────────────────
export const ROLES = {
  owner:  { label: 'Owner',  icon: '👑', color: 'owner'  },
  admin:  { label: 'Admin',  icon: '🛡️', color: 'admin'  },
  editor: { label: 'Editor', icon: '✏️', color: 'editor' },
  viewer: { label: 'Viewer', icon: '👁️', color: 'viewer' },
};

// ─── Nav items ────────────────────────────────────────────────────
export const NAV_ITEMS = [
  { id: 'users',       label: 'Users',              icon: '👥', badge: 47,  section: 'workspace' },
  { id: 'roles',       label: 'Roles & Permissions', icon: '🛡️', badge: null, section: 'workspace' },
  { id: 'teams',       label: 'Teams',              icon: '🏢', badge: 6,   section: 'workspace' },
  { id: 'logs',        label: 'Activity Logs',      icon: '📊', badge: null, section: 'management' },
  { id: 'apikeys',     label: 'API Keys',            icon: '🔑', badge: null, section: 'management' },
  { id: 'invitations', label: 'Invitations',         icon: '📧', badge: 3,   section: 'management', badgeDanger: true },
  { id: 'settings',    label: 'Settings',            icon: '⚙️', badge: null, section: 'management' },
];

// ─── Sort options ─────────────────────────────────────────────────
export const SORT_MODES = ['Name', 'Email', 'Role', 'Activity', 'Joined'];

// ─── Filter pills ─────────────────────────────────────────────────
export const STATUS_FILTERS = [
  { value: 'all',       label: 'All Users'  },
  { value: 'active',    label: 'Active'     },
  { value: 'pending',   label: 'Pending'    },
  { value: 'suspended', label: 'Suspended'  },
];

export const ROLE_FILTERS = [
  { value: 'owner',  label: 'Owner'  },
  { value: 'admin',  label: 'Admin'  },
  { value: 'editor', label: 'Editor' },
  { value: 'viewer', label: 'Viewer' },
];

// ─── Avatar color helper ──────────────────────────────────────────
const AV_CLASSES = ['av-0','av-1','av-2','av-3','av-4','av-5'];
export const getAvatarClass = (id) => AV_CLASSES[(id - 1) % AV_CLASSES.length];

export const getInitials = (first, last) =>
  (first[0] + last[0]).toUpperCase();
