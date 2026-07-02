const ICON_TONE_CLASSES = {
  primary: 'bg-primary/10 text-primary',
  info: 'bg-info/10 text-info',
  success: 'bg-success/10 text-success',
  warning: 'bg-warning/10 text-warning',
  error: 'bg-error/10 text-error',
};

/**
 * Row inside a list card: leading icon or avatar, title + subtitle, trailing
 * chevron/toggle/custom control. Meant to be stacked with a divider between
 * rows (see ListCard).
 */
export default function ListItem({
  icon,
  iconTone = 'primary',
  avatar,
  title,
  subtitle,
  trailing = 'chevron',
  onClick,
}) {
  return (
    <div
      onClick={onClick}
      className={`flex flex-wrap items-center gap-x-4 gap-y-1 p-4 transition-colors ${
        onClick ? 'cursor-pointer hover:bg-background' : ''
      }`}
    >
      {avatar}
      {icon && (
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-md ${ICON_TONE_CLASSES[iconTone]}`}
        >
          <span className="material-symbols-outlined">{icon}</span>
        </div>
      )}
      <div className="min-w-[140px] flex-1">
        <h5 className="truncate text-body font-medium text-content-primary">
          {title}
        </h5>
        {subtitle && (
          <p className="truncate text-caption text-content-secondary">
            {subtitle}
          </p>
        )}
      </div>
      {trailing === 'chevron' && (
        <span className="material-symbols-outlined shrink-0 text-content-tertiary">
          chevron_right
        </span>
      )}
      {trailing && trailing !== 'chevron' && (
        <span className="shrink-0">{trailing}</span>
      )}
    </div>
  );
}

/** Card wrapping a set of ListItems, divided by hairlines. */
export function ListCard({ children, className = '' }) {
  return (
    <div
      className={`overflow-hidden rounded-lg border border-surface-dim/40 bg-surface shadow-level-1 divide-y divide-divider ${className}`}
    >
      {children}
    </div>
  );
}
