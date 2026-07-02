import {
  TopAppBar,
  HeroCard,
  Button,
  ProgressStepList,
  StatTile,
  EcgWaveform,
  BottomNav,
} from '../../components';

const PROCESSING_STEPS = [
  {
    icon: 'check_circle',
    title: 'Uploading ECG',
    description: 'Completed at 10:42 AM',
    status: 'done',
  },
  {
    icon: 'sync',
    title: 'AI Analysis',
    description: 'Identifying patterns and calculating heart rate variability.',
    status: 'active',
  },
  {
    icon: 'hourglass_empty',
    title: 'Lab Review',
    description: 'A board-certified clinician will verify the AI findings.',
    status: 'pending',
  },
  {
    icon: 'description',
    title: 'Generating Report',
    description: 'Compiling insights into a PDF document.',
    status: 'pending',
  },
];

/**
 * The core Record flow, driven entirely by `recordingState`
 * ('live' | 'processing' | 'ready') rather than separate screens — mirrors
 * DESIGN.md's Record Screen Philosophy: connection, duration and status are
 * all the user needs, and the surface morphs rather than navigates.
 */
export default function Recording({
  recordingState = 'live',
  elapsed = '00:14:02',
  onStop,
}) {
  const showNav = recordingState !== 'live';

  return (
    <div className={`min-h-screen bg-background ${showNav ? 'pb-32' : ''}`}>
      <TopAppBar title="HeartBeats" />

      {recordingState === 'live' && (
        <main className="flex flex-col items-center justify-center px-6 py-16 text-center">
          <div className="mb-4 flex items-center justify-center gap-2">
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-success" />
            <span className="text-overline uppercase tracking-widest text-content-secondary">
              Live
            </span>
          </div>
          <h1 className="mb-12 text-display text-content-primary">Recording ECG</h1>

          <div className="mb-12 font-light text-[56px] tabular-nums leading-none tracking-tighter text-content-primary">
            {elapsed}
          </div>

          <div className="mb-12 w-full max-w-lg">
            <EcgWaveform className="h-24 w-full text-content-primary" strokeWidth={1.5} />
          </div>

          <div className="mb-12 flex flex-wrap items-center justify-center gap-8">
            <div className="flex items-center gap-2 text-content-secondary">
              <span className="material-symbols-outlined text-[18px]">battery_horiz_075</span>
              <span className="text-caption">84% Battery</span>
            </div>
            <div className="flex items-center gap-2 text-content-secondary">
              <span className="material-symbols-outlined text-[18px]">signal_cellular_alt</span>
              <span className="text-caption">Stable Signal</span>
            </div>
          </div>

          <Button variant="secondary" onClick={onStop} className="max-w-xs">
            Stop Recording
          </Button>
        </main>
      )}

      {recordingState === 'processing' && (
        <main className="mx-auto max-w-2xl px-6 py-12">
          <HeroCard
            statusLabel="Processing"
            statusTone="primary"
            title="Processing Report"
            description="Our clinical team is reviewing your data to ensure medical-grade accuracy."
          >
            <ProgressStepList steps={PROCESSING_STEPS} />
          </HeroCard>
          <p className="mt-8 text-center text-caption italic text-content-secondary">
            Estimated completion: 15-20 minutes. You'll be notified once your
            report is ready.
          </p>
        </main>
      )}

      {recordingState === 'ready' && (
        <main className="mx-auto max-w-2xl px-6 py-12">
          <HeroCard
            statusLabel="Report Ready"
            statusTone="success"
            title="Normal Sinus Rhythm"
            description="Based on our clinical-grade analysis, your heart rhythm shows a consistent pattern within the healthy range. No irregularities were detected during this recording session."
            footer={
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button variant="primary" className="flex-1">
                  View Full Report
                </Button>
                <Button variant="secondary" className="flex-1">
                  Share with Doctor
                </Button>
              </div>
            }
          />

          <div className="mt-6 grid grid-cols-2 gap-4">
            <StatTile icon="favorite" label="Avg Heart Rate" value="72 BPM" tone="primary" />
            <StatTile icon="check_circle" label="Safety Status" value="Optimal" tone="success" />
          </div>
        </main>
      )}

      {showNav && <BottomNav active="record" />}
    </div>
  );
}
