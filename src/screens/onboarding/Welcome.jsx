import { Button } from '../../components';

/** Value-proposition screen shown right after Splash. */
export default function Welcome({ onContinue }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-between bg-background px-6 py-16 text-center">
      <div className="flex h-16 w-16 items-center justify-center text-primary">
        <svg
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        </svg>
      </div>

      <div className="max-w-md space-y-6">
        <h1 className="text-heading leading-tight text-content-primary md:text-display">
          Know your heart, not just your heartbeat.
        </h1>
        <p className="text-body-lg text-content-secondary">
          Medical-grade ECG, right from your phone.
        </p>
      </div>

      <Button variant="primary" onClick={onContinue} className="max-w-xs">
        Continue
      </Button>
    </div>
  );
}
