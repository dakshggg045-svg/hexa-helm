import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useScrollContext } from '../context/ScrollContext';

export default function ScrollToTop() {
  const { pathname } = useLocation();
  const { consumePendingSection } = useScrollContext();

  useEffect(() => {
    // Small delay to let the new page render its DOM nodes
    const timer = setTimeout(() => {
      const section = consumePendingSection();
      if (section) {
        const el = document.getElementById(section);
        if (el) {
          const headerOffset = 80;
          const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
          window.scrollTo({ top, behavior: 'smooth' });
          return;
        }
      }
      // No pending section or element not found – scroll to top smoothly
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 60);

    return () => clearTimeout(timer);
  }, [pathname, consumePendingSection]);

  return null;
}
