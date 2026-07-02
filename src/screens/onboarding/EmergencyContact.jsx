import { OnboardingHeader, Input, Button } from '../../components';

const RELATIONSHIP_OPTIONS = ['Spouse', 'Parent', 'Sibling', 'Friend', 'Other'];

/** Step 5 (final data-collection step): emergency contact details. */
export default function EmergencyContact({ onBack, onSkip, onContinue }) {
  return (
    <div className="flex min-h-screen flex-col bg-background px-6 pb-12">
      <OnboardingHeader onBack={onBack} />

      <header className="mb-12 mt-8 space-y-3">
        <span className="text-overline uppercase tracking-widest text-content-tertiary">
          Step 4 / 4
        </span>
        <h1 className="text-display leading-tight text-content-primary">
          Emergency Contact
        </h1>
        <p className="max-w-sm text-body-lg text-content-secondary">
          This helps us contact someone in case of an emergency.
        </p>
      </header>

      <div className="flex-1 space-y-8">
        <Input label="Contact Name" placeholder="Full name of contact" />
        <Input
          as="select"
          label="Relationship"
          placeholder="Select relationship"
          options={RELATIONSHIP_OPTIONS}
        />
        <Input label="Phone Number" type="tel" placeholder="+1 (555) 000-0000" />
      </div>

      <footer className="mt-16 flex flex-col gap-4">
        <Button variant="primary" onClick={onContinue}>
          Continue
        </Button>
        <Button variant="ghost" onClick={onSkip}>
          Skip
        </Button>
      </footer>
    </div>
  );
}
