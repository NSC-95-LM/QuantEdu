import { Smartphone, CheckCircle2, Download } from 'lucide-react';

const APP_PERKS = [
  'Offline video downloads for uninterrupted study anywhere',
  'Real-time progress analytics & weak-topic heatmaps',
  'Instant 24/7 photo-based doubt resolution',
];

export default function AppBanner() {
  return (
    <section className="bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-slate-900 p-8 text-white shadow-xl sm:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-amber-300">
                <Smartphone className="h-3.5 w-3.5" />
                <span>QuantEdu Mobile App</span>
              </div>

              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Carry Your Classroom in Your Pocket
              </h2>

              <ul className="space-y-2.5 text-sm text-indigo-100">
                {APP_PERKS.map((perk) => (
                  <li key={perk} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  className="inline-flex items-center gap-2.5 rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-900 shadow-sm transition-transform hover:scale-[1.02]"
                >
                  <Download className="h-4 w-4 text-indigo-600" />
                  <span>Get it on Google Play</span>
                </button>
                <button
                  type="button"
                  className="inline-flex items-center gap-2.5 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                >
                  <Download className="h-4 w-4 text-amber-300" />
                  <span>Download on App Store</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="w-full max-w-xs rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md">
                <div className="flex items-center justify-between border-b border-white/15 pb-3">
                  <span className="text-xs font-semibold text-indigo-100">
                    Daily Streak
                  </span>
                  <span className="rounded-full bg-amber-400 px-2.5 py-0.5 text-[11px] font-bold text-slate-950">
                    14 Days
                  </span>
                </div>
                <div className="mt-4 space-y-3">
                  <div className="rounded-xl bg-white/10 p-3">
                    <p className="text-xs text-indigo-200">Next Live Class</p>
                    <p className="mt-0.5 text-sm font-bold">
                      Electrostatics • 5:00 PM
                    </p>
                  </div>
                  <div className="rounded-xl bg-white/10 p-3">
                    <p className="text-xs text-indigo-200">Mock Test Accuracy</p>
                    <p className="mt-0.5 text-sm font-bold text-emerald-300">
                      88.4% (+6.2% this week)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
