import { OtpInput, Button, StatusResult } from '../../components';

/**
 * Step 3: OTP entry + its result states, per the Stitch "OTP Verification &
 * States" reference. `status` selects which state is shown; this is a plain
 * presentational prop (no timers/network logic wired up).
 */
export default function OtpVerification({
  status = 'entry',
  phoneMask = '+1 ••• ••• 88',
  onContinue,
  onRetry,
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6 py-20">
      <div className="w-full max-w-md rounded-lg bg-surface p-6 shadow-level-2 sm:p-10 md:p-14">
        {status === 'entry' && (
          <div className="space-y-12">
            <header className="space-y-3">
              <h1 className="text-display text-content-primary">Enter code</h1>
              <p className="text-body text-content-secondary">
                Sent to {phoneMask}
              </p>
            </header>

            <OtpInput length={6} />

            <div className="flex flex-col items-center gap-6 pt-4">
              <span className="rounded-full bg-background px-4 py-2 text-overline uppercase text-content-secondary">
                Resend code in 0:59
              </span>
              <button className="text-caption font-medium text-content-secondary transition-colors hover:text-primary">
                Change number
              </button>
            </div>

            <Button variant="primary" onClick={onContinue}>
              Verify
            </Button>
          </div>
        )}

        {status === 'verifying' && (
          <StatusResult
            icon="progress_activity"
            tone="primary"
            title="Verifying code…"
            description="Connecting with our secure network to validate your credentials."
          />
        )}

        {status === 'success' && (
          <StatusResult
            icon="check"
            tone="success"
            title="You're in."
            description="Preparing your account…"
          />
        )}

        {status === 'failure' && (
          <StatusResult
            icon="error"
            tone="error"
            title="That code doesn't look right."
            description="Try again or resend a new one."
          >
            <Button variant="primary" onClick={onRetry}>
              Try again
            </Button>
            <Button variant="ghost">Resend code</Button>
          </StatusResult>
        )}
      </div>
    </div>
  );
}
