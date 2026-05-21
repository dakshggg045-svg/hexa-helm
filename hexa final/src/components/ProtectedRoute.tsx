import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Loader2 } from 'lucide-react';
import type { ReactNode } from 'react';

interface ProtectedRouteProps {
  children: ReactNode;
  requireAdmin?: boolean;
}

export default function ProtectedRoute({ children, requireAdmin = false }: ProtectedRouteProps) {
  const { user, loading, isAdmin } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface">
        <div className="text-center">
          <Loader2 size={32} className="text-blue animate-spin mx-auto mb-4" />
          <p className="text-charcoal/60 text-sm">Checking authentication...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (requireAdmin && !isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface px-4">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">🚫</span>
          </div>
          <h2 className="text-xl font-heading font-bold text-navy mb-2">Access Denied</h2>
          <p className="text-charcoal/60 text-sm mb-6">
            You don't have admin permissions to view this page. Contact the administrator if you believe this is an error.
          </p>
          <a
            href="#/"
            className="inline-flex items-center px-5 py-2.5 bg-blue text-white font-heading font-semibold rounded-lg hover:bg-blue-hover transition-colors text-sm"
          >
            ← Back to Website
          </a>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
