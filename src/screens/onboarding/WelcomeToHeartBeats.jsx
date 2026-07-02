import { Button } from '../../components';

/** Transitional screen between the value pitch and account setup. */
export default function WelcomeToHeartBeats({ onContinue }) {
  return (
    <div className="flex min-h-screen flex-col justify-between bg-background px-6 py-16">
      <span className="text-overline uppercase tracking-widest text-content-tertiary">
        Est. 2024 · HeartBeats Connect
      </span>

      <div className="max-w-lg space-y-4">
        <h1 className="text-display leading-tight text-content-primary">
          Welcome to HeartBeats.
        </h1>
        <p className="max-w-md text-body-lg text-content-secondary">
          Let's get your account ready.
        </p>
      </div>

      <div className="flex justify-center">
        <Button variant="primary" onClick={onContinue} className="w-full max-w-xs">
          Continue
        </Button>
      </div>
    </div>
  );
}
