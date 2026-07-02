import StatusChip from './StatusChip';

/**
 * The "Living Hero Card" — Home screen's primary status surface, per
 * Motion & Interaction System doc. It doesn't animate here (static export),
 * but keeps the same slot structure (icon, status chip, title, body, footer)
 * so each state (Searching/Connected/Recording/Processing/Report Ready) can
 * be a thin wrapper passing different props/children.
 */
export default function HeroCard({
  icon,
  iconTone = 'primary',
  statusLabel,
  statusTone = 'neutral',
  statusDot = true,
  title,
  description,
  children,
  footer,
}) {
  const ICON_TONE_CLASSES = {
    primary: 'bg-primary/10 text-primary',
    success: 'bg-success/10 text-success',
    warning: 'bg-warning/10 text-warning',
    error: 'bg-error/10 text-error',
    neutral: 'bg-background text-content-tertiary',
  };

  return (
    <div className="flex min-h-[320px] flex-col justify-between rounded-lg border border-surface-dim/40 bg-surface p-6 shadow-level-3">
      <div className="flex items-start justify-between">
        {icon && (
          <div
            className={`flex h-14 w-14 items-center justify-center rounded-md ${ICON_TONE_CLASSES[iconTone]}`}
          >
            <span className="material-symbols-outlined text-3xl">{icon}</span>
          </div>
        )}
        {statusLabel && (
          <StatusChip tone={statusTone} dot={statusDot}>
            {statusLabel}
          </StatusChip>
        )}
      </div>

      <div className="mt-8 flex-grow">
        {title && (
          <h3 className="mb-2 text-subheading text-content-primary">{title}</h3>
        )}
        {description && (
          <p className="text-body text-content-secondary">{description}</p>
        )}
        {children}
      </div>

      {footer && <div className="mt-6">{footer}</div>}
    </div>
  );
}
