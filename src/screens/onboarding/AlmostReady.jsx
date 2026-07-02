import { OnboardingHeader, SummaryItem, Button } from '../../components';

/** Final review step before account creation completes. */
export default function AlmostReady({ onEditName, onEditDob, onEditEmergency, onContinue }) {
  return (
    <div className="flex min-h-screen flex-col bg-background px-6 pb-16">
      <OnboardingHeader
        trailing={
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-dim text-content-secondary">
            <span className="material-symbols-outlined">person</span>
          </div>
        }
      />

      <header className="mb-16 mt-8 space-y-4">
        <span className="block text-overline uppercase tracking-widest text-content-secondary">
          Final Review
        </span>
        <h1 className="text-display leading-tight text-content-primary">
          Almost Ready.
        </h1>
        <p className="max-w-md text-body-lg text-content-secondary">
          Review your details before continuing.
        </p>
      </header>

      <div className="flex-1">
        <SummaryItem label="Legal Name" value="Julianne Alcott" onEdit={onEditName} />
        <SummaryItem label="Date of Birth" value="March 14, 1990" onEdit={onEditDob} />
        <SummaryItem
          label="Emergency Contact"
          value="David Alcott"
          subvalue="+1 (555) 012-3456"
          onEdit={onEditEmergency}
        />
      </div>

      <footer className="mt-16 flex flex-col items-center gap-6">
        <Button variant="primary" onClick={onContinue} className="max-w-xs">
          Continue
        </Button>
        <p className="max-w-xs text-center text-caption text-content-tertiary">
          By continuing, you agree to our privacy standards and data management
          policies.
        </p>
      </footer>
    </div>
  );
}
