import { GraduationCap, Target, Users, Award } from 'lucide-react';
import { ABOUT_VALUES, LEADERSHIP_TEAM } from '../data/pagesData';
import StatsSection from '../components/StatsSection';

export default function AboutPage({ onNavigate }) {
  return (
    <div className="bg-white">
      {/* Header Banner */}
      <section className="bg-slate-50 border-b border-slate-200 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
              <GraduationCap className="h-3.5 w-3.5" />
              <span>About QuantEdu</span>
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Democratizing Quality Education Across Bharat
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              Founded with a mission to make structured, mentor-led preparation
              accessible to every student—whether in a metro city or a tier-3 town—QuantEdu
              combines India’s finest educators with adaptive technology.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT_VALUES.map((val) => (
              <div
                key={val.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <Target className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900">{val.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StatsSection />

      {/* Leadership */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                Academic &amp; Tech Leadership
              </span>
              <h2 className="mt-2 text-3xl font-extrabold text-slate-900">
                Led by Educators &amp; Engineers
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('careers')}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              <Users className="h-4 w-4" />
              <span>Join Our Team</span>
            </button>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {LEADERSHIP_TEAM.map((leader) => (
              <div
                key={leader.name}
                className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 text-lg font-bold text-white">
                  {leader.name
                    .split(' ')
                    .map((n) => n[0])
                    .slice(0, 2)
                    .join('')}
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900">
                  {leader.name}
                </h3>
                <p className="mt-1 text-xs font-semibold text-indigo-600">
                  {leader.role}
                </p>
                <p className="mt-2 inline-flex items-center gap-1 text-xs text-slate-500">
                  <Award className="h-3.5 w-3.5 text-amber-500" />
                  {leader.bg}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
