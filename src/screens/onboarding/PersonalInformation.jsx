import { OnboardingHeader, ChipSelect, Input, Button } from '../../components';

const GENDER_OPTIONS = ['Female', 'Male', 'Non-binary', 'Prefer not to say'];
const MONTH_OPTIONS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

/**
 * Step 4: Personal Information — collects Date of Birth and Gender.
 *
 * Scope note: onboarding was deliberately simplified to collect only
 * Name, DOB, Gender, and Emergency Contact. The standalone "Tell us about
 * yourself" screen from the Stitch export duplicated this DOB/Gender
 * collection and has been merged in here rather than carried over as a
 * separate step. The Stitch "Personal Information" screen itself was a
 * read-only profile summary (with per-field Edit actions), not a
 * collection form — that summary layout belongs to the Profile/Settings
 * flow, not onboarding, so it isn't reused here.
 */
export default function PersonalInformation({ onSkip, onContinue }) {
  return (
    <div className="flex min-h-screen flex-col bg-background px-6 pb-12">
      <OnboardingHeader
        trailing={
          <button
            onClick={onSkip}
            className="text-overline uppercase tracking-widest text-content-secondary transition-colors hover:text-primary"
          >
            Skip
          </button>
        }
      />

      <header className="mb-16 mt-8 space-y-3">
        <h1 className="max-w-md text-display leading-tight text-content-primary">
          Let's set up your account.
        </h1>
        <p className="max-w-sm text-body-lg text-content-secondary">
          We'll need a few details before your first ECG recording.
        </p>
      </header>

      <div className="flex-1 space-y-12">
        <div className="space-y-4">
          <span className="block text-overline uppercase tracking-widest text-content-secondary">
            Gender
          </span>
          <ChipSelect options={GENDER_OPTIONS} />
        </div>

        <div className="space-y-4">
          <span className="block text-overline uppercase tracking-widest text-content-secondary">
            Date of Birth
          </span>
          <div className="grid grid-cols-3 gap-4">
            <Input type="number" placeholder="Day" />
            <Input as="select" placeholder="Month" options={MONTH_OPTIONS} />
            <Input type="number" placeholder="Year" />
          </div>
          <p className="text-caption text-content-secondary">
            This helps us personalize your reports and consultations.
          </p>
        </div>
      </div>

      <footer className="mt-16 space-y-6">
        <Button variant="primary" onClick={onContinue}>
          Continue
        </Button>
        <p className="text-center text-caption text-content-tertiary">
          Your data is encrypted and used only for clinical insights.
        </p>
      </footer>
    </div>
  );
}
