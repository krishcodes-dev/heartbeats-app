import { TopAppBar, Card, Avatar, Button, ListItem, BottomNav } from '../../components';

const PRESCRIPTIONS = [
  {
    icon: 'pill',
    title: 'Magnesium Glycinate',
    subtitle: '400mg · Once Daily · Evening',
    duration: '30 Days',
  },
  {
    icon: 'medication',
    title: 'Propranolol (Low Dose)',
    subtitle: '10mg · As needed · Max 2x Daily',
    duration: 'PRN',
  },
];

/** Post-consultation clinical summary, follow-up plan, and prescriptions. */
export default function ConsultationSummary() {
  return (
    <div className="min-h-screen bg-background pb-32">
      <TopAppBar title="HeartBeats" />

      <main className="mx-auto max-w-4xl px-6 pt-6">
        <section className="mb-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="mb-2 block text-overline uppercase tracking-widest text-primary">
              Consultation Completed
            </span>
            <h2 className="text-display leading-tight text-content-primary">
              Post-Session Summary
            </h2>
            <p className="mt-4 text-body-lg text-content-secondary">
              Your session with Dr. Aris Thorne has been finalized. Review your
              clinical summary, prescribed treatments, and follow-up steps
              below.
            </p>
          </div>
          <div className="flex w-full gap-4 sm:w-auto">
            <Button variant="secondary" size="compact" className="flex-1 sm:flex-none">
              Download Notes
            </Button>
            <Button variant="primary" size="compact" className="flex-1 sm:flex-none">
              Book Follow-up
            </Button>
          </div>
        </section>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          <aside className="space-y-6 md:col-span-4">
            <Card>
              <div className="flex flex-col items-center text-center">
                <Avatar
                  src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200"
                  size="xl"
                  className="mb-6"
                />
                <h3 className="text-heading text-content-primary">Dr. Aris Thorne</h3>
                <p className="mb-6 text-body text-content-secondary">
                  Senior Cardiologist, PhD
                </p>
                <div className="w-full space-y-4 border-t border-divider pt-6 text-left">
                  <div className="flex items-center justify-between">
                    <span className="text-caption text-content-secondary">Duration</span>
                    <span className="text-caption font-medium text-content-primary">
                      45 Minutes
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-caption text-content-secondary">Type</span>
                    <span className="text-caption font-medium text-content-primary">
                      ECG Review
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-caption text-content-secondary">Date</span>
                    <span className="text-caption font-medium text-content-primary">
                      Oct 24, 2023
                    </span>
                  </div>
                </div>
              </div>
            </Card>

            <div className="rounded-lg bg-primary p-6 text-white shadow-level-2">
              <h3 className="mb-4 text-overline uppercase tracking-widest text-white/70">
                Follow-up Recommendation
              </h3>
              <p className="mb-6 text-body-lg">
                "Scheduled a 24-hour Holter monitoring in 2 weeks to observe
                the PVC frequency during exercise."
              </p>
              <div className="flex items-center gap-4 rounded-md bg-white/10 p-4">
                <span className="material-symbols-outlined">event_repeat</span>
                <div>
                  <p className="text-caption">Suggested Window</p>
                  <p className="text-caption opacity-80">Nov 7 – Nov 10, 2023</p>
                </div>
              </div>
            </div>
          </aside>

          <div className="space-y-6 md:col-span-8">
            <Card>
              <div className="mb-6 flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">description</span>
                <h3 className="text-heading text-content-primary">Clinical Summary</h3>
              </div>
              <div className="space-y-6">
                <p className="text-body-lg leading-relaxed text-content-secondary">
                  Patient presents with intermittent palpitations, primarily
                  during rest. Upon review of the 12-hour ECG data, we observed
                  isolated premature ventricular contractions (PVCs) with a
                  total burden of{' '}
                  <span className="font-semibold text-content-primary">0.8%</span>.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-md border-l-4 border-primary bg-background p-4">
                    <p className="mb-1 text-caption text-content-secondary">
                      Mean Heart Rate
                    </p>
                    <p className="text-heading text-content-primary">72 BPM</p>
                  </div>
                  <div className="rounded-md border-l-4 border-primary bg-background p-4">
                    <p className="mb-1 text-caption text-content-secondary">
                      Sinus Rhythm
                    </p>
                    <p className="text-heading text-content-primary">Stable</p>
                  </div>
                </div>
                <p className="text-body text-content-secondary">
                  The rhythm remains predominantly sinus. No evidence of atrial
                  fibrillation or high-grade AV block was detected. The patient
                  is advised to reduce caffeine intake and maintain a hydration
                  log for the next 7 days.
                </p>
              </div>
            </Card>

            <Card padded={false} className="border-t-4 border-primary">
              <div className="flex items-center justify-between p-6 pb-0">
                <div className="flex items-center gap-3">
                  <span
                    className="material-symbols-outlined text-primary"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    medical_services
                  </span>
                  <h3 className="text-heading text-content-primary">Prescriptions</h3>
                </div>
                <span className="rounded-full bg-primary/10 px-3 py-1 text-caption text-primary">
                  {PRESCRIPTIONS.length} Active Items
                </span>
              </div>
              <div className="mt-4 divide-y divide-divider">
                {PRESCRIPTIONS.map((med) => (
                  <ListItem
                    key={med.title}
                    icon={med.icon}
                    iconTone="primary"
                    title={med.title}
                    subtitle={med.subtitle}
                    trailing={
                      <span className="text-caption text-content-secondary">
                        {med.duration}
                      </span>
                    }
                  />
                ))}
              </div>
              <div className="m-6 mt-2 flex items-start gap-3 rounded-md bg-background p-4">
                <span className="material-symbols-outlined mt-0.5 text-content-secondary">
                  info
                </span>
                <p className="text-caption italic text-content-secondary">
                  Pharmacy has been notified. You can pick up these medications
                  at your preferred branch or request delivery via profile
                  settings.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </main>

      <BottomNav active="doctors" />
    </div>
  );
}
