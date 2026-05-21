import { useState, useEffect } from 'react';
import SmoothLink from '../components/SmoothLink';
import { useScrollContext } from '../context/ScrollContext';
import {
  Code2, ShoppingCart, Search, Server, Palette, ChevronDown,
  Check, ArrowRight, Globe, Zap, Shield, BarChart3, Layers, Cpu
} from 'lucide-react';

const services = [
  {
    id: 'web-dev',
    icon: Code2,
    title: 'Web Development',
    tagline: 'Custom, scalable web solutions for every need',
    description:
      'From simple landing pages to complex web applications, we build responsive, performant, and accessible websites using modern technologies like React, Next.js, Vue, and more.',
    benefits: [
      'Responsive design across all devices',
      'SEO-friendly architecture',
      'Progressive Web App (PWA) capabilities',
      'Clean, maintainable codebase',
      'Performance optimization & fast load times',
      'Accessibility (WCAG 2.1) compliance',
    ],
    pricing: [
      { tier: 'Starter', price: '$3,000', features: ['Up to 5 pages', 'Responsive design', 'Basic SEO', 'Contact form'] },
      { tier: 'Professional', price: '$8,000', features: ['Up to 15 pages', 'CMS integration', 'Advanced SEO', 'Analytics dashboard', 'Custom animations'] },
      { tier: 'Enterprise', price: 'Custom', features: ['Unlimited pages', 'Custom features', 'API integrations', 'Dedicated support', 'SLA guarantee'] },
    ],
  },
  {
    id: 'ecommerce',
    icon: ShoppingCart,
    title: 'E-Commerce Solutions',
    tagline: 'Online stores that convert visitors into customers',
    description:
      'We design and develop powerful e-commerce platforms with seamless checkout experiences, inventory management, payment processing, and conversion-optimized product pages.',
    benefits: [
      'Conversion-optimized checkout flow',
      'Secure payment gateway integration',
      'Inventory & order management',
      'Product recommendations engine',
      'Multi-currency & multi-language support',
      'Mobile-first shopping experience',
    ],
    pricing: [
      { tier: 'Starter', price: '$5,000', features: ['Up to 50 products', 'Payment integration', 'Basic analytics', 'Mobile-optimized'] },
      { tier: 'Growth', price: '$12,000', features: ['Up to 500 products', 'Multi-payment gateways', 'Advanced analytics', 'Email automation', 'Inventory system'] },
      { tier: 'Enterprise', price: 'Custom', features: ['Unlimited products', 'Custom integrations', 'AI recommendations', 'Dedicated support', 'Custom reporting'] },
    ],
  },
  {
    id: 'seo',
    icon: Search,
    title: 'SEO Optimization',
    tagline: 'Data-driven strategies for organic growth',
    description:
      'Our SEO experts use data-driven approaches to improve your search engine rankings, increase organic traffic, and boost your online visibility through technical SEO, content strategy, and link building.',
    benefits: [
      'Comprehensive SEO audit & strategy',
      'Technical SEO implementation',
      'Keyword research & content strategy',
      'Link building & outreach',
      'Local SEO optimization',
      'Monthly performance reporting',
    ],
    pricing: [
      { tier: 'Basic', price: '$800/mo', features: ['Keyword tracking', 'Monthly report', 'On-page SEO', 'Technical audit'] },
      { tier: 'Pro', price: '$2,000/mo', features: ['Everything in Basic', 'Content strategy', 'Link building', 'Competitor analysis', 'Bi-weekly reports'] },
      { tier: 'Agency', price: '$4,500/mo', features: ['Everything in Pro', 'Dedicated strategist', 'Content creation', 'Priority support', 'Custom dashboards'] },
    ],
  },
  {
    id: 'hosting',
    icon: Server,
    title: 'Managed Hosting',
    tagline: 'Enterprise-grade infrastructure, zero headaches',
    description:
      'Focus on your business while we handle your infrastructure. Our managed hosting includes automated backups, SSL certificates, CDN distribution, proactive monitoring, and 24/7 support.',
    benefits: [
      '99.99% uptime SLA guarantee',
      'Automated daily backups',
      'Free SSL certificate management',
      'Global CDN distribution',
      'DDoS protection',
      '24/7 proactive monitoring',
    ],
    pricing: [
      { tier: 'Starter', price: '$49/mo', features: ['1 website', '10GB SSD', 'Daily backups', 'SSL included'] },
      { tier: 'Business', price: '$149/mo', features: ['Up to 5 websites', '50GB SSD', 'Staging environment', 'Priority support', 'CDN included'] },
      { tier: 'Enterprise', price: '$399/mo', features: ['Unlimited websites', 'Custom resources', 'Dedicated server', '24/7 phone support', 'Custom SLA'] },
    ],
  },
  {
    id: 'branding',
    icon: Palette,
    title: 'Brand Identity',
    tagline: 'Memorable brands that resonate and inspire',
    description:
      'We craft cohesive brand identities that tell your story. From logo design and color systems to typography selection and brand guidelines, we create visual languages that resonate with your audience.',
    benefits: [
      'Logo design & variations',
      'Color palette & typography system',
      'Brand guidelines document',
      'Social media kit',
      'Business card & stationery design',
      'Brand strategy consultation',
    ],
    pricing: [
      { tier: 'Essential', price: '$2,500', features: ['Logo design', 'Color palette', 'Typography selection', 'Basic guidelines'] },
      { tier: 'Complete', price: '$6,000', features: ['Everything in Essential', 'Brand guidelines', 'Social media kit', 'Stationery design', 'Brand strategy'] },
      { tier: 'Premium', price: '$12,000', features: ['Everything in Complete', 'Motion graphics', 'Brand video', 'Marketing templates', 'Ongoing support'] },
    ],
  },
];

const features = [
  { icon: Globe, title: 'Global Reach', desc: 'Optimized for worldwide audiences with multi-language support' },
  { icon: Zap, title: 'Lightning Fast', desc: 'Performance-first approach with sub-second load times' },
  { icon: Shield, title: 'Enterprise Security', desc: 'Bank-grade security with SSL, DDoS protection & more' },
  { icon: BarChart3, title: 'Data-Driven', desc: 'Analytics and insights to continuously improve results' },
  { icon: Layers, title: 'Scalable Architecture', desc: 'Built to grow with your business from day one' },
  { icon: Cpu, title: 'Modern Tech Stack', desc: 'Cutting-edge technologies for optimal performance' },
];

const serviceIds = ['web-dev', 'ecommerce', 'seo', 'hosting', 'branding'];

export default function Services() {
  const [openId, setOpenId] = useState<string | null>('web-dev');
  const { pendingSection } = useScrollContext();

  // Auto-open the accordion for a specific service when navigated via footer/link
  useEffect(() => {
    const section = pendingSection.current;
    if (section && serviceIds.includes(section)) {
      setOpenId(section);
    }
  }, [pendingSection]);

  return (
    <div>
      {/* Hero */}
      <section id="services-hero" className="bg-navy py-20 md:py-28 relative overflow-hidden">
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]" viewBox="0 0 600 400">
          <pattern id="svcHex" width="40" height="69" patternUnits="userSpaceOnUse">
            <polygon points="20,1 38,11 38,31 20,41 2,31 2,11" fill="none" stroke="#fff" strokeWidth="0.5" />
          </pattern>
          <rect width="600" height="400" fill="url(#svcHex)" />
        </svg>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <p className="text-blue font-heading font-semibold text-sm uppercase tracking-wider mb-3">Our Services</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-5">
            Comprehensive Web Solutions
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed font-heading font-light">
            From concept to deployment, we provide end-to-end digital services tailored to elevate your brand and accelerate your growth.
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section id="services-features" className="bg-surface py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="scroll-reveal flex items-start gap-4 bg-white rounded-xl p-5 border border-gray-100" data-delay={i * 80}>
                  <div className="w-10 h-10 rounded-lg bg-blue-light flex items-center justify-center shrink-0">
                    <Icon size={20} className="text-blue" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-sm text-navy mb-1">{f.title}</h4>
                    <p className="text-charcoal/70 text-sm leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Accordion */}
      <section id="services-list" className="bg-white py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14 scroll-reveal">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Explore Our Services</h2>
            <p className="text-charcoal/70 max-w-xl mx-auto">
              Click on each service to discover detailed descriptions, key benefits, and transparent pricing.
            </p>
          </div>

          <div className="space-y-4">
            {services.map((service) => {
              const Icon = service.icon;
              const isOpen = openId === service.id;
              return (
                <div
                  key={service.id}
                  id={service.id}
                  className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                    isOpen ? 'border-blue/20 shadow-lg shadow-blue/5' : 'border-gray-100'
                  }`}
                >
                  <button
                    onClick={() => setOpenId(isOpen ? null : service.id)}
                    className="w-full flex items-center gap-4 p-6 text-left hover:bg-gray-50/50 transition-colors"
                  >
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      isOpen ? 'bg-blue text-white' : 'bg-blue-light text-blue'
                    }`}>
                      <Icon size={22} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-heading font-bold text-lg text-navy">{service.title}</h3>
                      <p className="text-charcoal/60 text-sm">{service.tagline}</p>
                    </div>
                    <ChevronDown
                      size={20}
                      className={`text-charcoal/40 transition-transform duration-300 shrink-0 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 animate-fade-in">
                      <div className="pt-2 border-t border-gray-100">
                        <p className="text-charcoal/80 leading-relaxed mt-4 mb-6">{service.description}</p>

                        {/* Benefits */}
                        <h4 className="font-heading font-semibold text-navy mb-3">Key Benefits</h4>
                        <div className="grid sm:grid-cols-2 gap-2 mb-8">
                          {service.benefits.map((b) => (
                            <div key={b} className="flex items-start gap-2 text-sm text-charcoal/80">
                              <Check size={16} className="text-blue mt-0.5 shrink-0" />
                              {b}
                            </div>
                          ))}
                        </div>

                        {/* Pricing */}
                        <h4 className="font-heading font-semibold text-navy mb-4">Pricing</h4>
                        <div className="grid sm:grid-cols-3 gap-4 mb-6">
                          {service.pricing.map((tier, idx) => (
                            <div
                              key={tier.tier}
                              className={`rounded-xl p-5 border ${
                                idx === 1
                                  ? 'border-blue bg-blue/5 ring-1 ring-blue/20'
                                  : 'border-gray-100 bg-surface'
                              }`}
                            >
                              {idx === 1 && (
                                <span className="text-[10px] uppercase tracking-wider font-bold text-blue mb-2 block">
                                  Most Popular
                                </span>
                              )}
                              <p className="font-heading font-semibold text-navy text-sm">{tier.tier}</p>
                              <p className="font-heading font-bold text-2xl text-navy my-2">{tier.price}</p>
                              <ul className="space-y-1.5 mt-3">
                                {tier.features.map((f) => (
                                  <li key={f} className="flex items-start gap-2 text-xs text-charcoal/70">
                                    <Check size={12} className="text-blue mt-0.5 shrink-0" />
                                    {f}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>

                        <SmoothLink
                          to="/booking"
                          section="booking-form"
                          className="inline-flex items-center gap-2 px-6 py-3 bg-blue text-white font-heading font-semibold rounded-xl hover:bg-blue-hover transition-colors text-sm"
                        >
                          Get Started with {service.title}
                          <ArrowRight size={16} />
                        </SmoothLink>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="services-cta" className="bg-surface py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Not Sure Where to Start?</h2>
          <p className="text-charcoal/70 mb-8 max-w-lg mx-auto">
            Book a free 30-minute consultation and let our experts help you find the perfect solution for your business.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <SmoothLink
              to="/booking"
              section="booking-form"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-blue text-white font-heading font-semibold rounded-xl hover:bg-blue-hover transition-colors shadow-lg shadow-blue/20"
            >
              Book a Consultation
            </SmoothLink>
            <SmoothLink
              to="/contact"
              section="contact-form"
              className="inline-flex items-center gap-2 px-7 py-3.5 border-2 border-navy text-navy font-heading font-semibold rounded-xl hover:bg-navy hover:text-white transition-all"
            >
              Contact Us
            </SmoothLink>
          </div>
        </div>
      </section>
    </div>
  );
}
