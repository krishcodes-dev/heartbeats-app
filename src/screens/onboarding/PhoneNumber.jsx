import { OnboardingHeader, Input, Button } from '../../components';

/** Step 2: collect a phone number to send an OTP to. */
export default function PhoneNumber({ onBack, onContinue }) {
  return (
    <div className="flex min-h-screen flex-col bg-background px-6 pb-12">
      <OnboardingHeader onBack={onBack} />

      <header className="mb-16 mt-8 space-y-3">
        <h1 className="text-display text-content-primary">
          What's your phone number?
        </h1>
        <p className="text-body-lg text-content-secondary">
          We'll text you a verification code.
        </p>
      </header>

      <div className="flex-1 space-y-12">
        <Input
          label="Phone Number"
          type="tel"
          icon="call"
          placeholder="+1 000 000 0000"
        />
      </div>

      <footer className="mt-16 space-y-6">
        <Button variant="primary" onClick={onContinue}>
          Continue
        </Button>
        <p className="text-center text-caption text-content-tertiary">
          By continuing, you agree to our Terms.
        </p>
      </footer>
    </div>
  );
}
