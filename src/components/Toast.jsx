/** Fixed top notification pill, per Navigation & Overlays reference screen. */
export default function Toast({ icon = 'check_circle', tone = 'success', children }) {
  const TONE_CLASSES = {
    success: 'text-success',
    warning: 'text-warning',
    error: 'text-error',
    info: 'text-info',
  };

  return (
    <div className="pointer-events-none fixed left-0 right-0 top-4 z-[100] flex justify-center">
      <div className="pointer-events-auto flex items-center gap-3 rounded-full bg-content-primary px-6 py-3 text-white shadow-level-3">
        <span className={`material-symbols-outlined ${TONE_CLASSES[tone]}`}>
          {icon}
        </span>
        <span className="text-overline">{children}</span>
      </div>
    </div>
  );
}
