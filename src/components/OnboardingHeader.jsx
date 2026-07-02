/**
 * Minimal header used across onboarding/setup flows: optional back button,
 * centered/left brand wordmark, optional trailing action (Skip link, step
 * counter). Distinct from TopAppBar, which is the main app shell header
 * (avatar + notification bell) — onboarding suppresses that shell per
 * DESIGN.md's "Destination Rule".
 */
export default function OnboardingHeader({ onBack, title = 'HeartBeats', trailing }) {
  return (
    <header className="flex w-full items-center justify-between px-6 py-6">
      {onBack ? (
        <button
          onClick={onBack}
          aria-label="Go back"
          className="flex h-10 w-10 items-center justify-center rounded-full text-content-primary transition-colors hover:bg-background active:scale-90"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
      ) : (
        <span className="text-subheading font-bold text-primary">{title}</span>
      )}
      {onBack && (
        <span className="text-subheading font-bold text-primary">{title}</span>
      )}
      <div className="flex min-w-10 justify-end">{trailing}</div>
    </header>
  );
}
