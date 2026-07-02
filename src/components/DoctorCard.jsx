/** Doctor summary row: square-rounded portrait, name/specialty, chat action. */
export default function DoctorCard({ photoSrc, photoAlt = '', name, specialty, onChat }) {
  return (
    <div className="flex items-center gap-4 rounded-lg border border-surface-dim/40 bg-surface p-4 shadow-level-1">
      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-md">
        <img src={photoSrc} alt={photoAlt} className="h-full w-full object-cover" />
      </div>
      <div className="min-w-0 flex-1">
        <h4 className="truncate text-body-lg font-medium text-content-primary">
          {name}
        </h4>
        <p className="truncate text-caption text-content-secondary">{specialty}</p>
      </div>
      {onChat && (
        <button
          onClick={onChat}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-background text-primary"
        >
          <span className="material-symbols-outlined">chat</span>
        </button>
      )}
    </div>
  );
}
