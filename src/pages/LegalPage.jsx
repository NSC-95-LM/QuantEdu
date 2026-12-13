import { ShieldCheck, ArrowLeft } from 'lucide-react';
import { LEGAL_DOCUMENTS } from '../data/pagesData';

export default function LegalPage({ docKey, onNavigate }) {
  const doc = LEGAL_DOCUMENTS[docKey] || LEGAL_DOCUMENTS['privacy-policy'];

  return (
    <div className="bg-slate-50 py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </button>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Legal &amp; Compliance</span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold text-slate-900">{doc.title}</h1>
          <p className="mt-1 text-xs text-slate-500">Last Updated: {doc.updated}</p>

          <div className="mt-8 space-y-6 border-t border-slate-100 pt-6">
            {doc.sections.map((sec) => (
              <div key={sec.heading}>
                <h2 className="text-lg font-bold text-slate-900">{sec.heading}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{sec.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
