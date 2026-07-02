import {
  OnboardingHeader,
  StatusChip,
  StatTile,
  Card,
  Avatar,
  EcgWaveform,
  Button,
  BottomNav,
} from '../../components';

/** Full clinical detail view for a single ECG report. */
export default function ReportDetails({ onBack }) {
  return (
    <div className="min-h-screen bg-background pb-32">
      <OnboardingHeader
        onBack={onBack}
        title="ECG Report"
        trailing={
          <span className="rounded-full bg-background px-3 py-1 text-caption text-content-secondary">
            Dec 12, 2023
          </span>
        }
      />

      <main className="mx-auto max-w-2xl space-y-10 px-6 pt-4">
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-content-secondary">
            <span className="material-symbols-outlined text-[20px]">check_circle</span>
            <span className="text-overline uppercase tracking-widest">
              Analysis Complete
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            <StatusChip tone="primary">✓ AI Analysed</StatusChip>
            <StatusChip tone="primary">✓ Clinically Reviewed</StatusChip>
          </div>
          <div>
            <h2 className="text-display text-content-primary">
              Everything looks normal.
            </h2>
            <div className="mt-2 flex items-center gap-2">
              <span className="text-caption font-bold uppercase tracking-wider text-content-secondary">
                Clinical Result:
              </span>
              <span className="text-body-lg font-semibold text-content-primary">
                Normal Sinus Rhythm
              </span>
            </div>
          </div>
          <p className="max-w-2xl text-body-lg text-content-secondary">
            No significant rhythm abnormalities were detected during this
            recording. Your heart activity appears stable and consistent with
            standard clinical baseline parameters for a 30-second resting
            period.
          </p>
        </section>

        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <StatTile
            label="Avg Heart Rate"
            value="72 bpm"
            caption="Within normal range"
            progress={72}
            tone="primary"
          />
          <StatTile label="Min Heart Rate" value="62 bpm" progress={62} tone="neutral" />
          <StatTile label="Max Heart Rate" value="112 bpm" progress={100} tone="warning" />
        </section>

        <section>
          <Card padded={false} className="overflow-hidden">
            <div className="flex items-center justify-between border-b border-divider bg-background px-6 py-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-content-secondary">
                  monitor_heart
                </span>
                <span className="text-caption font-semibold text-content-primary">
                  Live Trace Preview
                </span>
              </div>
              <span className="text-caption italic text-content-secondary">
                30 second preview
              </span>
            </div>
            <div className="flex h-40 items-center justify-center px-4">
              <EcgWaveform className="h-24 w-full text-primary" strokeWidth={1.5} />
            </div>
            <div className="flex justify-center border-t border-divider bg-background p-4">
              <button className="flex items-center gap-2 text-caption font-medium text-primary hover:underline">
                View Full Strip
                <span className="material-symbols-outlined text-[16px]">open_in_full</span>
              </button>
            </div>
          </Card>
        </section>

        <section>
          <Card className="space-y-6 bg-background">
            <div className="flex items-center gap-3">
              <Avatar
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200"
                size="lg"
              />
              <div>
                <h3 className="text-body-lg font-bold text-content-primary">
                  Dr. Elena Rodriguez
                </h3>
                <p className="text-caption text-content-secondary">
                  Senior Cardiologist · St. Jude Medical
                </p>
                <p className="mt-1 text-caption font-medium text-primary">
                  Reviewed Today at 10:42 AM
                </p>
              </div>
            </div>
            <div className="rounded-md border border-divider bg-surface p-4 italic text-content-secondary">
              "ECG demonstrates stable sinus rhythm with no evidence of ectopy
              or conduction delay. Heart rate variability is within normal
              limits. No further intervention is required at this time."
            </div>
            <StatusChip tone="primary" icon="verified_user">
              Clinically Verified
            </StatusChip>
          </Card>
        </section>

        <section className="flex flex-col gap-4 border-t border-divider pt-6 sm:flex-row">
          <Button variant="primary" size="compact" className="flex-1">
            Download PDF
          </Button>
          <Button variant="secondary" size="compact" className="flex-1">
            Share with Doctor
          </Button>
          <Button variant="ghost" size="compact" className="flex-1">
            Discuss this Report
          </Button>
        </section>
      </main>

      <BottomNav active="reports" />
    </div>
  );
}
