/**
 * Placeholder ECG trace line, reused anywhere a heartbeat waveform is shown
 * (Home hero recording state, Live Recording, Report Details preview strip).
 * Purely decorative SVG — no real signal data.
 */
export default function EcgWaveform({ className = '', strokeWidth = 2 }) {
  return (
    <svg
      className={className}
      viewBox="0 0 400 100"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M0,50 L120,50 L135,20 L150,80 L165,10 L180,90 L195,50 L400,50" />
    </svg>
  );
}
