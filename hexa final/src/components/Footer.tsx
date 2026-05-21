import { Mail, Phone, MapPin } from 'lucide-react';
import SmoothLink from './SmoothLink';

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services', section: 'services-list' },
  { label: 'Booking', to: '/booking', section: 'booking-form' },
  { label: 'Contact', to: '/contact', section: 'contact-form' },
];

const services = [
  { label: 'Web Development', section: 'web-dev' },
  { label: 'E-Commerce', section: 'ecommerce' },
  { label: 'SEO Optimization', section: 'seo' },
  { label: 'Managed Hosting', section: 'hosting' },
  { label: 'Brand Identity', section: 'branding' },
];

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <svg width="32" height="32" viewBox="0 0 48 48" fill="none">
                <path d="M24 4L42.186 14.5V35.5L24 46L5.814 35.5V14.5L24 4Z" stroke="#fff" strokeWidth="2.5" fill="none" />
                <path d="M17 18L12 24L17 30" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M31 18L36 24L31 30" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M26 16L22 32" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <span className="font-heading font-bold text-lg tracking-tight">
                Hexa<span className="text-blue">Helm</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              Premium web services with hexagonal precision. We craft digital experiences that stand out.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-gray-300 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <SmoothLink
                    to={link.to}
                    section={link.section}
                    className="text-gray-400 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </SmoothLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-gray-300 mb-4">
              Services
            </h4>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s.label}>
                  <SmoothLink
                    to="/services"
                    section={s.section}
                    className="text-gray-400 hover:text-white text-sm transition-colors"
                  >
                    {s.label}
                  </SmoothLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-wider text-gray-300 mb-4">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-gray-400 text-sm">
                <Mail size={16} className="mt-0.5 shrink-0 text-blue" />
                hello@hexahelm.com
              </li>
              <li className="flex items-start gap-2.5 text-gray-400 text-sm">
                <Phone size={16} className="mt-0.5 shrink-0 text-blue" />
                +1 (555) 123-4567
              </li>
              <li className="flex items-start gap-2.5 text-gray-400 text-sm">
                <MapPin size={16} className="mt-0.5 shrink-0 text-blue" />
                Remote-first · Worldwide
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Hexa Helm. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors">Privacy</a>
            <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors">Terms</a>
            <SmoothLink to="/admin" className="text-gray-600 hover:text-white text-sm transition-colors">Admin</SmoothLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
