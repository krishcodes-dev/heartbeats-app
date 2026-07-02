/**
 * Review-list row: label, value(+optional subvalue), trailing Edit action.
 * Used by review/confirmation screens (e.g. Almost Ready) ahead of a final
 * submit, and reusable later for account/profile summary screens.
 */
export default function SummaryItem({ label, value, subvalue, onEdit }) {
  return (
    <div className="flex items-end justify-between border-b border-divider py-8">
      <div>
        <span className="mb-2 block text-overline uppercase text-content-secondary">
          {label}
        </span>
        <div className="text-subheading text-content-primary">{value}</div>
        {subvalue && (
          <div className="mt-1 text-body text-content-secondary">{subvalue}</div>
        )}
      </div>
      {onEdit && (
        <button
          onClick={onEdit}
          className="flex items-center gap-2 text-content-secondary transition-colors hover:text-primary"
        >
          <span className="text-caption">Edit</span>
          <span className="material-symbols-outlined text-[18px]">edit</span>
        </button>
      )}
    </div>
  );
}
