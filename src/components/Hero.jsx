import { useState, useEffect } from 'react';
import {
  ArrowRight,
  PlayCircle,
  Radio,
  FileText,
  MessageSquareHeart,
  MapPin,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { HERO_SLIDES } from '../data/mockData';

const FEATURE_STRIP = [
  {
    title: 'Daily Live Classes',
    desc: 'Interactive & recorded',
    icon: Radio,
    color: 'text-indigo-600 bg-indigo-50',
  },
  {
    title: '10M+ Practice Tests',
    desc: 'Sample papers & PYQs',
    icon: FileText,
    color: 'text-amber-600 bg-amber-50',
  },
  {
    title: '24/7 Doubt Engine',
    desc: 'Instant mentor support',
    icon: MessageSquareHeart,
    color: 'text-emerald-600 bg-emerald-50',
  },
  {
    title: '100+ Offline Hubs',
    desc: 'Hybrid learning centers',
    icon: MapPin,
    color: 'text-rose-600 bg-rose-50',
  },
];

export default function Hero({ onGetStarted }) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[activeSlide];

  return (
    <section className="relative bg-gradient-to-b from-slate-50 via-white to-white pb-16 pt-10 sm:pt-14 lg:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/80 px-3.5 py-1.5 text-xs font-semibold text-indigo-700">
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              <span>India’s Most Trusted Academic Learning Platform</span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
              Accessible, Structured Learning for{' '}
              <span className="text-indigo-600">Every Ambition</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Master JEE, NEET, UPSC, School Boards, and Tech Skills with live
              mentorship from India’s top educators, affordable batches, and
              precision test analytics.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={onGetStarted}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-indigo-600/20 transition-all hover:bg-indigo-700 hover:shadow-lg active:scale-[0.99]"
              >
                <span>Start Learning Free</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href="#categories"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-sm font-semibold text-slate-700 transition-colors hover:border-indigo-200 hover:bg-slate-50 hover:text-indigo-600"
              >
                <PlayCircle className="h-4 w-4 text-indigo-600" />
                <span>Explore Batches</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs font-medium text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                15M+ Active Learners
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                Scholarships up to 90%
              </span>
            </div>
          </div>

          {/* Right Column: Interactive Hero Carousel */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-8">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-full bg-amber-100 px-3 py-1 text-xs font-bold tracking-wide text-amber-800">
                  {current.badge}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveSlide((prev) =>
                        prev === 0 ? HERO_SLIDES.length - 1 : prev - 1
                      )
                    }
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-900"
                    aria-label="Previous slide"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)
                    }
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-900"
                    aria-label="Next slide"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                  {current.title}
                </h2>
                <p className="text-sm leading-relaxed text-slate-600">
                  {current.subtitle}
                </p>
              </div>

              <div className="mt-5 rounded-xl border border-slate-100 bg-slate-50 p-4 space-y-2">
                <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                  <span>Lead Mentor</span>
                  <span className="font-semibold text-slate-800">{current.mentor}</span>
                </div>
                <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                  <span>Schedule</span>
                  <span className="font-semibold text-indigo-600">{current.starts}</span>
                </div>
                <div className="border-t border-slate-200/70 pt-2 text-xs font-medium text-slate-700">
                  {current.highlight}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between">
                <div>
                  <span className="text-2xl font-extrabold text-slate-900">
                    {current.price}
                  </span>
                  <span className="ml-2 text-sm text-slate-400 line-through">
                    {current.originalPrice}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onGetStarted}
                  className="rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-600"
                >
                  Enroll Now
                </button>
              </div>

              {/* Slide Dots */}
              <div className="mt-5 flex items-center justify-center gap-2">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all ${
                      idx === activeSlide
                        ? 'w-6 bg-indigo-600'
                        : 'w-2 bg-slate-200 hover:bg-slate-300'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Floating 4-Column Feature Strip */}
        <div className="mt-12 lg:mt-16">
          <div className="grid grid-cols-1 gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-lg shadow-slate-900/5 sm:grid-cols-2 lg:grid-cols-4 lg:p-6">
            {FEATURE_STRIP.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-center gap-4 rounded-xl p-2 transition-colors hover:bg-slate-50"
                >
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${item.color}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                    <p className="text-xs text-slate-500">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
