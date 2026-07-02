/**
 * Row of single-digit OTP boxes, per Component Library "Security Code" pattern.
 * `length` controls box count; `values`/`onChange` are placeholder-only (no state wiring).
 */
export default function OtpInput({ length = 4, values = [], error = false }) {
  return (
    <div className="flex justify-between gap-2 sm:gap-4">
      {Array.from({ length }).map((_, i) => (
        <input
          key={i}
          type="text"
          maxLength={1}
          defaultValue={values[i] ?? ''}
          className={`h-12 w-full max-w-14 rounded-input border text-center text-subheading focus:outline-none focus:ring-0 sm:h-14 ${
            error
              ? 'border-error text-error'
              : 'border-surface-dim focus:border-primary'
          }`}
        />
      ))}
    </div>
  );
}
