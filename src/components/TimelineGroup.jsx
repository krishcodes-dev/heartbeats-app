/**
 * A dated group of timeline entries: icon dot + label, connected by a
 * vertical line down to the entries below (per Timeline reference screen).
 * Pass `last` to omit the connecting line on the final group.
 */
export default function TimelineGroup({ icon, iconActive = false, label, last = false, children }) {
  return (
    <section className="relative">
      {!last && (
        <div className="absolute bottom-0 left-6 top-12 w-px bg-divider" />
      )}
      <div className="relative mb-4 flex items-center gap-4">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${
            iconActive
              ? 'bg-primary/10 text-primary'
              : 'bg-surface-dim text-content-secondary'
          }`}
        >
          <span
            className="material-symbols-outlined"
            style={iconActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
          >
            {icon}
          </span>
        </div>
        <h2 className="text-body font-medium text-content-secondary">{label}</h2>
      </div>
      <div className="ml-16 space-y-4">{children}</div>
    </section>
  );
}
