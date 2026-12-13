import { GraduationCap } from 'lucide-react';
import { FOOTER_COLUMNS } from '../data/mockData';

const LEGAL_LINKS = [
  { id: 'privacy-policy', label: 'Privacy Policy' },
  { id: 'terms', label: 'Terms & Conditions' },
  { id: 'disclaimer', label: 'Disclaimer' },
  { id: 'copyright', label: 'Copyright' },
  { id: 'refund-policy', label: 'Refund & Cancellation Policy' },
  { id: 'grievance', label: 'Grievance Redressal' },
];

export default function Footer({ onNavigate }) {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-3 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2.5"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
                <GraduationCap className="h-5 w-5" />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white">
                Quant<span className="text-indigo-400">Edu</span>
              </span>
            </button>
            <p className="text-xs leading-relaxed text-slate-400">
              Accessible, structured, and affordable online &amp; hybrid learning
              for JEE, NEET, UPSC, School Boards, and Tech Careers across India.
            </p>
          </div>

          {/* Directory Columns */}
          <div className="lg:col-span-9 grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                  {col.title}
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link}>
                      <button
                        type="button"
                        onClick={() => onNavigate('courses')}
                        className="text-left text-xs text-slate-400 transition-colors hover:text-white"
                      >
                        {link}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Legalities Bar */}
        <div className="mt-12 border-t border-slate-800 pt-6">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-400">
            {LEGAL_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(`legal:${item.id}`)}
                className="transition-colors hover:text-white"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-slate-800/70 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} QuantEdu Learning Pvt. Ltd. All rights reserved.</p>
          <p>Built with precision for Indian learners.</p>
        </div>
      </div>
    </footer>
  );
}
