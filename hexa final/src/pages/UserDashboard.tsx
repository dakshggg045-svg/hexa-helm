import { useEffect, useMemo, useState } from 'react';
import { Calendar, MessageSquare, Mail, User, Clock, ArrowRight, Inbox, CalendarCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { onBookingsChange, onMessagesChange, type Booking, type Message } from '../utils/storage';
import SmoothLink from '../components/SmoothLink';

function StatusBadge({ status }: { status: Booking['status'] }) {
  const styles = {
    pending: 'bg-yellow-100 text-yellow-700',
    confirmed: 'bg-blue-100 text-blue-700',
    completed: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-700',
  };

  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold capitalize ${styles[status]}`}>
      {status}
    </span>
  );
}

function formatDate(isoString: string) {
  const date = new Date(isoString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function UserDashboard() {
  const { user, profile } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    let initialized = 2;

    const unsubBookings = onBookingsChange((data) => {
      setBookings(data);
      initialized -= 1;
      if (initialized <= 0) setLoading(false);
    });

    const unsubMessages = onMessagesChange((data) => {
      setMessages(data);
      initialized -= 1;
      if (initialized <= 0) setLoading(false);
    });

    return () => {
      unsubBookings();
      unsubMessages();
    };
  }, [user]);

  const myBookings = useMemo(() => {
    return bookings.filter((booking) => booking.userId === user?.uid || booking.email === user?.email);
  }, [bookings, user]);

  const myMessages = useMemo(() => {
    return messages.filter((message) => message.userId === user?.uid || message.email === user?.email);
  }, [messages, user]);

  return (
    <div>
      {/* Hero */}
      <section className="bg-navy py-16 md:py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="scroll-blur-reveal">
            <p className="text-blue font-heading font-semibold text-sm uppercase tracking-wider mb-3">My Dashboard</p>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">Welcome back{profile?.displayName ? `, ${profile.displayName.split(' ')[0]}` : ''}</h1>
            <p className="text-gray-300 text-lg max-w-2xl leading-relaxed font-heading font-light">
              Track your consultation requests, submitted messages, and account activity all in one place.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-surface py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl p-5 border border-gray-100">
              <p className="text-charcoal/50 text-xs font-medium mb-1">My Bookings</p>
              <p className="text-2xl font-heading font-bold text-navy">{myBookings.length}</p>
            </div>
            <div className="bg-white rounded-xl p-5 border border-gray-100">
              <p className="text-charcoal/50 text-xs font-medium mb-1">Pending</p>
              <p className="text-2xl font-heading font-bold text-yellow-600">{myBookings.filter((b) => b.status === 'pending').length}</p>
            </div>
            <div className="bg-white rounded-xl p-5 border border-gray-100">
              <p className="text-charcoal/50 text-xs font-medium mb-1">My Messages</p>
              <p className="text-2xl font-heading font-bold text-navy">{myMessages.length}</p>
            </div>
            <div className="bg-white rounded-xl p-5 border border-gray-100">
              <p className="text-charcoal/50 text-xs font-medium mb-1">Email</p>
              <p className="text-sm font-semibold text-blue truncate">{user?.email}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="bg-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="py-16 text-center text-charcoal/60">Loading your dashboard...</div>
          ) : (
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Profile card */}
              <div className="bg-surface rounded-2xl border border-gray-100 p-6 scroll-reveal-left">
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-14 h-14 rounded-full bg-blue text-white flex items-center justify-center text-lg font-bold">
                    {(profile?.displayName || user?.email || 'U').charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h2 className="font-heading font-bold text-xl text-navy">Account Overview</h2>
                    <p className="text-charcoal/60 text-sm">Your saved account details</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-light flex items-center justify-center"><User size={16} className="text-blue" /></div>
                    <div>
                      <p className="text-charcoal/50 text-xs">Name</p>
                      <p className="font-medium text-navy">{profile?.displayName || 'Not set'}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-light flex items-center justify-center"><Mail size={16} className="text-blue" /></div>
                    <div>
                      <p className="text-charcoal/50 text-xs">Email</p>
                      <p className="font-medium text-navy break-all">{user?.email}</p>
                    </div>
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <SmoothLink to="/booking" section="booking-form" className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue text-white text-sm font-semibold rounded-lg hover:bg-blue-hover transition-colors">
                    <Calendar size={15} /> New Booking
                  </SmoothLink>
                  <SmoothLink to="/contact" section="contact-form" className="inline-flex items-center gap-2 px-4 py-2.5 border border-gray-200 text-charcoal text-sm font-semibold rounded-lg hover:border-blue hover:text-blue transition-colors">
                    <MessageSquare size={15} /> Contact Team
                  </SmoothLink>
                </div>
              </div>

              {/* Recent bookings */}
              <div className="bg-surface rounded-2xl border border-gray-100 p-6 scroll-reveal-right">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h2 className="font-heading font-bold text-xl text-navy">My Bookings</h2>
                    <p className="text-charcoal/60 text-sm">Real-time status of your consultations</p>
                  </div>
                  <Calendar className="text-blue" size={20} />
                </div>

                {myBookings.length === 0 ? (
                  <div className="text-center py-10">
                    <CalendarCheck size={36} className="text-charcoal/20 mx-auto mb-3" />
                    <p className="text-charcoal/50 text-sm mb-4">No bookings yet</p>
                    <SmoothLink to="/booking" section="booking-form" className="inline-flex items-center gap-2 text-blue text-sm font-semibold hover:text-blue-hover">
                      Book your first consultation <ArrowRight size={14} />
                    </SmoothLink>
                  </div>
                ) : (
                  <div className="space-y-3 max-h-[420px] overflow-y-auto">
                    {myBookings.map((booking) => (
                      <div key={booking.id} className="bg-white rounded-xl border border-gray-100 p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                          <p className="font-semibold text-navy text-sm">{booking.service}</p>
                          <StatusBadge status={booking.status} />
                        </div>
                        <div className="flex items-center gap-2 text-xs text-charcoal/60 mb-1">
                          <Calendar size={13} className="text-blue" />
                          {booking.date} at {booking.time}
                        </div>
                        {booking.details && (
                          <p className="text-xs text-charcoal/70 mt-2 line-clamp-3">{booking.details}</p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* My messages */}
              <div className="lg:col-span-2 bg-surface rounded-2xl border border-gray-100 p-6 scroll-reveal">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h2 className="font-heading font-bold text-xl text-navy">My Messages</h2>
                    <p className="text-charcoal/60 text-sm">Messages you sent to the Hexa Helm team</p>
                  </div>
                  <MessageSquare className="text-blue" size={20} />
                </div>

                {myMessages.length === 0 ? (
                  <div className="text-center py-10">
                    <Inbox size={36} className="text-charcoal/20 mx-auto mb-3" />
                    <p className="text-charcoal/50 text-sm mb-4">No messages sent yet</p>
                    <SmoothLink to="/contact" section="contact-form" className="inline-flex items-center gap-2 text-blue text-sm font-semibold hover:text-blue-hover">
                      Send your first message <ArrowRight size={14} />
                    </SmoothLink>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 gap-4">
                    {myMessages.map((message) => (
                      <div key={message.id} className="bg-white rounded-xl border border-gray-100 p-4">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <p className="font-semibold text-navy text-sm truncate">{message.subject || 'Quick Message'}</p>
                          <span className={`w-2 h-2 rounded-full mt-1 ${message.read ? 'bg-green-400' : 'bg-blue'}`} title={message.read ? 'Read' : 'Unread'} />
                        </div>
                        <p className="text-xs text-charcoal/60 flex items-center gap-1.5 mb-2">
                          <Clock size={12} className="text-blue" />
                          {formatDate(message.createdAt)}
                        </p>
                        <p className="text-sm text-charcoal/80 line-clamp-4 whitespace-pre-wrap">{message.message}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
