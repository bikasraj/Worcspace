const NAV_SECTIONS = [
  {
    label: "MY PROJECTS",
    items: [
      { icon: "agents", label: "Agents" },
      { icon: "ai-models", label: "AI Models" },
      { icon: "library", label: "Library" },
    ],
  },
  {
    label: "ORCHESTRATOR",
    items: [
      { icon: "published", label: "Published" },
      { icon: "machines", label: "Machines" },
      { icon: "queues", label: "Queues" },
      { icon: "triggers", label: "Triggers" },
      { icon: "jobs", label: "Jobs" },
      { icon: "executions", label: "Executions" },
      { icon: "vault", label: "Vault" },
      { icon: "knowledge-base", label: "Knowledge Base", active: true },
      { icon: "key-store", label: "Key Store" },
    ],
  },
  {
    label: "ADMIN",
    items: [
      { icon: "tenant", label: "Tenant" },
      { icon: "integrations", label: "Integrations" },
    ],
  },
];

export default function Sidebar() {
  return (
    <aside className="w-56 shrink-0 border-r border-gray-200 bg-white overflow-y-auto flex flex-col">
      <nav className="flex-1 py-4 px-3">
        {NAV_SECTIONS.map((section) => (
          <div key={section.label} className="mb-4">
            <p className="text-[10px] font-semibold text-gray-400 tracking-widest uppercase px-2 mb-1">
              {section.label}
            </p>
            {section.items.map((item) => (
              <NavItem key={item.label} {...item} />
            ))}
          </div>
        ))}
      </nav>
    </aside>
  );
}

function NavItem({ icon, label, active }) {
  return (
    <button
      className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm transition-colors mb-0.5 ${
        active
          ? "bg-indigo-50 text-indigo-700 font-medium border-l-2 border-indigo-600"
          : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
      }`}
    >
      <NavIcon name={icon} active={active} />
      <span>{label}</span>
    </button>
  );
}

function NavIcon({ name, active }) {
  const color = active ? "#4F46E5" : "#6B7280";
  const icons = {
    agents: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <rect x="2" y="2" width="12" height="10" rx="2" stroke={color} strokeWidth="1.3" />
        <path d="M5 12v2M11 12v2M5 14h6" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
        <circle cx="8" cy="7" r="2" stroke={color} strokeWidth="1.2" />
      </svg>
    ),
    "ai-models": (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <rect x="1" y="3" width="14" height="10" rx="2" stroke={color} strokeWidth="1.3" />
        <path d="M4 8h8M4 6h4" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
    library: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <rect x="2" y="2" width="3" height="12" rx="1" stroke={color} strokeWidth="1.2" />
        <rect x="6.5" y="2" width="3" height="12" rx="1" stroke={color} strokeWidth="1.2" />
        <path d="M11 2l3 12" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
    published: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <rect x="2" y="2" width="12" height="12" rx="2" stroke={color} strokeWidth="1.3" />
        <path d="M5 8l2 2 4-4" stroke={color} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    machines: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <rect x="1" y="3" width="14" height="10" rx="1.5" stroke={color} strokeWidth="1.3" />
        <circle cx="4" cy="8" r="1.2" stroke={color} strokeWidth="1.1" />
        <path d="M7 8h5" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
    queues: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M2 5h12M2 8h12M2 11h8" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
    triggers: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M9 2L4 9h5l-2 5 7-7H9L11 2z" stroke={color} strokeWidth="1.3" strokeLinejoin="round" />
      </svg>
    ),
    jobs: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <rect x="3" y="1" width="10" height="14" rx="1.5" stroke={color} strokeWidth="1.3" />
        <path d="M6 5h4M6 8h4M6 11h2" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
    executions: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <rect x="1" y="3" width="14" height="10" rx="1.5" stroke={color} strokeWidth="1.3" />
        <path d="M5 8l2 2 4-4" stroke={color} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    vault: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M8 2a6 6 0 100 12A6 6 0 008 2z" stroke={color} strokeWidth="1.3" />
        <circle cx="8" cy="8" r="2" stroke={color} strokeWidth="1.2" />
        <path d="M8 6V4M8 12v-2M6 8H4M12 8h-2" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
    "knowledge-base": (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <rect x="2" y="1.5" width="9" height="11" rx="1.5" stroke={color} strokeWidth="1.3" />
        <path d="M5 5h5M5 7.5h5M5 10h3" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
        <path d="M11 9v5.5" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
        <path d="M13 11.5l-2 3-2-3" stroke={color} strokeWidth="1.2" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
    ),
    "key-store": (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M2 9h7" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
        <path d="M11 10v2M13 10v2" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
        <circle cx="12" cy="6.5" r="3" stroke={color} strokeWidth="1.3" />
      </svg>
    ),
    tenant: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <rect x="2" y="2" width="12" height="12" rx="2" stroke={color} strokeWidth="1.3" />
        <circle cx="8" cy="7" r="2" stroke={color} strokeWidth="1.2" />
        <path d="M4 13c0-2 1.8-3.5 4-3.5s4 1.5 4 3.5" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
    integrations: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <circle cx="4" cy="8" r="2.5" stroke={color} strokeWidth="1.2" />
        <circle cx="12" cy="8" r="2.5" stroke={color} strokeWidth="1.2" />
        <path d="M6.5 8h3" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  };

  return icons[name] || (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="5" stroke={color} strokeWidth="1.3" />
    </svg>
  );
}
