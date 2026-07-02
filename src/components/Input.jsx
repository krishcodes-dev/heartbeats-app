/**
 * Text input with optional label, leading icon, and error state.
 * Rounded per DESIGN.md input radius (24px), minimal border, large touch target.
 *
 * Pass `as="select"` with `options` (array of {value, label} or strings) to
 * render a native select sharing the same visual treatment, instead of
 * duplicating the input chrome in a separate component.
 */
export default function Input({
  label,
  error,
  icon,
  as = 'input',
  options = [],
  placeholder,
  className = '',
  ...props
}) {
  const fieldClasses = `h-14 w-full rounded-input border bg-surface font-normal text-body transition-colors focus:outline-none focus:ring-0 appearance-none ${
    icon ? 'pl-12 pr-4' : 'px-4'
  } ${
    error
      ? 'border-error text-error'
      : 'border-surface-dim focus:border-primary'
  } ${className}`;

  return (
    <div className="space-y-2">
      {label && (
        <label className="ml-1 block text-caption text-content-secondary">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-content-tertiary">
            {icon}
          </span>
        )}
        {as === 'select' ? (
          <select className={fieldClasses} defaultValue="" {...props}>
            <option value="" disabled>
              {placeholder}
            </option>
            {options.map((opt) => {
              const value = typeof opt === 'string' ? opt : opt.value;
              const label = typeof opt === 'string' ? opt : opt.label;
              return (
                <option key={value} value={value}>
                  {label}
                </option>
              );
            })}
          </select>
        ) : (
          <input className={fieldClasses} placeholder={placeholder} {...props} />
        )}
        {as === 'select' && (
          <span className="material-symbols-outlined pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-content-tertiary">
            expand_more
          </span>
        )}
        {error && as !== 'select' && (
          <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-error">
            error
          </span>
        )}
      </div>
      {error && typeof error === 'string' && (
        <p className="ml-1 text-caption text-error">{error}</p>
      )}
    </div>
  );
}
