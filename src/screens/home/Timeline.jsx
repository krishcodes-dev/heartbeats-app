import {
  TopAppBar,
  TimelineGroup,
  HeroCard,
  Card,
  ListItem,
  Button,
  BottomNav,
} from '../../components';

/** Chronological activity history, grouped by day. Mock data only. */
export default function Timeline() {
  return (
    <div className="min-h-screen bg-background pb-32">
      <TopAppBar title="Timeline" />

      <main className="mx-auto max-w-2xl space-y-12 px-6 pt-6">
        <TimelineGroup icon="today" iconActive label="Today">
          <HeroCard
            statusLabel="Report Ready"
            statusTone="success"
            title="Everything looks normal."
            description="Reviewed by Dr. Sarah Patel."
            footer={
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button variant="primary" size="compact" className="flex-1">
                  View Report
                </Button>
                <Button variant="secondary" size="compact" className="flex-1">
                  Discuss this Report
                </Button>
              </div>
            }
          />
        </TimelineGroup>

        <TimelineGroup icon="event_repeat" label="Yesterday">
          <Card padded={false} elevation={1}>
            <ListItem
              icon="history"
              iconTone="primary"
              title="Recording Completed"
              subtitle="4:15 PM"
              trailing={
                <span className="rounded bg-primary/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                  24 Hours
                </span>
              }
            />
          </Card>
          <Card padded={false} elevation={1}>
            <ListItem
              icon="psychology"
              iconTone="primary"
              title="AI Analysis Started"
              subtitle="Status: Processing telemetry data"
              trailing={
                <span className="flex items-center gap-2 text-caption font-medium text-primary">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
                  In Progress
                </span>
              }
            />
          </Card>
        </TimelineGroup>

        <TimelineGroup icon="calendar_today" label="Monday">
          <Card className="space-y-6 border-l-4 border-primary/20">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-subheading text-content-primary">
                  Consultation Completed
                </h3>
                <p className="mt-1 text-body text-content-secondary">
                  Dr. Marcus Chen
                </p>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-md bg-background text-primary">
                <span className="material-symbols-outlined">videocam</span>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-md bg-background p-4">
              <span className="material-symbols-outlined mt-0.5 text-sm text-primary">
                info
              </span>
              <p className="text-caption italic text-content-secondary">
                "Follow-up recommended in 3 months. Maintain current activity
                levels."
              </p>
            </div>
            <button className="flex w-full items-center justify-center gap-2 rounded-md border-2 border-dashed border-surface-dim py-4 text-caption text-primary transition-colors hover:border-primary">
              <span className="material-symbols-outlined">download</span>
              Download Notes
            </button>
          </Card>
        </TimelineGroup>

        <TimelineGroup icon="history" label="Earlier" last>
          <Card padded={false} elevation={1}>
            <ListItem
              icon="account_balance_wallet"
              iconTone="primary"
              title="Credits Purchased"
              subtitle="Oct 24, 2023"
              trailing={
                <span className="text-caption font-bold text-primary">
                  +3 Interpretation Credits
                </span>
              }
            />
          </Card>
        </TimelineGroup>
      </main>

      <BottomNav active="reports" />
    </div>
  );
}
