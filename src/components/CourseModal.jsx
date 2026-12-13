import { useState } from 'react';
import { X, Calendar, Clock, Globe, CheckCircle2, Sparkles } from 'lucide-react';

export default function CourseModal({ category, onClose }) {
  const [enrolled, setEnrolled] = useState(false);

  if (!category) return null;
  const { batch } = category;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-900"
          aria-label="Close modal"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
          <Sparkles className="h-3.5 w-3.5 text-amber-500" />
          <span>{category.name}</span>
        </div>

        <h3 className="mt-3 text-2xl font-extrabold text-slate-900">
          {batch.name}
        </h3>
        <p className="mt-1 text-sm text-slate-600">{category.description}</p>

        {/* Key Metadata */}
        <div className="mt-5 grid grid-cols-3 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-indigo-600 shrink-0" />
            <div>
              <p className="text-slate-400">Starts</p>
              <p className="font-semibold text-slate-800">{batch.startDate}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-indigo-600 shrink-0" />
            <div>
              <p className="text-slate-400">Duration</p>
              <p className="font-semibold text-slate-800">{batch.duration}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Globe className="h-4 w-4 text-indigo-600 shrink-0" />
            <div>
              <p className="text-slate-400">Medium</p>
              <p className="font-semibold text-slate-800">{batch.language}</p>
            </div>
          </div>
        </div>

        {/* Syllabus Highlights */}
        <div className="mt-5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Syllabus &amp; Batch Highlights
          </h4>
          <ul className="mt-3 space-y-2">
            {batch.syllabus.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Footer CTA */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
          <div>
            <span className="text-2xl font-extrabold text-slate-900">
              {batch.price}
            </span>
            <span className="ml-2 text-sm text-slate-400 line-through">
              {batch.originalPrice}
            </span>
          </div>

          {enrolled ? (
            <div className="inline-flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-2.5 text-sm font-bold text-emerald-700">
              <CheckCircle2 className="h-4 w-4" />
              <span>Seat Reserved! Check your email.</span>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setEnrolled(true)}
              className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-700"
            >
              Enroll in {batch.name}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
