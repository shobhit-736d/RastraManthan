import React, { useState } from 'react';
import { Navigate, useNavigate, useLocation } from 'react-router-dom';
import { useAuth, getDashboardPathForRole } from '../../context/AuthContext';
import { Lock, Mail, AlertCircle, ArrowRight, ShieldCheck, Eye, EyeOff } from 'lucide-react';

const AdminLogin = () => {
  const { login, user, isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isLoading && isAuthenticated && user) {
    const defaultTarget = getDashboardPathForRole(user.role);
    const requestedFrom = location.state?.from?.pathname;
    const safeTarget =
      requestedFrom && requestedFrom !== '/admin' && requestedFrom !== '/admin/dashboard'
        ? requestedFrom
        : defaultTarget;
    return <Navigate to={safeTarget} replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const data = await login(email.trim(), password);
      const roleTarget = getDashboardPathForRole(data?.user?.role);
      const requestedFrom = location.state?.from?.pathname;
      const safeTarget =
        requestedFrom && requestedFrom !== '/admin' && requestedFrom !== '/admin/dashboard'
          ? requestedFrom
          : roleTarget;
      navigate(safeTarget, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-rm-bg flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md bg-white border border-rm-border rounded-lg shadow-xl overflow-hidden">
        {/* Top Header */}
        <div className="bg-rm-ink text-white p-6 text-center border-b-4 border-rm-red">
          <span className="text-xs uppercase tracking-widest text-rm-red font-bold font-mono">
            RastraManthan Digital CMS
          </span>
          <h2 className="text-2xl font-serif font-black tracking-tight mt-1 text-white">
            राष्ट्र मंथन संपादकीय पोर्टल
          </h2>
          <p className="text-xs text-[#A5A9B0] mt-1">
            Restricted Editorial Access for Authorized Admins, Editors & Reporters
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-800 text-xs rounded flex items-center gap-2">
              <AlertCircle size={15} className="shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-rm-ink mb-1">
              Staff Email Address
            </label>
            <div className="relative">
              <Mail size={16} className="absolute left-3 top-3 text-rm-muted" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@rastramanthan.com"
                autoComplete="email"
                required
                className="w-full pl-9 pr-3 py-2 text-xs border border-rm-border rounded focus:outline-none focus:ring-1 focus:ring-rm-red"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-rm-ink mb-1">
              Password
            </label>
            <div className="relative">
              <Lock size={16} className="absolute left-3 top-3 text-rm-muted" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                autoComplete="current-password"
                required
                className="w-full pl-9 pr-10 py-2 text-xs border border-rm-border rounded focus:outline-none focus:ring-1 focus:ring-rm-red"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-2.5 top-2.5 text-rm-muted hover:text-rm-ink p-0.5"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 bg-rm-red hover:bg-rm-red-dark text-white text-xs font-bold uppercase tracking-wider rounded transition-colors flex items-center justify-center gap-2 shadow-sm disabled:opacity-60"
          >
            <span>{loading ? 'Authenticating...' : 'Sign In to Workspace'}</span>
            <ArrowRight size={14} />
          </button>
        </form>

        {/* Security Notice (No credentials exposed on login page) */}
        <div className="p-4 bg-rm-bg border-t border-rm-border text-[11px] text-rm-muted flex items-start gap-2.5">
          <ShieldCheck size={16} className="text-rm-red shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-rm-ink">Protected Editorial Portal</p>
            <p className="mt-0.5 leading-relaxed">
              Sign in with your assigned staff email and password. Once signed in, you can update your credentials in{' '}
              <span className="font-semibold text-rm-ink">My Credentials</span>, or contact your Super Administrator for password resets.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
