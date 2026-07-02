const STATUS_ICON_CLASSES = {
  done: 'text-primary',
  active: 'text-primary',
  pending: 'text-content-tertiary',
};

const STATUS_META = {
  done: 'Success',
  active: 'In Progress',
  pending: 'Pending',
};

/**
 * Vertical connected stage tracker (e.g. Uploading → AI Analysis → Lab
 * Review → Generating Report). Each step is presentational only — status
 * is passed in as a prop, no timers or polling.
 */
export default function ProgressStepList({ steps }) {
  return (
    <div className="relative space-y-0">
      <div className="absolute bottom-4 left-3 top-4 w-px bg-surface-dim" />
      {steps.map((step, i) => (
        <div
          key={i}
          className={`relative flex items-start gap-6 py-6 ${
            step.status === 'pending' ? 'opacity-40' : ''
          }`}
        >
          <span
            className={`material-symbols-outlined z-10 bg-surface ${STATUS_ICON_CLASSES[step.status]} ${
              step.status === 'active' ? 'animate-pulse' : ''
            }`}
            style={step.status !== 'pending' ? { fontVariationSettings: "'FILL' 1" } : undefined}
          >
            {step.icon}
          </span>
          <div className="flex-1">
            <h3
              className={`text-subheading text-content-primary ${
                step.status === 'done' ? 'opacity-50' : ''
              }`}
            >
              {step.title}
            </h3>
            <p className="mt-1 text-caption text-content-secondary">
              {step.description}
            </p>
          </div>
          <span
            className={`hidden shrink-0 text-overline uppercase tracking-widest sm:block ${
              step.status === 'active'
                ? 'font-bold text-primary'
                : 'text-content-secondary opacity-60'
            }`}
          >
            {STATUS_META[step.status]}
          </span>
        </div>
      ))}
    </div>
  );
}
