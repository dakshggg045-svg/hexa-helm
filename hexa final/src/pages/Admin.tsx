import { useState, useEffect, useCallback, useRef } from 'react';
import {
  Lock, LogOut, MessageSquare, Calendar, Mail, Phone, Clock,
  Trash2, CheckCircle, Eye, EyeOff, FileText, Filter,
  Inbox, CalendarCheck, XCircle,
  AlertTriangle, X, ArrowLeft, Moon, Sun
} from 'lucide-react';
import {
  deleteMessage, deleteBooking,
  markMessageRead, updateBookingStatus,
  onMessagesChange, onBookingsChange,
  type Message, type Booking
} from '../utils/storage';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

type Tab = 'messages' | 'bookings';

/* ── Toast Notification ── */
interface Toast {
  id: string;
  type: 'message' | 'booking';
  title: string;
  subtitle: string;
  time: string;
}

function ToastContainer({ toasts, onDismiss }: { toasts: Toast[]; onDismiss: (id: string) => void }) {
  return (
    <div className="fixed top-20 right-4 z-[70] flex flex-col gap-2 w-80 max-w-[calc(100vw-2rem)]">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="toast-enter bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-700 p-4 flex items-start gap-3 cursor-pointer hover:shadow-3xl transition-shadow"
          onClick={() => onDismiss(toast.id)}
        >
          <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
            toast.type === 'message' ? 'bg-blue/10' : 'bg-green-100 dark:bg-green-900/30'
          }`}>
            {toast.type === 'message' ? (
              <MessageSquare size={16} className="text-blue" />
            ) : (
              <Calendar size={16} className="text-green-600" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-navy dark:text-white truncate">{toast.title}</p>
            <p className="text-xs text-charcoal/60 dark:text-gray-400 truncate">{toast.subtitle}</p>
            <p className="text-[10px] text-charcoal/40 dark:text-gray-500 mt-1">{toast.time}</p>
          </div>
          <button className="text-charcoal/30 hover:text-charcoal/60 dark:text-gray-500 dark:hover:text-gray-300 shrink-0 p-0.5">
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
type BookingFilter = 'all' | 'pending' | 'confirmed' | 'completed' | 'cancelled';

/* ── Custom Confirm Modal ── */
interface ConfirmModalProps {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: 'danger' | 'warning';
  onConfirm: () => void;
  onCancel: () => void;
}

function ConfirmModal({
  open,
  title,
  message,
  confirmLabel = 'Delete',
  cancelLabel = 'Cancel',
  variant = 'danger',
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, onCancel]);

  if (!open) return null;

  const iconBg = variant === 'danger' ? 'bg-red-100' : 'bg-yellow-100';
  const iconColor = variant === 'danger' ? 'text-red-600' : 'text-yellow-600';
  const btnBg = variant === 'danger'
    ? 'bg-red-700 hover:bg-red-800 border border-red-900/20 focus:ring-red-300'
    : 'bg-yellow-600 hover:bg-yellow-700 border border-yellow-900/20 focus:ring-yellow-300';

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-navy/60 backdrop-blur-sm animate-fade-in"
        onClick={onCancel}
      />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-fade-in-up">
        <button
          onClick={onCancel}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-charcoal/40 hover:text-charcoal hover:bg-gray-100 transition-colors"
        >
          <X size={18} />
        </button>
        <div className="p-6 sm:p-8">
          <div className={`w-14 h-14 ${iconBg} rounded-2xl flex items-center justify-center mx-auto mb-5`}>
            <AlertTriangle size={28} className={iconColor} />
          </div>
          <h3 className="text-xl font-heading font-bold tracking-tight text-navy text-center mb-2">
            {title}
          </h3>
          <p className="text-charcoal/60 text-sm text-center leading-relaxed mb-8">
            {message}
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={onCancel}
              className="flex-1 px-5 py-3 border-2 border-gray-200 text-charcoal font-heading font-semibold rounded-xl hover:border-gray-300 hover:bg-gray-50 transition-all text-sm"
            >
              {cancelLabel}
            </button>
            <button
              onClick={onConfirm}
              className={`flex-1 min-w-0 px-5 py-3.5 ${btnBg} font-heading font-bold rounded-xl transition-all text-sm shadow-lg focus:ring-4 flex items-center justify-center gap-2 whitespace-nowrap`}
            >
              <Trash2 size={15} className="shrink-0 text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.25)]" />
              <span className="whitespace-nowrap text-white tracking-wide drop-shadow-[0_1px_1px_rgba(0,0,0,0.25)]">{confirmLabel}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Old LoginForm removed — auth is now handled by Firebase via ProtectedRoute */

/* ── Helpers ── */
function formatDate(isoString: string): string {
  const date = new Date(isoString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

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

/* ── Main Admin Component ── */
export default function Admin() {
  const { theme, toggleTheme } = useTheme();
  const { logout: firebaseLogout, profile: adminProfile } = useAuth();
  const [tab, setTab] = useState<Tab>('messages');
  const [messages, setMessages] = useState<Message[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [bookingFilter, setBookingFilter] = useState<BookingFilter>('all');
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const prevMessageCount = useRef<number | null>(null);
  const prevBookingCount = useRef<number | null>(null);

  const addToast = useCallback((toast: Omit<Toast, 'id'>) => {
    const id = Date.now().toString(36) + Math.random().toString(36).substr(2);
    setToasts((prev) => [...prev, { ...toast, id }]);
    // Auto-dismiss after 5 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 5000);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Confirm modal state
  const [confirmModal, setConfirmModal] = useState<{
    open: boolean;
    title: string;
    message: string;
    confirmLabel: string;
    onConfirm: () => void;
  }>({ open: false, title: '', message: '', confirmLabel: '', onConfirm: () => {} });

  const showConfirm = useCallback(
    (title: string, message: string, confirmLabel: string, onConfirm: () => void) => {
      setConfirmModal({ open: true, title, message, confirmLabel, onConfirm });
    },
    []
  );

  const closeConfirm = useCallback(() => {
    setConfirmModal((prev) => ({ ...prev, open: false }));
  }, []);

  // Real-time listeners — data auto-updates when Firestore changes
  useEffect(() => {

    setLoading(true);
    let initialLoad = 2;

    const unsubMessages = onMessagesChange((data) => {
      // Show toast for new messages (not on initial load)
      if (prevMessageCount.current !== null && data.length > prevMessageCount.current) {
        const newMsg = data[0]; // newest message (ordered desc)
        if (newMsg) {
          addToast({
            type: 'message',
            title: `New message from ${newMsg.name}`,
            subtitle: newMsg.subject || newMsg.message.slice(0, 50) + '...',
            time: 'Just now',
          });
        }
      }
      prevMessageCount.current = data.length;
      setMessages(data);
      initialLoad--;
      if (initialLoad <= 0) setLoading(false);
    });

    const unsubBookings = onBookingsChange((data) => {
      // Show toast for new bookings (not on initial load)
      if (prevBookingCount.current !== null && data.length > prevBookingCount.current) {
        const newBooking = data[0];
        if (newBooking) {
          addToast({
            type: 'booking',
            title: `New booking from ${newBooking.name}`,
            subtitle: `${newBooking.service} — ${newBooking.date} at ${newBooking.time}`,
            time: 'Just now',
          });
        }
      }
      prevBookingCount.current = data.length;
      setBookings(data);
      initialLoad--;
      if (initialLoad <= 0) setLoading(false);
    });

    return () => {
      unsubMessages();
      unsubBookings();
    };
  }, [addToast]);

  const handleLogout = async () => {
    await firebaseLogout();
  };

  const handleDeleteMessage = (id: string) => {
    showConfirm(
      'Delete Message',
      'This action cannot be undone. The message will be permanently removed from your dashboard.',
      'Delete Message',
      async () => {
        closeConfirm();
        await deleteMessage(id);
        // No need to re-fetch — onSnapshot will update automatically
        if (selectedMessage?.id === id) setSelectedMessage(null);
      }
    );
  };

  const handleDeleteBooking = (id: string) => {
    showConfirm(
      'Delete Booking',
      'This action cannot be undone. The booking record will be permanently removed from your dashboard.',
      'Delete Booking',
      async () => {
        closeConfirm();
        await deleteBooking(id);
        // No need to re-fetch — onSnapshot will update automatically
        if (selectedBooking?.id === id) setSelectedBooking(null);
      }
    );
  };

  const handleMarkRead = async (id: string) => {
    await markMessageRead(id);
    // No need to re-fetch — onSnapshot will update automatically
  };

  const handleUpdateStatus = async (id: string, status: Booking['status']) => {
    await updateBookingStatus(id, status);
    // No need to re-fetch — onSnapshot will update automatically
    if (selectedBooking?.id === id) {
      setSelectedBooking({ ...selectedBooking, status });
    }
  };

  const filteredBookings = bookingFilter === 'all'
    ? bookings
    : bookings.filter(b => b.status === bookingFilter);

  const unreadCount = messages.filter(m => !m.read).length;
  const pendingCount = bookings.filter(b => b.status === 'pending').length;

  return (
    <div className="min-h-screen bg-surface">
      {/* ── Header ── */}
      <header className="bg-navy text-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-8 h-8 sm:w-9 sm:h-9 bg-blue rounded-lg flex items-center justify-center shrink-0">
                <Lock size={16} />
              </div>
              <div>
                <h1 className="font-heading font-bold text-sm sm:text-base text-white">Admin Dashboard</h1>
                <p className="text-gray-400 text-[10px] sm:text-xs hidden sm:block">{adminProfile?.displayName || 'Hexa Helm'}</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-3">
              <a
                href="#/"
                className="hidden sm:flex items-center gap-1.5 px-3 py-2 hover:bg-white/10 rounded-lg transition-colors text-sm text-gray-400 hover:text-white"
              >
                ← Website
              </a>
              <div className="flex items-center gap-1.5 px-2 py-1 bg-green-500/20 rounded-lg" title="Live updates active">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-green-300 text-[10px] sm:text-xs font-medium hidden sm:inline">Live</span>
              </div>
              <button
                onClick={toggleTheme}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {theme === 'dark' ? <Sun size={16} className="text-yellow-400" /> : <Moon size={16} className="text-gray-300" />}
              </button>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-1.5 sm:py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors text-xs sm:text-sm font-medium"
              >
                <LogOut size={14} className="sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Logout</span>
                <span className="sm:hidden">Exit</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ── Tabs ── */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex">
            <button
              onClick={() => { setTab('messages'); setSelectedMessage(null); }}
              className={`flex-1 sm:flex-none flex items-center justify-center sm:justify-start gap-2 px-3 sm:px-5 py-3 sm:py-4 font-heading font-semibold text-xs sm:text-sm border-b-2 transition-colors ${
                tab === 'messages'
                  ? 'border-blue text-blue'
                  : 'border-transparent text-charcoal/60 hover:text-navy'
              }`}
            >
              <MessageSquare size={16} className="sm:w-[18px] sm:h-[18px]" />
              Messages
              {unreadCount > 0 && (
                <span className="px-1.5 sm:px-2 py-0.5 bg-blue text-white text-[10px] sm:text-xs rounded-full">{unreadCount}</span>
              )}
            </button>
            <button
              onClick={() => { setTab('bookings'); setSelectedBooking(null); }}
              className={`flex-1 sm:flex-none flex items-center justify-center sm:justify-start gap-2 px-3 sm:px-5 py-3 sm:py-4 font-heading font-semibold text-xs sm:text-sm border-b-2 transition-colors ${
                tab === 'bookings'
                  ? 'border-blue text-blue'
                  : 'border-transparent text-charcoal/60 hover:text-navy'
              }`}
            >
              <Calendar size={16} className="sm:w-[18px] sm:h-[18px]" />
              Bookings
              {pendingCount > 0 && (
                <span className="px-1.5 sm:px-2 py-0.5 bg-yellow-500 text-white text-[10px] sm:text-xs rounded-full">{pendingCount}</span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* ── Stats ── */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-4 sm:pt-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4 mb-4 sm:mb-6">
          <div className="bg-white rounded-xl p-3 sm:p-4 border border-gray-100">
            <p className="text-charcoal/50 text-[10px] sm:text-xs font-medium mb-0.5 sm:mb-1">Total Messages</p>
            <p className="text-xl sm:text-2xl font-heading font-bold text-navy">{messages.length}</p>
          </div>
          <div className="bg-white rounded-xl p-3 sm:p-4 border border-gray-100">
            <p className="text-charcoal/50 text-[10px] sm:text-xs font-medium mb-0.5 sm:mb-1">Unread</p>
            <p className="text-xl sm:text-2xl font-heading font-bold text-blue">{unreadCount}</p>
          </div>
          <div className="bg-white rounded-xl p-3 sm:p-4 border border-gray-100">
            <p className="text-charcoal/50 text-[10px] sm:text-xs font-medium mb-0.5 sm:mb-1">Total Bookings</p>
            <p className="text-xl sm:text-2xl font-heading font-bold text-navy">{bookings.length}</p>
          </div>
          <div className="bg-white rounded-xl p-3 sm:p-4 border border-gray-100">
            <p className="text-charcoal/50 text-[10px] sm:text-xs font-medium mb-0.5 sm:mb-1">Pending</p>
            <p className="text-xl sm:text-2xl font-heading font-bold text-yellow-600">{pendingCount}</p>
          </div>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 mb-4 sm:mb-6 flex items-start gap-2 sm:gap-3">
          <CheckCircle size={14} className="text-green-600 shrink-0 mt-0.5 sm:w-4 sm:h-4" />
          <p className="text-green-800 text-[10px] sm:text-xs leading-relaxed">
            <strong>🔥 Firebase Connected:</strong> All messages and bookings are stored in Firestore and synced across all devices in real-time.
          </p>
        </div>
      </div>

      {/* ── Content ── */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pb-8">
        {loading && (
          <div className="flex items-center justify-center py-12">
            <div className="w-8 h-8 border-4 border-blue border-t-transparent rounded-full animate-spin" />
            <span className="ml-3 text-charcoal/60 text-sm">Loading data...</span>
          </div>
        )}

        {/* ════════════ MESSAGES TAB ════════════ */}
        {!loading && tab === 'messages' && (
          <div className="grid lg:grid-cols-3 gap-4 sm:gap-6">
            {/* Messages List — hidden on mobile when a message is selected */}
            <div className={`lg:col-span-1 space-y-3 ${selectedMessage ? 'hidden lg:block' : ''}`}>
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <h2 className="font-heading font-bold text-navy text-sm sm:text-base">All Messages</h2>
                <span className="text-charcoal/50 text-xs sm:text-sm">{messages.length} total</span>
              </div>

              {messages.length === 0 ? (
                <div className="bg-white rounded-xl p-8 text-center border border-gray-100">
                  <Inbox size={36} className="text-charcoal/20 mx-auto mb-3 sm:w-10 sm:h-10" />
                  <p className="text-charcoal/50 text-sm">No messages yet</p>
                </div>
              ) : (
                <div className="space-y-2 max-h-[calc(100vh-320px)] overflow-y-auto">
                  {messages.map((msg) => (
                    <button
                      key={msg.id}
                      onClick={() => { setSelectedMessage(msg); handleMarkRead(msg.id); }}
                      className={`w-full text-left p-3 sm:p-4 rounded-xl border transition-all ${
                        selectedMessage?.id === msg.id
                          ? 'bg-blue/5 border-blue/20 ring-1 ring-blue/20'
                          : msg.read
                          ? 'bg-white border-gray-100 hover:border-gray-200'
                          : 'bg-blue-light/30 border-blue/10 hover:border-blue/20'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <p className={`font-semibold text-sm truncate ${!msg.read ? 'text-navy' : 'text-charcoal/70'}`}>
                          {msg.name}
                        </p>
                        {!msg.read && <span className="w-2 h-2 rounded-full bg-blue shrink-0 mt-1.5" />}
                      </div>
                      <p className="text-charcoal/50 text-xs truncate mb-1">{msg.subject || msg.message}</p>
                      <div className="flex items-center gap-2 text-[10px] text-charcoal/40">
                        <span className="capitalize">{msg.source}</span>
                        <span>•</span>
                        <span>{formatDate(msg.createdAt)}</span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Message Detail — full-width on mobile when selected */}
            <div className={`lg:col-span-2 ${selectedMessage ? '' : 'hidden lg:block'}`}>
              {selectedMessage ? (
                <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                  {/* Mobile back button */}
                  <button
                    onClick={() => setSelectedMessage(null)}
                    className="lg:hidden flex items-center gap-2 px-4 py-3 text-sm text-blue font-medium border-b border-gray-100 w-full hover:bg-gray-50 transition-colors"
                  >
                    <ArrowLeft size={16} />
                    Back to Messages
                  </button>
                  <div className="p-4 sm:p-6 border-b border-gray-100">
                    <div className="flex items-start justify-between">
                      <div className="min-w-0 flex-1">
                        <h3 className="font-heading font-bold text-base sm:text-lg text-navy truncate">{selectedMessage.name}</h3>
                        <p className="text-charcoal/60 text-xs sm:text-sm flex items-center gap-2 mt-1">
                          <Mail size={14} className="shrink-0" />
                          <span className="truncate">{selectedMessage.email}</span>
                        </p>
                      </div>
                      <button
                        onClick={() => handleDeleteMessage(selectedMessage.id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors shrink-0 ml-2"
                        title="Delete message"
                      >
                        <Trash2 size={16} className="sm:w-[18px] sm:h-[18px]" />
                      </button>
                    </div>
                    {selectedMessage.subject && (
                      <p className="mt-3 text-navy font-medium text-sm">Subject: {selectedMessage.subject}</p>
                    )}
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-3 text-xs text-charcoal/50">
                      <span className="px-2 py-1 bg-surface rounded capitalize">{selectedMessage.source}</span>
                      <span>{formatDate(selectedMessage.createdAt)}</span>
                    </div>
                  </div>
                  <div className="p-4 sm:p-6">
                    <p className="text-charcoal/80 text-sm leading-relaxed whitespace-pre-wrap">{selectedMessage.message}</p>
                  </div>
                  <div className="p-3 sm:p-4 bg-surface border-t border-gray-100">
                    <a
                      href={`mailto:${selectedMessage.email}?subject=Re: ${selectedMessage.subject || 'Your inquiry'}`}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-blue text-white text-xs sm:text-sm font-semibold rounded-lg hover:bg-blue-hover transition-colors"
                    >
                      <Mail size={14} />
                      Reply via Email
                    </a>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-xl border border-gray-100 p-12 text-center">
                  <EyeOff size={40} className="text-charcoal/20 mx-auto mb-3" />
                  <p className="text-charcoal/50 text-sm">Select a message to view details</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ════════════ BOOKINGS TAB ════════════ */}
        {!loading && tab === 'bookings' && (
          <div className="grid lg:grid-cols-3 gap-4 sm:gap-6">
            {/* Bookings List — hidden on mobile when a booking is selected */}
            <div className={`lg:col-span-1 space-y-3 ${selectedBooking ? 'hidden lg:block' : ''}`}>
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <h2 className="font-heading font-bold text-navy text-sm sm:text-base">All Bookings</h2>
                <span className="text-charcoal/50 text-xs sm:text-sm">{bookings.length} total</span>
              </div>

              {/* Filter */}
              <div className="flex items-center gap-1.5 sm:gap-2 mb-3 sm:mb-4 overflow-x-auto pb-2 -mx-1 px-1">
                <Filter size={14} className="text-charcoal/40 shrink-0" />
                {(['all', 'pending', 'confirmed', 'completed', 'cancelled'] as BookingFilter[]).map((f) => (
                  <button
                    key={f}
                    onClick={() => setBookingFilter(f)}
                    className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg text-[10px] sm:text-xs font-medium capitalize whitespace-nowrap transition-colors ${
                      bookingFilter === f
                        ? 'bg-navy text-white'
                        : 'bg-white text-charcoal/60 hover:text-navy border border-gray-100'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>

              {filteredBookings.length === 0 ? (
                <div className="bg-white rounded-xl p-8 text-center border border-gray-100">
                  <CalendarCheck size={36} className="text-charcoal/20 mx-auto mb-3 sm:w-10 sm:h-10" />
                  <p className="text-charcoal/50 text-sm">No bookings found</p>
                </div>
              ) : (
                <div className="space-y-2 max-h-[calc(100vh-380px)] sm:max-h-[calc(100vh-340px)] overflow-y-auto">
                  {filteredBookings.map((booking) => (
                    <button
                      key={booking.id}
                      onClick={() => setSelectedBooking(booking)}
                      className={`w-full text-left p-3 sm:p-4 rounded-xl border transition-all ${
                        selectedBooking?.id === booking.id
                          ? 'bg-blue/5 border-blue/20 ring-1 ring-blue/20'
                          : 'bg-white border-gray-100 hover:border-gray-200'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <p className="font-semibold text-sm text-navy truncate">{booking.name}</p>
                        <StatusBadge status={booking.status} />
                      </div>
                      <p className="text-charcoal/60 text-xs mb-1">{booking.service}</p>
                      <div className="flex items-center gap-2 text-[10px] text-charcoal/40">
                        <span>{booking.date}</span>
                        <span>•</span>
                        <span>{booking.time}</span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Booking Detail — full-width on mobile when selected */}
            <div className={`lg:col-span-2 ${selectedBooking ? '' : 'hidden lg:block'}`}>
              {selectedBooking ? (
                <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                  {/* Mobile back button */}
                  <button
                    onClick={() => setSelectedBooking(null)}
                    className="lg:hidden flex items-center gap-2 px-4 py-3 text-sm text-blue font-medium border-b border-gray-100 w-full hover:bg-gray-50 transition-colors"
                  >
                    <ArrowLeft size={16} />
                    Back to Bookings
                  </button>

                  {/* Header */}
                  <div className="p-4 sm:p-6 border-b border-gray-100">
                    <div className="flex items-start justify-between">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-1">
                          <h3 className="font-heading font-bold text-base sm:text-lg text-navy">{selectedBooking.name}</h3>
                          <StatusBadge status={selectedBooking.status} />
                        </div>
                        <p className="text-charcoal/60 text-xs sm:text-sm">{selectedBooking.service}</p>
                      </div>
                      <button
                        onClick={() => handleDeleteBooking(selectedBooking.id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors shrink-0 ml-2"
                        title="Delete booking"
                      >
                        <Trash2 size={16} className="sm:w-[18px] sm:h-[18px]" />
                      </button>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="p-4 sm:p-6 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                      <div className="flex items-center gap-3 text-sm">
                        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-blue-light flex items-center justify-center shrink-0">
                          <Calendar size={14} className="text-blue sm:w-4 sm:h-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-charcoal/50 text-[10px] sm:text-xs">Date & Time</p>
                          <p className="font-medium text-navy text-xs sm:text-sm truncate">{selectedBooking.date} at {selectedBooking.time}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-blue-light flex items-center justify-center shrink-0">
                          <Mail size={14} className="text-blue sm:w-4 sm:h-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-charcoal/50 text-[10px] sm:text-xs">Email</p>
                          <p className="font-medium text-navy text-xs sm:text-sm truncate">{selectedBooking.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-blue-light flex items-center justify-center shrink-0">
                          <Phone size={14} className="text-blue sm:w-4 sm:h-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-charcoal/50 text-[10px] sm:text-xs">Phone</p>
                          <p className="font-medium text-navy text-xs sm:text-sm">{selectedBooking.phone || 'Not provided'}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-blue-light flex items-center justify-center shrink-0">
                          <Clock size={14} className="text-blue sm:w-4 sm:h-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-charcoal/50 text-[10px] sm:text-xs">Submitted</p>
                          <p className="font-medium text-navy text-xs sm:text-sm">{formatDate(selectedBooking.createdAt)}</p>
                        </div>
                      </div>
                    </div>

                    {selectedBooking.details && (
                      <div className="pt-4 border-t border-gray-100">
                        <div className="flex items-center gap-2 text-xs sm:text-sm text-charcoal/50 mb-2">
                          <FileText size={14} />
                          Project Details
                        </div>
                        <p className="text-charcoal/80 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap">
                          {selectedBooking.details}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Status Actions */}
                  <div className="p-3 sm:p-4 bg-surface border-t border-gray-100">
                    <p className="text-[10px] sm:text-xs text-charcoal/50 mb-2">Update status:</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedBooking.status !== 'confirmed' && (
                        <button
                          onClick={() => handleUpdateStatus(selectedBooking.id, 'confirmed')}
                          className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 bg-blue text-white text-[10px] sm:text-xs font-semibold rounded-lg hover:bg-blue-hover transition-colors"
                        >
                          <CheckCircle size={12} />
                          Confirm
                        </button>
                      )}
                      {selectedBooking.status !== 'completed' && (
                        <button
                          onClick={() => handleUpdateStatus(selectedBooking.id, 'completed')}
                          className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 bg-green-600 text-white text-[10px] sm:text-xs font-semibold rounded-lg hover:bg-green-700 transition-colors"
                        >
                          <CheckCircle size={12} />
                          Complete
                        </button>
                      )}
                      {selectedBooking.status !== 'cancelled' && (
                        <button
                          onClick={() => handleUpdateStatus(selectedBooking.id, 'cancelled')}
                          className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 bg-red-500 text-white text-[10px] sm:text-xs font-semibold rounded-lg hover:bg-red-600 transition-colors"
                        >
                          <XCircle size={12} />
                          Cancel
                        </button>
                      )}
                      <a
                        href={`mailto:${selectedBooking.email}?subject=Your Hexa Helm Consultation`}
                        className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 bg-navy text-white text-[10px] sm:text-xs font-semibold rounded-lg hover:bg-navy-light transition-colors sm:ml-auto"
                      >
                        <Mail size={12} />
                        Email Client
                      </a>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-xl border border-gray-100 p-12 text-center">
                  <Eye size={40} className="text-charcoal/20 mx-auto mb-3" />
                  <p className="text-charcoal/50 text-sm">Select a booking to view details</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />

      {/* Confirm Modal */}
      <ConfirmModal
        open={confirmModal.open}
        title={confirmModal.title}
        message={confirmModal.message}
        confirmLabel={confirmModal.confirmLabel}
        onConfirm={confirmModal.onConfirm}
        onCancel={closeConfirm}
      />
    </div>
  );
}
