import { TopAppBar, AlertCard, Button, Card, Avatar, BottomNav } from '../../components';

/** High-priority device/health notices, plus a quiet live-activity snapshot. */
export default function CriticalAlerts() {
  return (
    <div className="min-h-screen bg-background pb-32">
      <TopAppBar title="HeartBeats" />

      <main className="mx-auto max-w-2xl space-y-8 px-6 pt-6">
        <section className="space-y-4">
          <AlertCard
            icon="error"
            tone="error"
            label="High Priority"
            title="Sensor Connection Lost"
            description="Your Holter is no longer sending data. Ensure it is within range and powered on."
          >
            <Button variant="primary" size="compact">
              Reconnect Device
            </Button>
            <Button variant="ghost" size="compact">
              Troubleshoot
            </Button>
          </AlertCard>

          <AlertCard
            icon="battery_alert"
            tone="warning"
            label="Maintenance Required"
            title="Low Battery Alert"
            description="Sensor has 5% battery remaining. Charge your device to continue monitoring."
            progress={{ value: 5, label: '5% Critical Capacity' }}
          />
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-divider pb-4">
            <h3 className="text-heading text-content-primary">Live Activity</h3>
            <span className="text-caption text-content-secondary">
              Last updated 2m ago
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Card>
              <div className="mb-6 flex items-center justify-between">
                <span className="text-overline uppercase tracking-widest text-content-secondary">
                  Heart Rate
                </span>
                <span className="material-symbols-outlined text-content-secondary">
                  ecg_heart
                </span>
              </div>
              <div className="mb-6 flex items-baseline gap-2">
                <span className="text-display text-content-tertiary">--</span>
                <span className="text-body text-content-secondary">BPM</span>
              </div>
              <div className="flex h-16 items-end gap-1">
                {[4, 6, 5, 8, 4].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-full bg-surface-dim opacity-60"
                    style={{ height: `${h * 8}px` }}
                  />
                ))}
              </div>
            </Card>

            <Card className="flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Avatar initials="JV" size="md" />
                  <div>
                    <p className="text-caption text-content-primary">
                      Dr. Julian Vance
                    </p>
                    <p className="text-[11px] uppercase text-content-secondary">
                      Cardiology Resident
                    </p>
                  </div>
                </div>
                <p className="text-body italic text-content-secondary">
                  "Waiting for sensor data to sync before finalizing today's
                  cardiac report."
                </p>
              </div>
              <button className="mt-4 flex items-center gap-2 text-caption text-primary hover:underline">
                View Chat History
                <span className="material-symbols-outlined text-sm">
                  arrow_forward
                </span>
              </button>
            </Card>
          </div>
        </section>
      </main>

      <BottomNav active="home" />
    </div>
  );
}
