import CategoryGrid from '../components/CategoryGrid';
import OfflineCenters from '../components/OfflineCenters';
import StudyResources from '../components/StudyResources';

export default function CoursesPage({ onSelectCategory, onDefaultCourse }) {
  return (
    <div>
      <section className="bg-white border-b border-slate-200 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
            All Programs &amp; Batches
          </span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Explore QuantEdu Courses
          </h1>
          <p className="mt-2 max-w-2xl text-base text-slate-600">
            Filter by Competitive Exams, School Boards, or Tech &amp; Govt tracks.
            Click any card to preview batch pricing, start dates, and syllabus.
          </p>
        </div>
      </section>

      <CategoryGrid onSelectCategory={onSelectCategory} />
      <OfflineCenters onFindCenter={onDefaultCourse} />
      <StudyResources onOpenResource={onDefaultCourse} />
    </div>
  );
}
