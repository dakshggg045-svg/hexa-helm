import { useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useScrollContext } from '../context/ScrollContext';
import type { ReactNode, MouseEvent } from 'react';

interface SmoothLinkProps {
  to: string;               // e.g. "/services" or "/services#web-dev"
  section?: string;          // e.g. "services-list" – scrolls to that id after navigating
  className?: string;
  style?: React.CSSProperties;
  children: ReactNode;
  onClick?: () => void;
}

export default function SmoothLink({ to, section, className, style, children, onClick }: SmoothLinkProps) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { scrollToSection } = useScrollContext();

  const handleClick = useCallback(
    (e: MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      onClick?.();

      // Parse the target path and optional hash section
      const [targetPath, hashSection] = to.split('#');
      const resolvedPath = targetPath || '/';
      const targetSection = section || hashSection || null;

      if (pathname === resolvedPath) {
        // Same page – just scroll
        if (targetSection) {
          const el = document.getElementById(targetSection);
          if (el) {
            const headerOffset = 80;
            const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
            window.scrollTo({ top, behavior: 'smooth' });
          }
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } else {
        // Different page – store pending section, then navigate
        scrollToSection(targetSection);
        navigate(resolvedPath);
      }
    },
    [to, section, pathname, navigate, scrollToSection, onClick]
  );

  return (
    <a href={to} onClick={handleClick} className={className} style={style}>
      {children}
    </a>
  );
}
