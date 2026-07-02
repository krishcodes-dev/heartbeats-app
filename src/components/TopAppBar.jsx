/**
 * Sticky top app bar: leading avatar + brand wordmark, trailing action
 * (defaults to notification bell).
 */
export default function TopAppBar({
  avatarSrc,
  avatarAlt = '',
  title = 'HeartBeats',
  onAction,
  actionIcon = 'notifications',
}) {
  return (
    <header className="sticky top-0 z-50 flex w-full items-center justify-between bg-surface px-6 py-4">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 overflow-hidden rounded-full bg-primary/10">
          {avatarSrc && (
            <img
              src={avatarSrc}
              alt={avatarAlt}
              className="h-full w-full object-cover"
            />
          )}
        </div>
        <span className="text-subheading font-bold text-primary">{title}</span>
      </div>
      <button
        onClick={onAction}
        className="flex h-10 w-10 items-center justify-center rounded-full text-content-secondary transition-opacity hover:opacity-80 active:scale-95"
      >
        <span className="material-symbols-outlined">{actionIcon}</span>
      </button>
    </header>
  );
}
