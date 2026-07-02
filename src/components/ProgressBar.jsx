/** Thin rounded progress track, e.g. sync/upload progress. */
export default function ProgressBar({ value = 0, label }) {
  return (
    <div className="space-y-2">
      {label && <p className="text-caption text-content-secondary">{label}</p>}
      <div className="h-2 w-full overflow-hidden rounded-full bg-surface-dim">
        <div
          className="h-full rounded-full bg-primary transition-all duration-normal"
          style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
        />
      </div>
    </div>
  );
}
