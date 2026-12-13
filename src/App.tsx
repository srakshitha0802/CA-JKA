import {useCallback, useEffect, useState} from 'react';
import {Footer} from './components/Footer';
import {Navbar} from './components/Navbar';
import {normalizePath, type RoutePath} from './lib/router';
import {AboutPage} from './pages/AboutPage';
import {ContactPage} from './pages/ContactPage';
import {HomePage} from './pages/HomePage';
import {IndustriesPage} from './pages/IndustriesPage';
import {LeadershipPage} from './pages/LeadershipPage';
import {LegalPage} from './pages/LegalPage';
import {ServicesPage} from './pages/ServicesPage';

const PAGE_TITLES: Record<RoutePath, string> = {
  '/': 'Jitender Khushi and Associates | Chartered Accountants, Chennai',
  '/about': 'About Us | Jitender Khushi and Associates',
  '/services': 'Services | Jitender Khushi and Associates',
  '/industries': 'Industries | Jitender Khushi and Associates',
  '/leadership': 'Leadership | Jitender Khushi and Associates',
  '/contact': 'Contact Us | Jitender Khushi and Associates',
  '/privacy-policy': 'Privacy Policy | Jitender Khushi and Associates',
  '/terms': 'Terms & Conditions | Jitender Khushi and Associates',
};

export default function App() {
  const [currentPath, setCurrentPath] = useState<RoutePath>(() =>
    normalizePath(window.location.pathname),
  );
  const [selectedServiceId, setSelectedServiceId] = useState<string | undefined>(undefined);
  const [enquiryService, setEnquiryService] = useState<string>('Audit & Assurance');

  useEffect(() => {
    document.title = PAGE_TITLES[currentPath];
  }, [currentPath]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((path: RoutePath, serviceId?: string) => {
    setSelectedServiceId(serviceId);
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setCurrentPath(path);
    if (!serviceId) {
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  }, []);

  const handleBookService = useCallback(
    (serviceTitle: string) => {
      setEnquiryService(serviceTitle);
      navigate('/contact');
    },
    [navigate],
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F4ED] text-[#302C28]">
      <Navbar currentPath={currentPath} onNavigate={(path) => navigate(path)} />

      <main className="flex-1">
        {currentPath === '/' && <HomePage onNavigate={navigate} />}
        {currentPath === '/about' && <AboutPage onNavigate={navigate} />}
        {currentPath === '/services' && (
          <ServicesPage
            selectedServiceId={selectedServiceId}
            onNavigate={navigate}
            onBookService={handleBookService}
          />
        )}
        {currentPath === '/industries' && <IndustriesPage onNavigate={navigate} />}
        {currentPath === '/leadership' && <LeadershipPage onNavigate={navigate} />}
        {currentPath === '/contact' && <ContactPage defaultService={enquiryService} />}
        {currentPath === '/privacy-policy' && (
          <LegalPage mode="privacy" onNavigate={navigate} />
        )}
        {currentPath === '/terms' && <LegalPage mode="terms" onNavigate={navigate} />}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
