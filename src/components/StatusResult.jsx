const TONE_CLASSES = {
  success: 'bg-success/10 text-success',
  error: 'bg-error/10 text-error',
  primary: 'bg-primary/10 text-primary',
  neutral: 'bg-background text-content-secondary',
};

/**
 * Centered icon-circle + title + description, used for full-screen result
 * states (OTP verifying/success/failure, Account Ready, Confirmed, etc.).
 */
export default function StatusResult({
  icon,
  tone = 'primary',
  title,
  description,
  children,
}) {
  return (
    <div className="flex flex-col items-center py-12 text-center">
      <div
        className={`mb-8 flex h-20 w-20 items-center justify-center rounded-full ${TONE_CLASSES[tone]}`}
      >
        <span className="material-symbols-outlined text-4xl">{icon}</span>
      </div>
      <h2 className="mb-4 text-heading text-content-primary">{title}</h2>
      {description && (
        <p className="max-w-xs text-body text-content-secondary">
          {description}
        </p>
      )}
      {children && <div className="mt-12 w-full space-y-3">{children}</div>}
    </div>
  );
}
