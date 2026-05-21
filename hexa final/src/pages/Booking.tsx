import { useEffect, useState } from 'react';
import { Calendar, Clock, CheckCircle, ArrowRight, ArrowLeft, User, Mail, Phone, FileText, Loader2, AlertCircle } from 'lucide-react';
import { submitWeb3Form } from '../utils/web3forms';
import { saveBooking } from '../utils/storage';
import { useAuth } from '../context/AuthContext';

const serviceTypes = [
  'Web Development',
  'E-Commerce Solutions',
  'SEO Optimization',
  'Managed Hosting',
  'Brand Identity',
  'Other / Not Sure',
];

const timeSlots = [
  '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM', '1:00 PM', '1:30 PM',
  '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM',
  '4:00 PM', '4:30 PM', '5:00 PM',
];

function generateCalendarDays() {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const days: Array<{ date: number; disabled: boolean }> = [];

  // padding
  for (let i = 0; i < firstDay; i++) {
    days.push({ date: 0, disabled: true });
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const dayOfWeek = new Date(year, month, d).getDay();
    const isPast = d < today.getDate();
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    days.push({ date: d, disabled: isPast || isWeekend });
  }

  return { days, monthName: today.toLocaleString('default', { month: 'long' }), year };
}

export default function Booking() {
  const { user, profile } = useAuth();
  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedService, setSelectedService] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', details: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const { days, monthName, year } = generateCalendarDays();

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
    await saveBooking({
      name: formData.name,
      email: formData.email,
      phone: formData.phone || '',
      service: selectedService,
      date: `${monthName} ${selectedDate}, ${year}`,
      time: selectedTime || '',
      details: formData.details || '',
      userId: user?.uid,
    });

    const result = await submitWeb3Form({
      from_name: 'Hexa Helm Booking',
      subject: `Booking Request: ${selectedService}`,
      name: formData.name,
      email: formData.email,
      phone: formData.phone || 'Not provided',
      service: selectedService,
      date: `${monthName} ${selectedDate}, ${year}`,
      time: selectedTime || '',
      message: formData.details || 'No additional details provided.',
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
      <div>
        <section className="bg-navy py-20 md:py-28 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
            <p className="text-blue font-heading font-semibold text-sm uppercase tracking-wider mb-3">Booking Confirmed</p>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-5">Thank You!</h1>
          </div>
        </section>
        <section className="bg-white py-20">
          <div className="max-w-lg mx-auto px-4 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={40} className="text-green-600" />
            </div>
            <h2 className="text-2xl font-bold mb-3">Consultation Booked!</h2>
            <p className="text-charcoal/70 mb-2">
              Your consultation is scheduled for <strong>{monthName} {selectedDate}, {year}</strong> at <strong>{selectedTime}</strong>.
            </p>
            <p className="text-charcoal/70 mb-6">
              Service: <strong>{selectedService}</strong>
            </p>
            <p className="text-charcoal/60 text-sm mb-8">
              We'll send a confirmation email to <strong>{formData.email}</strong> with all the details and a calendar invite.
            </p>
            <button
              onClick={() => { setStatus('idle'); setStep(1); setSelectedDate(null); setSelectedTime(null); setSelectedService(''); setFormData({ name: '', email: '', phone: '', details: '' }); }}
              className="px-6 py-3 bg-blue text-white font-heading font-semibold rounded-xl hover:bg-blue-hover transition-colors"
            >
              Book Another Consultation
            </button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div>
      {/* Hero */}
      <section id="booking-hero" className="bg-navy py-20 md:py-28 relative overflow-hidden">
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]" viewBox="0 0 600 400">
          <pattern id="bookHex" width="40" height="69" patternUnits="userSpaceOnUse">
            <polygon points="20,1 38,11 38,31 20,41 2,31 2,11" fill="none" stroke="#fff" strokeWidth="0.5" />
          </pattern>
          <rect width="600" height="400" fill="url(#bookHex)" />
        </svg>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <p className="text-blue font-heading font-semibold text-sm uppercase tracking-wider mb-3">Book a Consultation</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-5">
            Schedule Your Free Session
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed font-heading font-light">
            Choose a convenient time for a 30-minute strategy session. We'll discuss your goals and create a tailored roadmap for success.
          </p>
        </div>
      </section>

      {/* Booking Steps */}
      <section id="booking-form" className="bg-white py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Progress */}
          <div className="flex items-center justify-center mb-12 gap-2">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-heading font-bold text-sm transition-all ${
                  step >= s ? 'bg-blue text-white' : 'bg-surface text-charcoal/40 border border-gray-200'
                }`}>
                  {step > s ? <CheckCircle size={18} /> : s}
                </div>
                <span className={`text-sm font-medium hidden sm:block ${
                  step >= s ? 'text-navy' : 'text-charcoal/40'
                }`}>
                  {s === 1 ? 'Date & Time' : s === 2 ? 'Service' : 'Your Details'}
                </span>
                {s < 3 && <div className={`w-12 h-0.5 mx-2 ${step > s ? 'bg-blue' : 'bg-gray-200'}`} />}
              </div>
            ))}
          </div>

          {/* Step 1: Date & Time */}
          {step === 1 && (
            <div className="animate-fade-in">
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Calendar */}
                <div className="bg-surface rounded-2xl p-6 border border-gray-100">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-heading font-bold text-navy flex items-center gap-2">
                      <Calendar size={18} className="text-blue" />
                      {monthName} {year}
                    </h3>
                  </div>
                  <div className="grid grid-cols-7 gap-1 mb-2">
                    {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
                      <div key={d} className="text-center text-xs font-semibold text-charcoal/50 py-2">{d}</div>
                    ))}
                  </div>
                  <div className="grid grid-cols-7 gap-1">
                    {days.map((day, i) => (
                      <button
                        key={i}
                        disabled={day.disabled || day.date === 0}
                        onClick={() => setSelectedDate(day.date)}
                        className={`aspect-square rounded-lg text-sm font-medium transition-all ${
                          day.date === 0
                            ? ''
                            : day.disabled
                            ? 'text-charcoal/20 cursor-not-allowed'
                            : selectedDate === day.date
                            ? 'bg-blue text-white shadow-md'
                            : 'text-charcoal hover:bg-blue/10 hover:text-blue'
                        }`}
                      >
                        {day.date > 0 ? day.date : ''}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Time Slots */}
                <div className="bg-surface rounded-2xl p-6 border border-gray-100">
                  <h3 className="font-heading font-bold text-navy flex items-center gap-2 mb-4">
                    <Clock size={18} className="text-blue" />
                    Available Times
                    {selectedDate && (
                      <span className="text-blue text-sm font-normal ml-1">
                        — {monthName} {selectedDate}
                      </span>
                    )}
                  </h3>
                  {!selectedDate ? (
                    <p className="text-charcoal/50 text-sm py-8 text-center">Please select a date first</p>
                  ) : (
                    <div className="grid grid-cols-3 gap-2">
                      {timeSlots.map((slot) => (
                        <button
                          key={slot}
                          onClick={() => setSelectedTime(slot)}
                          className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                            selectedTime === slot
                              ? 'bg-blue text-white shadow-md'
                              : 'bg-white border border-gray-200 text-charcoal hover:border-blue hover:text-blue'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex justify-end mt-8">
                <button
                  onClick={() => setStep(2)}
                  disabled={!selectedDate || !selectedTime}
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-blue text-white font-heading font-semibold rounded-xl hover:bg-blue-hover transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Continue <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Service */}
          {step === 2 && (
            <div className="animate-fade-in max-w-xl mx-auto">
              <h3 className="font-heading font-bold text-xl text-navy text-center mb-6">
                What service are you interested in?
              </h3>
              <div className="space-y-3">
                {serviceTypes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedService(s)}
                    className={`w-full flex items-center gap-3 px-5 py-4 rounded-xl border text-left transition-all ${
                      selectedService === s
                        ? 'border-blue bg-blue/5 ring-1 ring-blue/20 text-navy'
                        : 'border-gray-200 bg-white text-charcoal hover:border-blue/30'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      selectedService === s ? 'border-blue' : 'border-gray-300'
                    }`}>
                      {selectedService === s && <div className="w-2.5 h-2.5 rounded-full bg-blue" />}
                    </div>
                    <span className="font-medium text-sm">{s}</span>
                  </button>
                ))}
              </div>

              <div className="flex justify-between mt-8">
                <button
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-2 px-6 py-3 border-2 border-gray-200 text-charcoal font-heading font-semibold rounded-xl hover:border-navy hover:text-navy transition-all text-sm"
                >
                  <ArrowLeft size={16} /> Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  disabled={!selectedService}
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-blue text-white font-heading font-semibold rounded-xl hover:bg-blue-hover transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Continue <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Details */}
          {step === 3 && (
            <div className="animate-fade-in max-w-xl mx-auto">
              {/* Summary bar */}
              <div className="bg-surface rounded-xl p-4 mb-8 border border-gray-100 flex flex-wrap items-center gap-4 text-sm">
                <div className="flex items-center gap-2 text-charcoal/70">
                  <Calendar size={14} className="text-blue" />
                  {monthName} {selectedDate}, {year}
                </div>
                <div className="flex items-center gap-2 text-charcoal/70">
                  <Clock size={14} className="text-blue" />
                  {selectedTime}
                </div>
                <div className="flex items-center gap-2 text-charcoal/70">
                  <FileText size={14} className="text-blue" />
                  {selectedService}
                </div>
              </div>

              <h3 className="font-heading font-bold text-xl text-navy text-center mb-6">
                Your Contact Details
              </h3>



              {/* Error banner */}
              {status === 'error' && (
                <div className="mb-5 flex items-center gap-3 px-4 py-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm animate-fade-in">
                  <AlertCircle size={18} className="shrink-0" />
                  {errorMsg}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-navy mb-1.5 flex items-center gap-1.5">
                    <User size={14} className="text-blue" /> Full Name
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
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-navy mb-1.5 flex items-center gap-1.5">
                      <Mail size={14} className="text-blue" /> Email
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
                  <div>
                    <label className="block text-sm font-medium text-navy mb-1.5 flex items-center gap-1.5">
                      <Phone size={14} className="text-blue" /> Phone (Optional)
                    </label>
                    <input
                      type="tel"
                      disabled={status === 'loading'}
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+1 (555) 123-4567"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 text-sm outline-none focus:ring-2 focus:ring-blue/30 focus:border-blue transition-all disabled:opacity-50"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy mb-1.5 flex items-center gap-1.5">
                    <FileText size={14} className="text-blue" /> Project Details
                  </label>
                  <textarea
                    rows={4}
                    disabled={status === 'loading'}
                    value={formData.details}
                    onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                    placeholder="Tell us about your project, goals, and any specific requirements..."
                    className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 text-sm outline-none focus:ring-2 focus:ring-blue/30 focus:border-blue transition-all resize-none disabled:opacity-50"
                  />
                </div>

                <div className="flex justify-between pt-2">
                  <button
                    type="button"
                    disabled={status === 'loading'}
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-2 px-6 py-3 border-2 border-gray-200 text-charcoal font-heading font-semibold rounded-xl hover:border-navy hover:text-navy transition-all text-sm disabled:opacity-50"
                  >
                    <ArrowLeft size={16} /> Back
                  </button>
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="inline-flex items-center gap-2 px-7 py-3.5 bg-blue text-white font-heading font-semibold rounded-xl hover:bg-blue-hover transition-colors shadow-lg shadow-blue/20 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Calendar size={16} />
                        Confirm Booking
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
