const TONE_CLASSES = {
  success: 'bg-success/10 text-success',
  warning: 'bg-warning/10 text-warning',
  error: 'bg-error/10 text-error',
  info: 'bg-info/10 text-info',
  primary: 'bg-primary/10 text-primary',
  neutral: 'bg-surface-dim text-content-secondary',
};

/**
 * Pill-shaped status indicator, optionally with a leading dot or icon.
 * Color communicates state only, per DESIGN.md color philosophy.
 */
export default function StatusChip({
  tone = 'neutral',
  dot = false,
  icon,
  children,
  className = '',
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-overline uppercase ${TONE_CLASSES[tone]} ${className}`}
    >
      {dot && <span className="h-2 w-2 rounded-full bg-current" />}
      {icon && <span className="material-symbols-outlined text-sm">{icon}</span>}
      {children}
    </span>
  );
}
