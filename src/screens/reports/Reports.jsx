import { TopAppBar, ChipSelect, ReportCard, TimelineGroup, BottomNav } from '../../components';

const PREVIOUS_REPORTS = [
  {
    date: 'Nov 28, 2023',
    title: 'Potential Bradycardia',
    metricLabel: 'Doctor Reviewed',
    metricValue: '62 bpm',
    metricTone: 'neutral',
  },
  {
    date: 'Nov 15, 2023',
    title: 'Normal Sinus Rhythm',
    metricLabel: 'System Analysis',
    metricValue: '75 bpm',
    metricTone: 'neutral',
  },
  {
    date: 'Oct 30, 2023',
    title: 'Tachycardia Episode',
    metricLabel: 'Requires Attention',
    metricValue: '112 bpm',
    metricTone: 'error',
  },
];

/** Reports list: featured latest report + grouped report history. */
export default function Reports({
  credits = 3,
  latestReport = {
    date: 'December 12, 2023',
    title: 'Normal Sinus Rhythm',
    statusLabel: 'Completed',
    statusTone: 'primary',
    stats: [
      { label: 'Duration', value: '30s' },
      { label: 'Avg Heart Rate', value: '72 bpm' },
      { label: 'Stability', value: 'Optimal' },
    ],
  },
  previousReports = PREVIOUS_REPORTS,
}) {
  return (
    <div className="min-h-screen bg-background pb-32">
      <TopAppBar title="HeartBeats" />

      <main className="mx-auto max-w-2xl space-y-10 px-6 pt-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="mb-2 text-display text-content-primary">Reports</h1>
            <div className="flex items-center gap-2 text-content-secondary">
              <span className="material-symbols-outlined text-[20px]">token</span>
              <span className="text-overline uppercase tracking-wider">
                {credits} Credits Remaining
              </span>
            </div>
          </div>
        </div>

        <ChipSelect options={['All', 'Processing', 'Completed']} defaultValue="All" />

        <section className="space-y-4">
          <h3 className="text-overline uppercase tracking-[0.2em] text-content-secondary">
            Latest Report
          </h3>
          <ReportCard featured {...latestReport} />
        </section>

        <TimelineGroup icon="history" label="Previous Reports" last>
          {previousReports.map((report) => (
            <ReportCard key={report.title} {...report} />
          ))}
        </TimelineGroup>
      </main>

      <BottomNav active="reports" />
    </div>
  );
}
