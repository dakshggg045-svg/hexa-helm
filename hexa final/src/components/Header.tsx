import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Menu, X, Moon, Sun, LogOut, User, Shield } from 'lucide-react';
import HexaLogo from './HexaLogo';
import SmoothLink from './SmoothLink';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services', section: 'services-list' },
  { label: 'Booking', to: '/booking', section: 'booking-form' },
  { label: 'Contact', to: '/contact', section: 'contact-form' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [userMenu, setUserMenu] = useState(false);
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useTheme();
  const { user, profile, logout, isAdmin } = useAuth();

  const handleLogout = async () => {
    setUserMenu(false);
    await logout();
  };

  return (
    <header
      className="sticky top-0 z-50 backdrop-blur-md border-b transition-colors duration-300"
      style={{
        backgroundColor: theme === 'dark' ? 'rgba(17, 24, 39, 0.97)' : 'rgba(255, 255, 255, 0.97)',
        borderColor: theme === 'dark' ? '#1F2937' : '#F3F4F6',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Logo */}
          <SmoothLink to="/" className="flex items-center gap-2.5 group">
            <HexaLogo size={36} />
            <span className="font-heading font-bold text-xl text-navy tracking-tight">
              Hexa<span className="text-blue">Helm</span>
            </span>
          </SmoothLink>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <SmoothLink
                key={link.to}
                to={link.to}
                section={link.section}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  pathname === link.to
                    ? 'text-blue bg-blue/10'
                    : 'text-charcoal hover:text-navy hover:bg-gray-100/50'
                }`}
              >
                {link.label}
              </SmoothLink>
            ))}
          </nav>

          {/* Right section */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg transition-all duration-300 hover:bg-gray-100/60"
              style={{ color: theme === 'dark' ? '#FBBF24' : '#334155' }}
              aria-label="Toggle dark mode"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {user ? (
              /* Logged-in user menu */
              <div className="relative">
                <button
                  onClick={() => setUserMenu(!userMenu)}
                  className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-gray-100/60 transition-colors"
                >
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
                    style={{ backgroundColor: '#2563EB' }}
                  >
                    {(profile?.displayName || user.email || 'U').charAt(0).toUpperCase()}
                  </div>
                  <span className="hidden sm:block text-sm font-medium text-charcoal max-w-[100px] truncate">
                    {profile?.displayName || user.email?.split('@')[0]}
                  </span>
                </button>

                {/* Dropdown */}
                {userMenu && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setUserMenu(false)} />
                    <div
                      className="absolute right-0 top-12 z-50 w-56 rounded-xl shadow-2xl border py-2 animate-fade-in"
                      style={{
                        backgroundColor: theme === 'dark' ? '#111827' : '#FFFFFF',
                        borderColor: theme === 'dark' ? '#1F2937' : '#F3F4F6',
                      }}
                    >
                      {/* User info */}
                      <div className="px-4 py-3 border-b" style={{ borderColor: theme === 'dark' ? '#1F2937' : '#F3F4F6' }}>
                        <p className="text-sm font-semibold truncate" style={{ color: theme === 'dark' ? '#F8FAFC' : '#0F172A' }}>
                          {profile?.displayName || 'User'}
                        </p>
                        <p className="text-xs truncate mt-0.5" style={{ color: theme === 'dark' ? '#64748B' : '#94A3B8' }}>
                          {user.email}
                        </p>
                        {isAdmin && (
                          <span className="inline-flex items-center gap-1 mt-1.5 px-2 py-0.5 bg-blue/10 text-blue text-[10px] font-semibold rounded-full">
                            <Shield size={10} /> Admin
                          </span>
                        )}
                      </div>

                      {/* Menu items */}
                      <SmoothLink
                        to="/dashboard"
                        onClick={() => setUserMenu(false)}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm transition-colors hover:bg-gray-50"
                        style={{ color: theme === 'dark' ? '#E2E8F0' : '#334155' }}
                      >
                        <User size={15} className="text-blue" />
                        My Dashboard
                      </SmoothLink>

                      {isAdmin && (
                        <SmoothLink
                          to="/admin"
                          onClick={() => setUserMenu(false)}
                          className="flex items-center gap-2.5 px-4 py-2.5 text-sm transition-colors hover:bg-gray-50"
                          style={{ color: theme === 'dark' ? '#E2E8F0' : '#334155' }}
                        >
                          <Shield size={15} className="text-blue" />
                          Admin Dashboard
                        </SmoothLink>
                      )}

                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm transition-colors hover:bg-gray-50 text-left"
                        style={{ color: theme === 'dark' ? '#F87171' : '#EF4444' }}
                      >
                        <LogOut size={15} />
                        Sign Out
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              /* Not logged in */
              <>
                <SmoothLink
                  to="/login"
                  className="hidden sm:inline-flex items-center px-4 py-2 text-sm font-medium text-charcoal hover:text-navy transition-colors"
                >
                  Sign In
                </SmoothLink>
                <SmoothLink
                  to="/booking"
                  section="booking-form"
                  className="hidden sm:inline-flex items-center px-5 py-2.5 bg-blue text-white text-sm font-heading font-semibold rounded-lg hover:bg-blue-hover transition-colors shadow-md shadow-blue/20"
                >
                  Book a Consultation
                </SmoothLink>
              </>
            )}

            {/* Mobile toggle */}
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden p-2 rounded-lg text-navy transition-colors hover:bg-gray-100/60"
              aria-label="Toggle menu"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {open && (
        <div
          className="md:hidden border-t animate-fade-in"
          style={{
            backgroundColor: theme === 'dark' ? '#111827' : '#FFFFFF',
            borderColor: theme === 'dark' ? '#1F2937' : '#F3F4F6',
          }}
        >
          <nav className="px-4 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <SmoothLink
                key={link.to}
                to={link.to}
                section={link.section}
                onClick={() => setOpen(false)}
                className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  pathname === link.to
                    ? 'text-blue bg-blue/10'
                    : 'text-charcoal hover:text-navy hover:bg-gray-100/50'
                }`}
              >
                {link.label}
              </SmoothLink>
            ))}

            {user ? (
              <>
                <SmoothLink
                  to="/dashboard"
                  onClick={() => setOpen(false)}
                  className="px-4 py-3 rounded-lg text-sm font-medium text-blue flex items-center gap-2"
                >
                  <User size={16} /> My Dashboard
                </SmoothLink>
                {isAdmin && (
                  <SmoothLink
                    to="/admin"
                    onClick={() => setOpen(false)}
                    className="px-4 py-3 rounded-lg text-sm font-medium text-blue flex items-center gap-2"
                  >
                    <Shield size={16} /> Admin Dashboard
                  </SmoothLink>
                )}
                <button
                  onClick={() => { setOpen(false); handleLogout(); }}
                  className="mt-1 px-4 py-3 rounded-lg text-sm font-medium text-left flex items-center gap-2"
                  style={{ color: '#EF4444' }}
                >
                  <LogOut size={16} /> Sign Out
                </button>
              </>
            ) : (
              <>
                <SmoothLink
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="px-4 py-3 rounded-lg text-sm font-medium text-charcoal flex items-center gap-2"
                >
                  <User size={16} /> Sign In
                </SmoothLink>
                <SmoothLink
                  to="/booking"
                  section="booking-form"
                  onClick={() => setOpen(false)}
                  className="mt-2 text-center px-5 py-3 bg-blue text-white text-sm font-heading font-semibold rounded-lg hover:bg-blue-hover transition-colors"
                >
                  Book a Consultation
                </SmoothLink>
              </>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
