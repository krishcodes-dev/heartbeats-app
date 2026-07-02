/** Dashed-border empty state card, per Component Library "No Reports Found" pattern. */
export default function EmptyState({ icon, title, description }) {
  return (
    <div className="flex flex-col items-center rounded-lg border-2 border-dashed border-divider bg-background p-10 text-center">
      <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-surface-dim">
        <span className="material-symbols-outlined text-4xl text-content-secondary">
          {icon}
        </span>
      </div>
      <h3 className="mb-2 text-subheading text-content-primary">{title}</h3>
      {description && (
        <p className="max-w-[220px] text-caption text-content-secondary">
          {description}
        </p>
      )}
    </div>
  );
}
