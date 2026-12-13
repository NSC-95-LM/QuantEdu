import { useState } from 'react';
import { Award, Trophy } from 'lucide-react';
import { TOPPERS_DATA } from '../data/mockData';

const RESULT_TABS = ['All Results', 'Engineering', 'Medical', 'Boards', 'GATE/UPSC'];

export default function ResultsCarousel() {
  const [activeTab, setActiveTab] = useState('All Results');

  const filteredToppers =
    activeTab === 'All Results'
      ? TOPPERS_DATA
      : TOPPERS_DATA.filter((t) => t.category === activeTab);

  return (
    <section id="results" className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600">
              <Trophy className="h-4 w-4 text-amber-500" />
              <span>Proven Track Record</span>
            </div>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Our Toppers &amp; Rankers
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Celebrating students who turned consistent effort into top All-India Ranks.
            </p>
          </div>

          {/* Horizontal Scrollable Filter Tabs */}
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
            {RESULT_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`shrink-0 rounded-xl px-4 py-2 text-sm font-semibold transition-all ${
                  activeTab === tab
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-indigo-200 hover:text-indigo-600'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Ranker Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredToppers.map((student) => (
            <div
              key={student.id}
              className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:border-indigo-200 hover:shadow-lg hover:shadow-slate-900/5"
            >
              <div
                className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-lg font-extrabold text-white shadow-sm ${student.avatarBg}`}
              >
                {student.initials}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-extrabold text-amber-800">
                    <Award className="h-3 w-3" />
                    {student.rank}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    {student.score}
                  </span>
                </div>

                <h3 className="mt-2 truncate text-lg font-bold text-slate-900">
                  {student.name}
                </h3>
                <p className="text-xs font-semibold text-indigo-600">{student.exam}</p>
                <p className="mt-0.5 text-xs text-slate-500">{student.batch}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
