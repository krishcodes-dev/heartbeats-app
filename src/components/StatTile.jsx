const TONE_CLASSES = {
  success: 'text-success',
  warning: 'text-warning',
  error: 'text-error',
  info: 'text-info',
  primary: 'text-primary',
  neutral: 'text-content-secondary',
};

const BAR_TONE_CLASSES = {
  success: 'bg-success',
  warning: 'bg-warning',
  error: 'bg-error',
  info: 'bg-info',
  primary: 'bg-primary',
  neutral: 'bg-content-tertiary',
};

/**
 * Small stat card used in 2-column grids (battery, signal, avg BPM, etc.).
 * `caption` adds a one-line note under the value; `progress` (0-100) adds a
 * thin indicator bar, e.g. for heart-rate-range tiles on Report Details.
 */
export default function StatTile({ icon, label, value, caption, progress, tone = 'neutral' }) {
  return (
    <div className="flex flex-col gap-2 rounded-lg border border-surface-dim/40 bg-surface p-6 shadow-level-1">
      {icon && (
        <span className={`material-symbols-outlined ${TONE_CLASSES[tone]}`}>
          {icon}
        </span>
      )}
      <span className="text-overline uppercase text-content-secondary">
        {label}
      </span>
      <span className="text-subheading text-content-primary">{value}</span>
      {caption && <span className="text-caption text-content-secondary">{caption}</span>}
      {progress != null && (
        <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-background">
          <div
            className={`h-full rounded-full ${BAR_TONE_CLASSES[tone]}`}
            style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
          />
        </div>
      )}
    </div>
  );
}
