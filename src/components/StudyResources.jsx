import { BookMarked, FileCheck2, FileDown, ArrowRight } from 'lucide-react';
import { STUDY_RESOURCES } from '../data/mockData';

const ICON_MAP = {
  BookMarked,
  FileCheck2,
  FileDown,
};

const ACCENT_CLASSES = {
  indigo: 'bg-indigo-50 text-indigo-600 border-indigo-100',
  amber: 'bg-amber-50 text-amber-600 border-amber-100',
  emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100',
};

export default function StudyResources({ onOpenResource }) {
  return (
    <section id="resources" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
            Free Study Resources Hub
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Everything You Need to Revise Faster
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Access high-yield NCERT solutions, curated reference books, and formula
            sheets—100% free for all students.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {STUDY_RESOURCES.map((res) => {
            const Icon = ICON_MAP[res.iconName] || BookMarked;
            return (
              <div
                key={res.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/50 p-6 transition-all hover:-translate-y-1 hover:border-indigo-200 hover:bg-white hover:shadow-lg hover:shadow-slate-900/5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl border ${
                        ACCENT_CLASSES[res.accent]
                      }`}
                    >
                      <Icon className="h-7 w-7" />
                    </div>
                    <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700">
                      {res.badge}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-slate-900">
                    {res.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {res.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenResource?.(res)}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 transition-colors hover:text-indigo-700"
                >
                  <span>{res.cta}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
