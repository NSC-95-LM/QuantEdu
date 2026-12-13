import { useState } from 'react';
import { Briefcase, MapPin, Clock, CheckCircle2, ArrowRight } from 'lucide-react';
import { CAREERS_OPENINGS } from '../data/pagesData';

export default function CareersPage() {
  const [appliedId, setAppliedId] = useState(null);

  return (
    <div className="bg-white">
      <section className="bg-slate-900 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-semibold text-indigo-300">
              <Briefcase className="h-3.5 w-3.5 text-amber-400" />
              <span>Careers at QuantEdu</span>
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
              Build the Future of Indian Education
            </h1>
            <p className="mt-4 text-base text-slate-300 sm:text-lg">
              We’re hiring passionate educators, curriculum designers, and software
              engineers who care deeply about student outcomes.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-slate-900">Open Positions</h2>
          <p className="mt-1 text-sm text-slate-600">
            Apply directly to any role below—our talent team responds within 3 business days.
          </p>

          <div className="mt-8 space-y-4">
            {CAREERS_OPENINGS.map((job) => {
              const isApplied = appliedId === job.id;
              return (
                <div
                  key={job.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center"
                >
                  <div>
                    <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
                      {job.department}
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-slate-900">
                      {job.title}
                    </h3>
                    <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {job.location}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {job.type} • {job.experience}
                      </span>
                    </div>
                  </div>

                  {isApplied ? (
                    <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-700">
                      <CheckCircle2 className="h-4 w-4" />
                      Application Submitted
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setAppliedId(job.id)}
                      className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
                    >
                      <span>Apply Now</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
