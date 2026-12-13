import { useState } from 'react';
import { MapPin, Building2, ArrowRight, CheckCircle2 } from 'lucide-react';
import { OFFLINE_CITIES } from '../data/mockData';

export default function OfflineCenters({ onFindCenter }) {
  const [selectedCity, setSelectedCity] = useState(OFFLINE_CITIES[0]);

  return (
    <section id="offline-centers" className="bg-slate-900 py-16 text-white sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Info */}
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3.5 py-1.5 text-xs font-semibold text-indigo-300">
              <Building2 className="h-3.5 w-3.5 text-amber-400" />
              <span>QuantEdu VidyaKendras • 100+ Hybrid Hubs</span>
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Experience Hybrid Learning at Our Offline Centers
            </h2>

            <p className="text-base leading-relaxed text-slate-300">
              Combine the discipline of physical classrooms with QuantEdu’s digital
              doubt-solving, smart-board lectures, and proctored CBT test labs.
            </p>

            <ul className="space-y-2.5 text-sm text-slate-300">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0" />
                <span>In-person mentorship & dedicated library zones</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0" />
                <span>Weekly offline OMR & CBT mock tests</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0" />
                <span>Recorded backup of every classroom session</span>
              </li>
            </ul>

            <div className="pt-2">
              <button
                type="button"
                onClick={onFindCenter}
                className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-md transition-all hover:bg-amber-400"
              >
                <MapPin className="h-4 w-4" />
                <span>Find a Center in {selectedCity.city}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right City Selector Grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {OFFLINE_CITIES.map((item) => {
                const isSelected = selectedCity.city === item.city;
                return (
                  <button
                    key={item.city}
                    type="button"
                    onClick={() => setSelectedCity(item)}
                    className={`group rounded-2xl border p-5 text-left transition-all ${
                      isSelected
                        ? 'border-amber-400 bg-slate-800 shadow-lg shadow-amber-500/10'
                        : 'border-slate-800 bg-slate-800/50 hover:border-slate-700 hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <MapPin
                        className={`h-5 w-5 ${
                          isSelected ? 'text-amber-400' : 'text-indigo-400'
                        }`}
                      />
                      <span className="rounded-full bg-slate-700/80 px-2.5 py-0.5 text-[11px] font-semibold text-slate-200">
                        {item.centers} Centers
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-white">{item.city}</h3>
                    <p className="mt-1 text-xs text-slate-400">{item.tag}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
