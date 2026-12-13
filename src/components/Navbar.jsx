import { useState, useRef, useEffect } from 'react';
import {
  ChevronDown,
  Search,
  Menu,
  X,
  GraduationCap,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { MEGA_MENU_CATEGORIES } from '../data/mockData';

const NAV_PAGES = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'courses', label: 'Courses' },
  { id: 'careers', label: 'Careers' },
  { id: 'contact', label: 'Contact Us' },
];

export default function Navbar({ currentPage, onNavigate, onOpenAuth, onSelectCourse }) {
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const menuRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMegaOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Logo + Mega-Menu */}
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2.5 group"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm transition-transform group-hover:scale-105">
              <GraduationCap className="h-5 w-5" />
            </div>
            <span className="text-xl font-extrabold tracking-tight text-slate-900">
              Quant<span className="text-indigo-600">Edu</span>
            </span>
          </button>

          {/* Mega-Menu Trigger (Desktop) */}
          <div
            ref={menuRef}
            className="relative hidden lg:block"
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
          >
            <button
              type="button"
              onClick={() => setMegaOpen((prev) => !prev)}
              className={`flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-sm font-semibold transition-all ${
                megaOpen
                  ? 'border-indigo-200 bg-indigo-50 text-indigo-700'
                  : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-indigo-200 hover:bg-indigo-50/50 hover:text-indigo-600'
              }`}
            >
              <span>Explore Courses</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  megaOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {/* Mega-Menu Dropdown */}
            {megaOpen && (
              <div className="absolute left-0 top-full pt-2 w-[780px] z-50">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/10">
                  <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-600">
                      <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                      <span>Structured Learning Tracks</span>
                    </div>
                    <a
                      href="#categories"
                      onClick={() => setMegaOpen(false)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
                    >
                      View all batches <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    {MEGA_MENU_CATEGORIES.map((cat) => (
                      <div key={cat.id} className="space-y-2.5">
                        <div>
                          <h4 className="text-sm font-bold text-slate-900">{cat.title}</h4>
                          <p className="text-xs text-slate-500">{cat.description}</p>
                        </div>
                        <ul className="space-y-1.5">
                          {cat.items.map((item) => (
                            <li key={item.name}>
                              <button
                                type="button"
                                onClick={() => {
                                  setMegaOpen(false);
                                  onSelectCourse?.();
                                }}
                                className="flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-sm text-slate-700 transition-colors hover:bg-slate-50 hover:text-indigo-600"
                              >
                                <span className="font-medium">{item.name}</span>
                                <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-500">
                                  {item.tag}
                                </span>
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Center Links (Desktop) */}
        <nav className="hidden xl:flex items-center gap-6">
          {NAV_PAGES.map((page) => (
            <button
              key={page.id}
              type="button"
              onClick={() => onNavigate(page.id)}
              className={`text-sm font-semibold transition-colors ${
                currentPage === page.id
                  ? 'text-indigo-600'
                  : 'text-slate-600 hover:text-indigo-600'
              }`}
            >
              {page.label}
            </button>
          ))}
        </nav>

        {/* Right: Search + Login/Register CTA */}
        <div className="flex items-center gap-3">
          {searchOpen ? (
            <div className="hidden sm:flex items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search JEE, NEET, UPSC..."
                className="ml-2 w-40 bg-transparent text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
                autoFocus
              />
              <button
                type="button"
                onClick={() => {
                  setSearchOpen(false);
                  setSearchQuery('');
                }}
                className="ml-1 text-slate-400 hover:text-slate-600"
                aria-label="Close search"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
              aria-label="Search courses"
            >
              <Search className="h-4 w-4" />
            </button>
          )}

          <button
            type="button"
            onClick={onOpenAuth}
            className="hidden sm:inline-flex items-center justify-center rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-700 hover:shadow-md active:scale-[0.99]"
          >
            Login / Register
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-700 lg:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Explore Courses
            </p>
            <div className="grid grid-cols-2 gap-2">
              {MEGA_MENU_CATEGORIES.map((cat) => (
                <a
                  key={cat.id}
                  href="#categories"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800"
                >
                  {cat.title}
                </a>
              ))}
            </div>

            <div className="border-t border-slate-100 pt-3 flex flex-col gap-2">
              {NAV_PAGES.map((page) => (
                <button
                  key={page.id}
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onNavigate(page.id);
                  }}
                  className={`rounded-lg px-2 py-1.5 text-left text-sm font-semibold ${
                    currentPage === page.id
                      ? 'bg-indigo-50 text-indigo-600'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {page.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAuth?.();
              }}
              className="mt-2 w-full rounded-xl bg-indigo-600 py-2.5 text-sm font-semibold text-white"
            >
              Login / Register
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
