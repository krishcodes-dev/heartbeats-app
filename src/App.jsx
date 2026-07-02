// Temporary screen switcher for visually reviewing batches as they land.
// Will be replaced by real routing once all flows are in.
import { useState } from 'react';
import {
  Splash,
  Welcome,
  WelcomeToHeartBeats,
  WhatsYourName,
  PhoneNumber,
  OtpVerification,
  PersonalInformation,
  EmergencyContact,
  AlmostReady,
  AccountReady,
} from './screens/onboarding';
import { Home, NoActivity, CriticalAlerts, Timeline } from './screens/home';
import { Recording } from './screens/recording';
import { Reports, ReportsEmpty, ReportDetails, ConsultationSummary } from './screens/reports';

const SCREENS = {
  'Splash': Splash,
  'Welcome': Welcome,
  'Welcome to HeartBeats': WelcomeToHeartBeats,
  "What's your name?": WhatsYourName,
  'Phone Number': PhoneNumber,
  'OTP — entry': () => <OtpVerification status="entry" />,
  'OTP — verifying': () => <OtpVerification status="verifying" />,
  'OTP — success': () => <OtpVerification status="success" />,
  'OTP — failure': () => <OtpVerification status="failure" />,
  'Personal Information': PersonalInformation,
  'Emergency Contact': EmergencyContact,
  'Almost Ready': AlmostReady,
  'Account Ready': AccountReady,
  'Home — default': () => <Home heroState="default" />,
  'Home — recording': () => <Home heroState="recording" />,
  'Home — with consultation': () => (
    <Home
      heroState="default"
      upcomingConsultation={{ doctor: 'Dr. Elena Rodriguez', time: 'Tomorrow, 10:00 AM' }}
    />
  ),
  'No Activity': NoActivity,
  'Critical Alerts': CriticalAlerts,
  'Timeline': Timeline,
  'Recording — live': () => <Recording recordingState="live" />,
  'Recording — processing': () => <Recording recordingState="processing" />,
  'Recording — ready': () => <Recording recordingState="ready" />,
  'Reports': Reports,
  'Reports — empty': ReportsEmpty,
  'Report Details': ReportDetails,
  'Consultation Summary': ConsultationSummary,
};

function App() {
  const [active, setActive] = useState('Splash');
  const Screen = SCREENS[active];

  return (
    <div>
      <nav className="sticky top-0 z-[200] flex flex-wrap gap-2 border-b border-divider bg-surface p-3">
        {Object.keys(SCREENS).map((name) => (
          <button
            key={name}
            onClick={() => setActive(name)}
            className={`rounded-full px-3 py-1 text-caption transition-colors ${
              active === name
                ? 'bg-primary text-white'
                : 'bg-background text-content-secondary hover:bg-surface-dim'
            }`}
          >
            {name}
          </button>
        ))}
      </nav>
      <Screen />
    </div>
  );
}

export default App;
