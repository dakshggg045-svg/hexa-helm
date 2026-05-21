import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import SmoothLink from '../components/SmoothLink';
import HexaLogo from '../components/HexaLogo';
import { Mail, Loader2, AlertCircle, CheckCircle, ArrowLeft } from 'lucide-react';

export default function ForgotPassword() {
  const { resetPassword } = useAuth();
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    const result = await resetPassword(email);
    if (result.success) {
      setStatus('success');
    } else {
      setErrorMsg(result.message);
      setStatus('error');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12" style={{ backgroundColor: isDark ? '#0B0F1A' : '#F8FAFC' }}>
      <div className="w-full max-w-md">
        <SmoothLink to="/login" className="inline-flex items-center gap-2 text-sm text-blue hover:text-blue-hover mb-8 font-medium transition-colors">
          <ArrowLeft size={16} />
          Back to login
        </SmoothLink>

        <div className="rounded-2xl shadow-xl p-6 sm:p-8 border" style={{
          backgroundColor: isDark ? '#111827' : '#FFFFFF',
          borderColor: isDark ? '#1F2937' : '#F3F4F6',
        }}>
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4"><HexaLogo size={48} /></div>
            <h1 className="text-2xl font-bold font-heading" style={{ color: isDark ? '#F8FAFC' : '#0F172A' }}>Reset Password</h1>
            <p className="text-sm mt-1" style={{ color: isDark ? '#94A3B8' : '#64748B' }}>
              Enter your email and we'll send you a reset link
            </p>
          </div>

          {status === 'success' ? (
            <div className="text-center animate-fade-in">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: isDark ? 'rgba(34,197,94,0.15)' : '#DCFCE7' }}>
                <CheckCircle size={32} className="text-green-500" />
              </div>
              <h3 className="text-lg font-bold font-heading mb-2" style={{ color: isDark ? '#F8FAFC' : '#0F172A' }}>Check Your Email</h3>
              <p className="text-sm mb-6" style={{ color: isDark ? '#CBD5E1' : '#64748B' }}>
                We've sent a password reset link to <strong>{email}</strong>. Check your inbox and follow the instructions.
              </p>
              <SmoothLink to="/login" className="inline-flex items-center px-5 py-2.5 bg-blue text-white font-heading font-semibold rounded-xl hover:bg-blue-hover transition-colors text-sm">
                Back to Login
              </SmoothLink>
            </div>
          ) : (
            <>
              {status === 'error' && (
                <div className="mb-5 flex items-center gap-3 px-4 py-3 rounded-xl text-sm animate-fade-in"
                  style={{ backgroundColor: isDark ? 'rgba(239,68,68,0.1)' : '#FEF2F2', border: '1px solid', borderColor: isDark ? 'rgba(239,68,68,0.3)' : '#FECACA', color: '#EF4444' }}>
                  <AlertCircle size={18} className="shrink-0" />{errorMsg}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5" style={{ color: isDark ? '#E2E8F0' : '#0F172A' }}>Email Address</label>
                  <div className="relative">
                    <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-blue" />
                    <input type="email" required disabled={status === 'loading'} value={email} onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com" className="w-full pl-10 pr-4 py-3 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue/30 transition-all disabled:opacity-50"
                      style={{ backgroundColor: isDark ? '#1E293B' : '#F8FAFC', borderWidth: '1px', borderColor: isDark ? '#374151' : '#E5E7EB', color: isDark ? '#F1F5F9' : '#1E293B' }} />
                  </div>
                </div>

                <button type="submit" disabled={status === 'loading'}
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-blue text-white font-heading font-semibold rounded-xl hover:bg-blue-hover transition-colors shadow-lg shadow-blue/20 disabled:opacity-60 disabled:cursor-not-allowed text-sm">
                  {status === 'loading' ? (<><Loader2 size={16} className="animate-spin" /> Sending...</>) : 'Send Reset Link'}
                </button>
              </form>

              <p className="text-center text-sm mt-6" style={{ color: isDark ? '#94A3B8' : '#64748B' }}>
                Remember your password?{' '}
                <SmoothLink to="/login" className="text-blue font-semibold hover:text-blue-hover transition-colors">Sign in</SmoothLink>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
