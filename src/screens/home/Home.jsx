import { TopAppBar, HeroCard, Card, ListItem, Button, BottomNav, EcgWaveform } from '../../components';

/**
 * Home dashboard. Built around one HeroCard instance whose content switches
 * entirely via the `heroState` prop ('default' | 'recording') — per the
 * Motion & Interaction System doc, "the card evolves, the screen stays."
 * All other data is mock/placeholder, passed in as props.
 */
export default function Home({
  heroState = 'default',
  latestReport = { title: 'Latest Report', timestamp: 'Today, 09:41 AM' },
  credits = 3,
  device = { name: 'Holter HB-402', connected: true, battery: 82 },
  upcomingConsultation = null,
}) {
  return (
    <div className="min-h-screen bg-background pb-32">
      <TopAppBar title="HeartBeats" />

      <main className="mx-auto max-w-md space-y-3 px-6 pt-4">
        {heroState === 'default' && (
          <HeroCard
            icon="favorite"
            iconTone="primary"
            title="Everything looks normal."
            description="Your last recorded ECG showed no signs of irregularities."
            footer={<Button variant="primary">Start New Recording</Button>}
          />
        )}

        {heroState === 'recording' && (
          <HeroCard
            footer={<Button variant="secondary">Cancel</Button>}
          >
            <div className="mb-6 flex h-32 items-center justify-center opacity-70">
              <EcgWaveform className="w-full max-w-[200px] text-primary" strokeWidth={1.5} />
            </div>
            <h3 className="mb-2 text-subheading text-content-primary">
              Recording…
            </h3>
            <p className="text-body text-content-secondary">02:14 remaining</p>
          </HeroCard>
        )}

        <Card padded={false} elevation={1}>
          <ListItem
            icon="description"
            title={latestReport.title}
            subtitle={latestReport.timestamp}
          />
        </Card>

        <Card padded={false} elevation={1}>
          <ListItem
            icon="medical_services"
            title="Clinical Interpretations"
            subtitle={`${credits} credits remaining`}
            trailing={
              <button className="text-caption font-medium text-primary hover:opacity-80">
                Get more
              </button>
            }
          />
        </Card>

        {upcomingConsultation && (
          <Card padded={false} elevation={1}>
            <ListItem
              icon="event_available"
              title="Upcoming Consultation"
              subtitle={`${upcomingConsultation.doctor} · ${upcomingConsultation.time}`}
            />
          </Card>
        )}

        <div className="flex items-center justify-between px-2 py-2">
          <div className="flex items-center gap-2">
            <span
              className={`h-2 w-2 rounded-full ${device.connected ? 'bg-success' : 'bg-content-tertiary'}`}
            />
            <span className="text-caption text-content-secondary">
              {device.name} {device.connected ? 'Connected' : 'Disconnected'}
            </span>
          </div>
          <div className="flex items-center gap-1 text-content-secondary">
            <span className="material-symbols-outlined text-[16px]">battery_5_bar</span>
            <span className="text-caption">{device.battery}%</span>
          </div>
        </div>
      </main>

      <BottomNav active="home" />
    </div>
  );
}
