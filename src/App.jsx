import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryGrid from './components/CategoryGrid';
import OfflineCenters from './components/OfflineCenters';
import StatsSection from './components/StatsSection';
import ResultsCarousel from './components/ResultsCarousel';
import StudyResources from './components/StudyResources';
import Testimonials from './components/Testimonials';
import AppBanner from './components/AppBanner';
import Footer from './components/Footer';
import CourseModal from './components/CourseModal';
import AboutPage from './pages/AboutPage';
import CoursesPage from './pages/CoursesPage';
import CareersPage from './pages/CareersPage';
import ContactPage from './pages/ContactPage';
import LegalPage from './pages/LegalPage';
import { COURSE_CATEGORIES } from './data/mockData';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState(null);

  const handleNavigate = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash && ['home', 'about', 'courses', 'careers', 'contact'].includes(hash)) {
      setCurrentPage(hash);
    }
  }, []);

  const handleDefaultCourse = () => {
    setSelectedCategory(COURSE_CATEGORIES[1]); // Aarambh JEE 2027
  };

  const renderPage = () => {
    if (currentPage.startsWith('legal:')) {
      const docKey = currentPage.replace('legal:', '');
      return <LegalPage docKey={docKey} onNavigate={handleNavigate} />;
    }

    switch (currentPage) {
      case 'about':
        return <AboutPage onNavigate={handleNavigate} />;
      case 'courses':
        return (
          <CoursesPage
            onSelectCategory={setSelectedCategory}
            onDefaultCourse={handleDefaultCourse}
          />
        );
      case 'careers':
        return <CareersPage />;
      case 'contact':
        return <ContactPage />;
      case 'home':
      default:
        return (
          <>
            <Hero onGetStarted={handleDefaultCourse} />
            <CategoryGrid onSelectCategory={setSelectedCategory} />
            <OfflineCenters onFindCenter={handleDefaultCourse} />
            <StatsSection />
            <ResultsCarousel />
            <StudyResources onOpenResource={handleDefaultCourse} />
            <Testimonials />
            <AppBanner />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased">
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenAuth={handleDefaultCourse}
        onSelectCourse={handleDefaultCourse}
      />

      <main>{renderPage()}</main>

      <Footer onNavigate={handleNavigate} />

      <CourseModal
        category={selectedCategory}
        onClose={() => setSelectedCategory(null)}
      />
    </div>
  );
}
