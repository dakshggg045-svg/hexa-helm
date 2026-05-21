import SmoothLink from '../components/SmoothLink';
import {
  Code2, ShoppingCart, Search, Server, ArrowRight,
  Star, ChevronLeft, ChevronRight, Calendar, MessageSquare
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useCountUp } from '../hooks/useCountUp';
import { submitWeb3Form } from '../utils/web3forms';
import { saveMessage } from '../utils/storage';
import { Send, Loader2, CheckCircle, CheckCircle2, AlertCircle } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

function CountUpStat({ end, decimals = 0, suffix = '', label }: { end: number; decimals?: number; suffix?: string; label: string }) {
  const { ref, display } = useCountUp({ end, duration: 2200, decimals, suffix });
  return (
    <div ref={ref}>
      <p className="text-2xl sm:text-3xl font-heading font-bold text-navy">{display}</p>
      <p className="text-sm text-charcoal/60">{label}</p>
    </div>
  );
}

function HomeContactForm() {
  const { user, profile } = useAuth();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!user) return;
    setFormData((prev) => ({
      ...prev,
      name: prev.name || profile?.displayName || '',
      email: prev.email || user.email || '',
    }));
  }, [user, profile]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    // Save to Firestore
    await saveMessage({
      name: formData.name,
      email: formData.email,
      message: formData.message,
      source: 'home',
      userId: user?.uid,
    });

    const result = await submitWeb3Form({
      from_name: 'Hexa Helm Quick Contact',
      subject: `Quick Message from ${formData.name}`,
      name: formData.name,
      email: formData.email,
      message: formData.message,
    });

    if (result.success) {
      setStatus('success');
    } else {
      setErrorMsg(result.message);
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="bg-surface rounded-2xl p-8 border border-gray-100 text-center animate-fade-in">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle size={32} className="text-green-600" />
        </div>
        <h3 className="text-xl font-bold mb-2">Message Sent!</h3>
        <p className="text-charcoal/70 text-sm mb-5">
          Thanks, {formData.name}! We'll get back to you at <strong>{formData.email}</strong> within 24 hours.
        </p>
        <button
          onClick={() => { setStatus('idle'); setFormData({ name: '', email: '', message: '' }); }}
          className="px-5 py-2.5 bg-blue text-white font-heading font-semibold rounded-xl hover:bg-blue-hover transition-colors text-sm"
        >
          Send Another
        </button>
      </div>
    );
  }

  return (
    <div className="bg-surface rounded-2xl p-8 border border-gray-100">
      {status === 'error' && (
        <div className="mb-5 flex items-center gap-3 px-4 py-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm animate-fade-in">
          <AlertCircle size={18} className="shrink-0" />
          {errorMsg}
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-5">

        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-navy mb-1.5">Name</label>
            <input
              type="text"
              required
              disabled={status === 'loading'}
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="John Doe"
              className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 text-sm outline-none focus:ring-2 focus:ring-blue/30 focus:border-blue transition-all disabled:opacity-50"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-navy mb-1.5">Email</label>
            <input
              type="email"
              required
              disabled={status === 'loading'}
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="john@example.com"
              className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 text-sm outline-none focus:ring-2 focus:ring-blue/30 focus:border-blue transition-all disabled:opacity-50"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-navy mb-1.5">Message</label>
          <textarea
            rows={4}
            required
            disabled={status === 'loading'}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            placeholder="Tell us about your project..."
            className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 text-sm outline-none focus:ring-2 focus:ring-blue/30 focus:border-blue transition-all resize-none disabled:opacity-50"
          />
        </div>
        <button
          type="submit"
          disabled={status === 'loading'}
          className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-blue text-white font-heading font-semibold rounded-xl hover:bg-blue-hover transition-colors shadow-lg shadow-blue/20 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {status === 'loading' ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Sending...
            </>
          ) : (
            <>
              <Send size={16} />
              Send Message
            </>
          )}
        </button>
      </form>
    </div>
  );
}

const services = [
  {
    icon: Code2,
    title: 'Web Development',
    section: 'web-dev',
    desc: 'Custom, pixel-perfect websites built with cutting-edge technologies and clean, maintainable code.',
  },
  {
    icon: ShoppingCart,
    title: 'E-Commerce Solutions',
    section: 'ecommerce',
    desc: 'Scalable online stores with seamless checkout, inventory management, and conversion optimization.',
  },
  {
    icon: Search,
    title: 'SEO Optimization',
    section: 'seo',
    desc: 'Data-driven strategies to boost your visibility, organic traffic, and search engine rankings.',
  },
  {
    icon: Server,
    title: 'Managed Hosting',
    section: 'hosting',
    desc: 'Enterprise-grade hosting with 99.99% uptime, automated backups, and proactive monitoring.',
  },
];

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'CEO, NovaTech',
    text: 'Hexa Helm transformed our online presence completely. Their attention to detail and technical expertise is unmatched. Our conversion rate increased by 340%.',
    rating: 5,
  },
  {
    name: 'James Rodriguez',
    role: 'Founder, Bloom Studio',
    text: 'Working with Hexa Helm was a game-changer. They delivered a stunning e-commerce platform that exceeded our expectations in every way.',
    rating: 5,
  },
  {
    name: 'Emily Chen',
    role: 'CTO, VertexLabs',
    text: 'The team at Hexa Helm brings hexagonal precision to every project. Professional, responsive, and incredibly talented.',
    rating: 5,
  },
];

export default function Home() {
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div>
      {/* ═══ HERO ═══ */}
      <section id="hero" className="relative overflow-hidden bg-white">
        {/* Background decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-blue/5 animate-pulse-hex" />
          <div className="absolute top-1/2 -left-32 w-72 h-72 rounded-full bg-blue/3 animate-pulse-hex delay-200" />
          <svg className="absolute top-10 right-10 opacity-[0.04] w-80 h-80" viewBox="0 0 200 200">
            <pattern id="hexgrid" width="30" height="52" patternUnits="userSpaceOnUse">
              <polygon points="15,1 28,9 28,25 15,33 2,25 2,9" fill="none" stroke="#0F172A" strokeWidth="1"/>
              <polygon points="15,27 28,35 28,51 15,59 2,51 2,35" fill="none" stroke="#0F172A" strokeWidth="1"/>
            </pattern>
            <rect width="200" height="200" fill="url(#hexgrid)" />
          </svg>
          <svg className="absolute bottom-20 left-20 opacity-[0.03] w-60 h-60" viewBox="0 0 200 200">
            <pattern id="hexgrid2" width="30" height="52" patternUnits="userSpaceOnUse">
              <polygon points="15,1 28,9 28,25 15,33 2,25 2,9" fill="none" stroke="#2563EB" strokeWidth="1"/>
            </pattern>
            <rect width="200" height="200" fill="url(#hexgrid2)" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 relative">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="animate-fade-in-up">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-light rounded-full mb-6">
                <div className="w-2 h-2 rounded-full bg-blue animate-pulse" />
                <span className="text-blue text-xs font-semibold font-heading uppercase tracking-wider">
                  Premium Web Services
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight mb-6">
                Secure Your
                <br />
                Digital{' '}
                <span className="relative">
                  <span className="text-blue">Helm</span>
                  <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 120 8" fill="none">
                    <path d="M2 6C30 2 90 2 118 6" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" opacity="0.3" />
                  </svg>
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-charcoal/80 leading-relaxed mb-8 max-w-lg font-heading font-light">
                Crafting premium digital experiences with hexagonal precision. From concept to deployment, we build web solutions that elevate your brand.
              </p>

              <div className="flex flex-wrap gap-4">
                <SmoothLink
                  to="/services"
                  section="services-list"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-blue text-white font-heading font-semibold rounded-xl hover:bg-blue-hover transition-all shadow-lg shadow-blue/25 hover:shadow-xl hover:shadow-blue/30"
                >
                  Explore Our Services
                  <ArrowRight size={18} />
                </SmoothLink>
                <SmoothLink
                  to="/booking"
                  section="booking-form"
                  className="inline-flex items-center gap-2 px-7 py-3.5 border-2 border-blue text-blue font-heading font-semibold rounded-xl hover:bg-blue hover:text-white transition-all"
                >
                  Schedule a Consultation
                </SmoothLink>
              </div>

              {/* Stats */}
              <div className="mt-12 flex items-center gap-8 sm:gap-12">
                <CountUpStat end={150} suffix="+" label="Projects Delivered" />
                <CountUpStat end={99.9} decimals={1} suffix="%" label="Uptime Guarantee" />
                <CountUpStat end={50} suffix="+" label="Happy Clients" />
              </div>
            </div>

            {/* Hero Visual */}
            <div className="relative animate-fade-in-up delay-200 hidden lg:block">
              <div className="relative">
                <div className="relative w-full aspect-square max-w-lg mx-auto">
                  <svg className="absolute inset-0 w-full h-full animate-float" viewBox="0 0 400 400">
                    <polygon
                      points="200,20 370,110 370,290 200,380 30,290 30,110"
                      fill="none"
                      stroke="#2563EB"
                      strokeWidth="1.5"
                      opacity="0.2"
                    />
                    <polygon
                      points="200,50 345,125 345,275 200,350 55,275 55,125"
                      fill="#F8FAFC"
                      stroke="#0F172A"
                      strokeWidth="1"
                      opacity="0.1"
                    />
                  </svg>

                  <div className="absolute inset-12 flex items-center justify-center">
                    <div
                      className="w-full h-full rounded-3xl overflow-hidden shadow-2xl"
                      style={{
                        clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                      }}
                    >
                      <img
                        src="https://images.pexels.com/photos/97077/pexels-photo-97077.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=600"
                        alt="Code visualization"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  <div className="absolute top-8 right-8 bg-white shadow-xl rounded-xl px-4 py-3 animate-float delay-100" style={{ backfaceVisibility: 'hidden', transform: 'translateZ(0)' }}>
                    <code className="text-blue font-mono text-sm font-bold">&lt;/&gt;</code>
                  </div>
                  <div className="absolute bottom-12 left-4 bg-white shadow-xl rounded-xl px-4 py-3 animate-float delay-300" style={{ backfaceVisibility: 'hidden', transform: 'translateZ(0)' }}>
                    <code className="text-navy font-mono text-sm font-bold">&#123; &#125;</code>
                  </div>
                  <div className="absolute top-1/2 right-0 bg-navy text-white shadow-xl rounded-xl px-4 py-2 animate-float delay-500" style={{ backfaceVisibility: 'hidden', transform: 'translateZ(0)' }}>
                    <code className="font-mono text-xs">npm run build ✓</code>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ SERVICES OVERVIEW ═══ */}
      <section id="services-overview" className="bg-surface py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 scroll-reveal">
            <p className="text-blue font-heading font-semibold text-sm uppercase tracking-wider mb-3">What We Do</p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Services Built for Growth</h2>
            <p className="text-charcoal/70 leading-relaxed">
              From strategy to execution, we deliver comprehensive web solutions tailored to your unique business needs.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => {
              const Icon = service.icon;
              return (
                <SmoothLink
                  key={service.title}
                  to="/services"
                  section={service.section}
                  className="scroll-reveal group bg-white rounded-2xl p-7 border border-gray-100 hover:border-blue/20 hover:shadow-xl hover:shadow-blue/5 transition-all duration-300 block"
                  style={{ animationDelay: `${i * 0.1}s`, transitionDelay: `${i * 100}ms` }}
                >
                  <div className="w-12 h-12 rounded-xl bg-blue-light flex items-center justify-center mb-5 group-hover:bg-blue group-hover:text-white transition-colors">
                    <Icon size={22} className="text-blue group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-heading font-bold text-lg mb-2 group-hover:text-blue transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-charcoal/70 text-sm leading-relaxed">{service.desc}</p>
                  <div className="mt-4 flex items-center gap-1 text-blue text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn more <ArrowRight size={14} />
                  </div>
                </SmoothLink>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══ TESTIMONIALS ═══ */}
      <section id="testimonials" className="bg-surface py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 scroll-reveal">
            <p className="text-blue font-heading font-semibold text-sm uppercase tracking-wider mb-3">Testimonials</p>
            <h2 className="text-3xl sm:text-4xl font-bold">What Our Clients Say</h2>
          </div>

          <div className="max-w-3xl mx-auto scroll-reveal-scale">
            <div className="bg-white rounded-2xl p-8 md:p-10 shadow-sm border border-gray-100 relative">
              <div className="absolute -top-4 left-8 w-8 h-8 bg-blue rounded-lg flex items-center justify-center text-white font-heading font-bold text-lg">
                "
              </div>

              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonials[testimonialIdx].rating)].map((_, j) => (
                  <Star key={j} size={16} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-lg leading-relaxed text-charcoal/80 mb-6 italic">
                "{testimonials[testimonialIdx].text}"
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-heading font-bold text-navy">{testimonials[testimonialIdx].name}</p>
                  <p className="text-sm text-charcoal/60">{testimonials[testimonialIdx].role}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setTestimonialIdx((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))}
                    className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-navy hover:text-white hover:border-navy transition-colors"
                    aria-label="Previous testimonial"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    onClick={() => setTestimonialIdx((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1))}
                    className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-navy hover:text-white hover:border-navy transition-colors"
                    aria-label="Next testimonial"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2.5 mt-6 justify-center">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setTestimonialIdx(i)}
                    className={`h-3 rounded-full transition-all duration-300 ${
                      i === testimonialIdx ? 'bg-blue w-8' : 'bg-navy/30 w-3 hover:bg-navy/50'
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ CTA SECTION ═══ */}
      <section id="cta-section" className="relative py-24 md:py-32 overflow-hidden">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy-light to-navy" />

        {/* Animated hex pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.05]" viewBox="0 0 600 400">
          <pattern id="hexCta" width="40" height="69" patternUnits="userSpaceOnUse">
            <polygon points="20,1 38,11 38,31 20,41 2,31 2,11" fill="none" stroke="#fff" strokeWidth="0.5" />
          </pattern>
          <rect width="600" height="400" fill="url(#hexCta)" />
        </svg>

        {/* Glowing orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue/10 rounded-full blur-3xl animate-pulse-hex" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-blue/8 rounded-full blur-3xl animate-pulse-hex delay-200" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <div className="scroll-blur-reveal">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue/20 border border-blue/30 rounded-full mb-6">
              <span className="w-2 h-2 rounded-full bg-blue animate-pulse" />
              <span className="text-blue text-xs font-semibold font-heading uppercase tracking-wider">
                Free Consultation
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight tracking-tight" style={{ color: '#FFFFFF' }}>
              Ready to Transform
              <br />
              <span style={{
                background: 'linear-gradient(90deg, #2563EB, #38BDF8)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                Your Digital Presence?
              </span>
            </h2>

            <p className="text-gray-300 text-lg sm:text-xl leading-relaxed mb-10 max-w-2xl mx-auto font-heading font-light">
              Join 50+ companies that trusted us to build their dream websites. Book a free 30-minute strategy session and get a personalized roadmap.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <SmoothLink
                to="/booking"
                section="booking-form"
                className="group inline-flex items-center gap-3 px-8 py-4 bg-blue text-white font-heading font-bold text-lg rounded-2xl hover:bg-blue-hover transition-all shadow-2xl shadow-blue/30 hover:shadow-blue/50 hover:scale-105"
              >
                <Calendar size={20} />
                Book Your Free Session
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </SmoothLink>
              <SmoothLink
                to="/contact"
                section="contact-form"
                className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white/20 text-white font-heading font-semibold text-lg rounded-2xl hover:bg-white/10 hover:border-white/40 transition-all backdrop-blur-sm"
              >
                <MessageSquare size={18} />
                Send a Message
              </SmoothLink>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-gray-400">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 size={16} className="text-green-400" />
                <span>No commitment</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 size={16} className="text-green-400" />
                <span>30-min session</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 size={16} className="text-green-400" />
                <span>Custom roadmap</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 size={16} className="text-green-400" />
                <span>150+ projects done</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ CONTACT SNIPPET ═══ */}
      <section
        id="contact-snippet"
        className="py-20 md:py-28"
        style={{ backgroundColor: isDark ? '#0B0F1A' : '#FFFFFF' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="scroll-blur-reveal">
              <p className="font-heading font-semibold text-sm uppercase tracking-wider mb-3" style={{ color: '#2563EB' }}>Get In Touch</p>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ color: isDark ? '#F8FAFC' : '#0F172A' }}>Have a Project in Mind?</h2>
              <p className="leading-relaxed mb-6" style={{ color: isDark ? '#CBD5E1' : '#475569' }}>
                Whether you have a clear vision or need guidance, we're here to help. Send us a message and we'll get back to you within 24 hours.
              </p>
              <div className="space-y-3">
                {[
                  { icon: '✉️', text: 'hello@hexahelm.com' },
                  { icon: '📞', text: '+1 (555) 123-4567' },
                  { icon: '🌍', text: 'Remote-first · Worldwide' },
                ].map((item) => (
                  <div key={item.text} className="flex items-center gap-3" style={{ color: isDark ? '#E2E8F0' : '#334155' }}>
                    <span className="text-lg">{item.icon}</span>
                    <span className="text-sm font-medium">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <HomeContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
