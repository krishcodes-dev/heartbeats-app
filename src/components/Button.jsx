const VARIANT_CLASSES = {
  primary:
    'bg-primary text-white shadow-level-1 hover:opacity-90 disabled:opacity-40',
  secondary:
    'border-2 border-primary text-primary bg-transparent disabled:opacity-40',
  ghost: 'text-primary hover:bg-surface-dim/40 disabled:opacity-40',
  destructive: 'text-error hover:bg-error/10 disabled:opacity-40',
};

const SIZE_CLASSES = {
  full: 'w-full h-14 rounded-lg font-medium text-subheading',
  compact: 'h-12 px-4 rounded-md font-medium text-caption',
};

/**
 * Primary CTA / secondary / ghost / destructive button.
 * Per DESIGN.md: primary is filled + full width, used once per screen.
 */
export default function Button({
  variant = 'primary',
  size = 'full',
  loading = false,
  disabled = false,
  children,
  className = '',
  ...props
}) {
  return (
    <button
      disabled={disabled || loading}
      className={`flex items-center justify-center gap-2 transition-transform active:scale-95 cursor-pointer disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...props}
    >
      {loading && (
        <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none">
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      {loading ? 'Loading…' : children}
    </button>
  );
}
