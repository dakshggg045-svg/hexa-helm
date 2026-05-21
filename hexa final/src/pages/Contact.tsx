import { useEffect, useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, Clock, Globe, AlertCircle, Loader2 } from 'lucide-react';
import { submitWeb3Form } from '../utils/web3forms';
import { saveMessage } from '../utils/storage';
import { useAuth } from '../context/AuthContext';

export default function Contact() {
  const { user, profile } = useAuth();
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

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
      subject: formData.subject,
      message: formData.message,
      source: 'contact',
      userId: user?.uid,
    });

    const result = await submitWeb3Form({
      from_name: 'Hexa Helm Contact Form',
      subject: `Contact: ${formData.subject}`,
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

  return (
    <div>
      {/* Hero */}
      <section id="contact-hero" className="bg-navy py-20 md:py-28 relative overflow-hidden">
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]" viewBox="0 0 600 400">
          <pattern id="contHex" width="40" height="69" patternUnits="userSpaceOnUse">
            <polygon points="20,1 38,11 38,31 20,41 2,31 2,11" fill="none" stroke="#fff" strokeWidth="0.5" />
          </pattern>
          <rect width="600" height="400" fill="url(#contHex)" />
        </svg>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <p className="text-blue font-heading font-semibold text-sm uppercase tracking-wider mb-3">Contact Us</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-5">
            Let's Start a Conversation
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed font-heading font-light">
            Have a question, a project idea, or want to discuss our services? We'd love to hear from you. Send us a message and we'll respond within 24 hours.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section id="contact-form" className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-2 scroll-reveal-left">
              <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>
              <p className="text-charcoal/70 leading-relaxed mb-8">
                Whether you're ready to start a project or just have questions, our team is here to help guide you every step of the way.
              </p>

              <div className="space-y-6 mb-10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-light flex items-center justify-center shrink-0">
                    <Mail size={20} className="text-blue" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-navy text-sm">Email</h4>
                    <p className="text-charcoal/70 text-sm">hello@hexahelm.com</p>
                    <p className="text-charcoal/50 text-xs mt-0.5">We respond within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-light flex items-center justify-center shrink-0">
                    <Phone size={20} className="text-blue" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-navy text-sm">Phone</h4>
                    <p className="text-charcoal/70 text-sm">+1 (555) 123-4567</p>
                    <p className="text-charcoal/50 text-xs mt-0.5">Mon–Fri, 9 AM – 6 PM EST</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-light flex items-center justify-center shrink-0">
                    <MapPin size={20} className="text-blue" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-navy text-sm">Location</h4>
                    <p className="text-charcoal/70 text-sm">Remote-First Company</p>
                    <p className="text-charcoal/50 text-xs mt-0.5">Serving clients worldwide</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-light flex items-center justify-center shrink-0">
                    <Clock size={20} className="text-blue" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-navy text-sm">Business Hours</h4>
                    <p className="text-charcoal/70 text-sm">Monday – Friday</p>
                    <p className="text-charcoal/50 text-xs mt-0.5">9:00 AM – 6:00 PM EST</p>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="rounded-2xl overflow-hidden border border-gray-100 bg-surface h-52 flex items-center justify-center relative">
                <div className="absolute inset-0 opacity-10">
                  <svg width="100%" height="100%" viewBox="0 0 400 200">
                    <pattern id="mapDots" width="20" height="20" patternUnits="userSpaceOnUse">
                      <circle cx="10" cy="10" r="1" fill="#334155" />
                    </pattern>
                    <rect width="400" height="200" fill="url(#mapDots)" />
                  </svg>
                </div>
                <div className="text-center relative">
                  <Globe size={32} className="text-blue mx-auto mb-2 opacity-50" />
                  <p className="text-charcoal/50 text-sm font-medium">Remote-First</p>
                  <p className="text-charcoal/30 text-xs">Worldwide Coverage</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3 scroll-reveal-right">
              {status === 'success' ? (
                <div className="bg-surface rounded-2xl p-10 border border-gray-100 text-center animate-fade-in">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle size={40} className="text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">Message Sent!</h3>
                  <p className="text-charcoal/70 mb-6 max-w-md mx-auto">
                    Thank you for reaching out, {formData.name}! We've received your message and will get back to you at <strong>{formData.email}</strong> within 24 hours.
                  </p>
                  <button
                    onClick={() => {
                      setStatus('idle');
                      setFormData({ name: '', email: '', subject: '', message: '' });
                    }}
                    className="px-6 py-3 bg-blue text-white font-heading font-semibold rounded-xl hover:bg-blue-hover transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <div className="bg-surface rounded-2xl p-8 md:p-10 border border-gray-100">
                  <h3 className="text-xl font-bold mb-1">Send Us a Message</h3>
                  <p className="text-charcoal/60 text-sm mb-6">Fill out the form below and we'll get back to you shortly.</p>

                  {/* Error banner */}
                  {status === 'error' && (
                    <div className="mb-5 flex items-center gap-3 px-4 py-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm animate-fade-in">
                      <AlertCircle size={18} className="shrink-0" />
                      {errorMsg}
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-5">

                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-navy mb-1.5">
                          Full Name <span className="text-red-400">*</span>
                        </label>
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
                        <label className="block text-sm font-medium text-navy mb-1.5">
                          Email Address <span className="text-red-400">*</span>
                        </label>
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
                      <label className="block text-sm font-medium text-navy mb-1.5">
                        Subject <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        disabled={status === 'loading'}
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        placeholder="Project inquiry, general question, etc."
                        className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 text-sm outline-none focus:ring-2 focus:ring-blue/30 focus:border-blue transition-all disabled:opacity-50"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-navy mb-1.5">
                        Message <span className="text-red-400">*</span>
                      </label>
                      <textarea
                        rows={6}
                        required
                        disabled={status === 'loading'}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell us about your project, goals, timeline, budget, or any questions you have..."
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

                    <p className="text-charcoal/40 text-xs text-center">
                      By submitting this form, you agree to our privacy policy. We'll never share your information.
                    </p>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-surface py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-center mb-10 scroll-reveal">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              {
                q: 'What is your typical response time?',
                a: 'We respond to all inquiries within 24 hours during business days. Urgent matters are typically handled within a few hours.',
              },
              {
                q: 'Do you work with clients internationally?',
                a: 'Absolutely! We\'re a remote-first company and work with clients worldwide. We accommodate different time zones for meetings and communication.',
              },
              {
                q: 'How much does a typical project cost?',
                a: 'Project costs vary based on scope and complexity. Simple websites start at $3,000, while complex web applications can range from $15,000+. We provide detailed quotes after our initial consultation.',
              },
              {
                q: 'What is your development process?',
                a: 'We follow an agile methodology: Discovery → Design → Development → Testing → Launch → Support. Each phase involves close collaboration with our clients.',
              },
            ].map((faq, i) => (
              <div key={i} className="scroll-reveal bg-white rounded-xl p-6 border border-gray-100" data-delay={i * 100}>
                <h4 className="font-heading font-semibold text-navy mb-2">{faq.q}</h4>
                <p className="text-charcoal/70 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
