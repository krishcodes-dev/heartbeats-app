/**
 * Modal bottom sheet: dimmed backdrop + sheet sliding from the bottom, per
 * Navigation & Overlays reference screen. Visibility is controlled by the
 * parent via the `open` prop (no internal state — this is a static export).
 */
export default function BottomSheet({ open = false, onClose, title, subtitle, children }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center">
      <div
        className="absolute inset-0 bg-content-primary/20 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-2xl overflow-hidden rounded-t-sheet bg-surface shadow-level-3">
        <div className="flex w-full justify-center py-4">
          <div className="h-1.5 w-12 rounded-full bg-surface-dim" />
        </div>
        <div className="space-y-6 px-6 pb-10 pt-2">
          {(title || onClose) && (
            <div className="flex items-start justify-between">
              <div>
                {title && (
                  <h2 className="text-heading text-content-primary">{title}</h2>
                )}
                {subtitle && (
                  <p className="text-body text-content-secondary">{subtitle}</p>
                )}
              </div>
              {onClose && (
                <button
                  onClick={onClose}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-background text-content-secondary"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              )}
            </div>
          )}
          {children}
        </div>
      </div>
    </div>
  );
}
