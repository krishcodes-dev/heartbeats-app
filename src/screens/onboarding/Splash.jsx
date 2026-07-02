/** First screen shown on cold launch: logo + wordmark, no interaction. */
export default function Splash() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8 bg-white px-6">
      <div className="flex h-24 w-24 items-center justify-center text-primary">
        <svg
          width="56"
          height="56"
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
      <div className="text-center">
        <h1 className="text-heading font-medium leading-none tracking-tight text-primary">
          HeartBeats
        </h1>
        <span className="mt-2 block text-caption uppercase tracking-widest text-content-secondary">
          Connect
        </span>
      </div>
    </div>
  );
}
