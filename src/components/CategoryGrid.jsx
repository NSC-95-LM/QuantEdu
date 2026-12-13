import { useState } from 'react';
import {
  Stethoscope,
  Atom,
  BookOpen,
  Landmark,
  Briefcase,
  Code2,
  ArrowRight,
} from 'lucide-react';
import { COURSE_CATEGORIES } from '../data/mockData';

const ICON_MAP = {
  Stethoscope,
  Atom,
  BookOpen,
  Landmark,
  Briefcase,
  Code2,
};

const FILTER_TABS = ['All', 'Competitive', 'School', 'Govt & Tech'];

export default function CategoryGrid({ onSelectCategory }) {
  const [activeTab, setActiveTab] = useState('All');

  const filtered =
    activeTab === 'All'
      ? COURSE_CATEGORIES
      : COURSE_CATEGORIES.filter((c) => c.filterGroup === activeTab);

  return (
    <section id="categories" className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Exam & Course Categories
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Choose Your Learning Goal
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Structured year-long batches, crash courses, and skill cohorts tailored
              for every stage of your academic journey.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`rounded-xl px-4 py-2 text-sm font-semibold transition-all ${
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

        {/* 3x2 Card Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((category) => {
            const Icon = ICON_MAP[category.iconName] || BookOpen;
            return (
              <div
                key={category.id}
                onClick={() => onSelectCategory(category)}
                className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg hover:shadow-slate-900/5"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl border ${category.accentBg}`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                      {category.batch.price} onwards
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {category.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {category.description}
                  </p>

                  {/* Quick-Jump Pills */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {category.pills.map((pill) => (
                      <span
                        key={pill}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
                      >
                        {pill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-sm font-semibold text-indigo-600">
                    Explore Category
                  </span>
                  <ArrowRight className="h-4 w-4 text-indigo-600 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
