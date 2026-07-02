const BORDER_TONE = {
  warning: 'border-warning',
  error: 'border-error',
};

const ICON_TONE = {
  warning: 'text-warning',
  error: 'text-error',
};

/**
 * Left-accent-border alert card for high-priority device/health notices
 * (e.g. sensor disconnected, battery critical). Optional progress meter and
 * action buttons.
 */
export default function AlertCard({
  icon,
  tone = 'warning',
  label,
  title,
  description,
  progress,
  children,
}) {
  return (
    <div
      className={`rounded-lg border-l-4 bg-surface p-8 shadow-level-2 ${BORDER_TONE[tone]}`}
    >
      <div className="space-y-4">
        <div className={`flex items-center gap-3 ${ICON_TONE[tone]}`}>
          <span
            className="material-symbols-outlined"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            {icon}
          </span>
          <span className="text-overline uppercase tracking-wider">{label}</span>
        </div>
        <h2 className="text-heading text-content-primary">{title}</h2>
        <p className="max-w-2xl text-body-lg text-content-secondary">
          {description}
        </p>

        {progress && (
          <div className="max-w-xs pt-2">
            <div className="mb-2 h-2 w-full overflow-hidden rounded-full bg-background">
              <div
                className={`h-full rounded-full ${tone === 'error' ? 'bg-error' : 'bg-warning'}`}
                style={{ width: `${progress.value}%` }}
              />
            </div>
            <span className={`text-overline ${ICON_TONE[tone]}`}>
              {progress.label}
            </span>
          </div>
        )}

        {children && <div className="flex flex-wrap gap-4 pt-2">{children}</div>}
      </div>
    </div>
  );
}
