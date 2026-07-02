import StatusChip from './StatusChip';

const METRIC_TONE_CLASSES = {
  neutral: 'text-content-primary',
  error: 'text-error',
};

/**
 * ECG report summary card. `featured` renders the large variant with a
 * stats grid (Reports list "Latest Report"); the default compact variant
 * is a single row with a right-aligned metric, for use inside
 * TimelineGroup / list contexts.
 */
export default function ReportCard({
  featured = false,
  date,
  title,
  statusLabel,
  statusTone = 'neutral',
  stats = [],
  metricLabel,
  metricValue,
  metricTone = 'neutral',
  onClick,
}) {
  if (featured) {
    return (
      <div
        onClick={onClick}
        className={`rounded-lg bg-surface p-8 shadow-level-2 ${onClick ? 'cursor-pointer' : ''}`}
      >
        <div className="mb-6 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div>
            <p className="text-caption text-content-secondary">{date}</p>
            <h4 className="text-heading text-content-primary">{title}</h4>
          </div>
          {statusLabel && (
            <StatusChip tone={statusTone} dot>
              {statusLabel}
            </StatusChip>
          )}
        </div>

        {stats.length > 0 && (
          <div className="grid grid-cols-3 gap-6 border-t border-divider pt-6">
            {stats.map((stat) => (
              <div key={stat.label} className="space-y-1">
                <p className="text-overline uppercase tracking-widest text-content-secondary">
                  {stat.label}
                </p>
                <p className="text-subheading text-content-primary">{stat.value}</p>
              </div>
            ))}
          </div>
        )}

        <div className="mt-6 flex justify-end">
          <span className="flex items-center gap-2 text-caption font-bold uppercase tracking-widest text-primary">
            View Full Analysis
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={onClick}
      className={`rounded-lg bg-surface p-6 shadow-level-1 transition-colors hover:bg-background ${onClick ? 'cursor-pointer' : ''}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="mb-1 text-caption text-content-secondary">{date}</p>
          <h5 className="text-subheading text-content-primary">{title}</h5>
        </div>
        {metricValue && (
          <div className={`shrink-0 text-right ${METRIC_TONE_CLASSES[metricTone]}`}>
            <p className="text-caption opacity-70">{metricLabel}</p>
            <p className="text-subheading">{metricValue}</p>
          </div>
        )}
      </div>
    </div>
  );
}
