import { Input, Button } from '../../components';

/** Step 1: collect the user's name. */
export default function WhatsYourName({ onContinue }) {
  return (
    <div className="flex min-h-screen flex-col bg-background px-6 pb-12 pt-20">
      <header className="mb-16 space-y-3">
        <h1 className="text-display text-content-primary">What's your name?</h1>
        <p className="text-body-lg text-content-secondary">
          Tell us how you would like to be addressed.
        </p>
      </header>

      <div className="flex-1 space-y-8">
        <Input label="First Name" placeholder="Jane" autoComplete="given-name" />
        <Input
          label="Last Name (Optional)"
          placeholder="Doe"
          autoComplete="family-name"
        />
      </div>

      <footer className="mt-16 space-y-6">
        <Button variant="primary" onClick={onContinue}>
          Continue
        </Button>
        <p className="text-center text-caption text-content-tertiary">
          By continuing, you agree to our Terms of Service and Privacy Policy.
        </p>
      </footer>
    </div>
  );
}
