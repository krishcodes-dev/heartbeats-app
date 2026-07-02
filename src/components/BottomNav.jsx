const TABS = [
  { key: 'home', label: 'Home', icon: 'home' },
  { key: 'record', label: 'Record', icon: 'fiber_manual_record' },
  { key: 'reports', label: 'Reports', icon: 'description' },
  { key: 'doctors', label: 'Doctors', icon: 'medical_services' },
];

/**
 * Four-tab bottom navigation shell per DESIGN.md
 * (Home, Record, Reports, Doctors).
 */
export default function BottomNav({ active = 'home', onNavigate }) {
  return (
    <nav className="fixed bottom-0 left-0 z-50 flex w-full items-center justify-around bg-surface px-4 pt-3 pb-8 shadow-[0_-8px_40px_-12px_rgba(37,99,235,0.06)]">
      {TABS.map((tab) => {
        const isActive = tab.key === active;
        return (
          <button
            key={tab.key}
            onClick={() => onNavigate?.(tab.key)}
            className={`flex flex-col items-center justify-center gap-1 transition-all active:scale-90 ${
              isActive
                ? 'font-bold text-primary'
                : 'text-content-secondary opacity-40 hover:opacity-100'
            }`}
          >
            <span
              className="material-symbols-outlined"
              style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
            >
              {tab.icon}
            </span>
            <span className="text-overline">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
