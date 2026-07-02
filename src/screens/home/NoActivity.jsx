import { TopAppBar, EmptyState, Button, BottomNav } from '../../components';

/** Empty state for the Timeline/Reports tab before a user's first recording. */
export default function NoActivity() {
  return (
    <div className="flex min-h-screen flex-col bg-background pb-32">
      <TopAppBar title="Timeline" />

      <main className="flex flex-1 flex-col items-center justify-center px-6 text-center">
        <EmptyState
          icon="history"
          title="No recent activity."
          description="When you record your first ECG, important updates will appear here."
        />
        <div className="mt-10 flex w-full max-w-xs flex-col items-center gap-2">
          <Button variant="primary">Start Recording</Button>
          <Button variant="ghost">View Health Dashboard</Button>
        </div>
      </main>

      <BottomNav active="reports" />
    </div>
  );
}
