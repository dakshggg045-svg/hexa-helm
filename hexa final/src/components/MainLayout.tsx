import { useEffect, useRef } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import AIHelper from './AIHelper';
import ProtectedRoute from './ProtectedRoute';
import Home from '../pages/Home';
import Services from '../pages/Services';
import Booking from '../pages/Booking';
import Contact from '../pages/Contact';
import UserDashboard from '../pages/UserDashboard';

function ScrollAnimations() {
  const { pathname } = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => {
      // Scroll reveal observer
      const revealElements = document.querySelectorAll(
        '.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .scroll-reveal-scale, .scroll-blur-reveal'
      );

      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const delay = entry.target.getAttribute('data-delay');
              if (delay) {
                setTimeout(() => entry.target.classList.add('visible'), parseInt(delay));
              } else {
                entry.target.classList.add('visible');
              }
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
      );

      revealElements.forEach((el) => {
        el.classList.remove('visible');
        revealObserver.observe(el);
      });

      // Parallax scroll handler
      const parallaxElements = document.querySelectorAll('.parallax-section');
      const handleScroll = () => {
        const scrollY = window.scrollY;
        parallaxElements.forEach((el) => {
          const rect = el.getBoundingClientRect();
          const speed = parseFloat(el.getAttribute('data-speed') || '0.15');
          const offset = (rect.top + scrollY - window.innerHeight / 2) * speed;
          (el as HTMLElement).style.transform = `translateY(${offset}px)`;
        });
      };

      if (parallaxElements.length > 0) {
        window.addEventListener('scroll', handleScroll, { passive: true });
      }

      return () => {
        revealObserver.disconnect();
        window.removeEventListener('scroll', handleScroll);
      };
    }, 100);

    return () => clearTimeout(timer);
  }, [pathname]);

  return null;
}

function PageWrapper({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.classList.remove('page-transition');
    void el.offsetWidth; // force reflow
    el.classList.add('page-transition');
  }, [pathname]);

  return (
    <div ref={ref} className="page-transition">
      {children}
    </div>
  );
}

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#0B0F1A] transition-colors duration-300">
      <Header />
      <ScrollAnimations />
      <main className="flex-1">
        <PageWrapper>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/contact" element={<Contact />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <UserDashboard />
                </ProtectedRoute>
              }
            />
          </Routes>
        </PageWrapper>
      </main>
      <Footer />
      <AIHelper />
    </div>
  );
}
