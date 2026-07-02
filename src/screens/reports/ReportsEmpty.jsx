import { TopAppBar, StatusResult, Button, BottomNav } from '../../components';

/** Reports list before the user's first recording exists. */
export default function ReportsEmpty() {
  return (
    <div className="flex min-h-screen flex-col bg-background pb-32">
      <TopAppBar title="HeartBeats" />

      <main className="flex flex-1 flex-col items-center justify-center px-6">
        <StatusResult
          icon="description"
          tone="neutral"
          title="No reports yet."
          description="Your clinical history will appear here once you perform your first recording."
        >
          <Button variant="primary">Start Recording</Button>
        </StatusResult>
      </main>

      <BottomNav active="reports" />
    </div>
  );
}
