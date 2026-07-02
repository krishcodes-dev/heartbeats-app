import { StatusResult, ProgressBar } from '../../components';

/** Terminal onboarding screen confirming account creation. */
export default function AccountReady() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-between bg-background px-6 py-16">
      <div />

      <div className="flex flex-col items-center">
        <StatusResult
          icon="monitor_heart"
          tone="primary"
          title="You're all set."
          description="Your account is ready for your first ECG recording."
        />

        <div className="mt-8 w-full max-w-[200px] space-y-3">
          <ProgressBar value={70} />
          <p className="text-center text-overline uppercase tracking-widest text-content-tertiary">
            Redirecting to Dashboard
          </p>
        </div>
      </div>

      <footer className="flex flex-col items-center gap-2 opacity-40">
        <div className="flex items-center gap-2 text-content-primary">
          <span className="material-symbols-outlined text-[18px]">favorite</span>
          <span className="text-caption font-medium">HeartBeats Connect</span>
        </div>
      </footer>
    </div>
  );
}
