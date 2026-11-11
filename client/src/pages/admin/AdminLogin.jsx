import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Shield, Lock, Mail, AlertCircle, ArrowRight } from 'lucide-react';

const AdminLogin = () => {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const from = location.state?.from?.pathname || '/admin/dashboard';

  if (isAuthenticated) {
    navigate(from, { replace: true });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email.trim(), password);
      navigate(from, { replace: true });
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
            Restricted Editorial Access for Authorized Journalists & Editors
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
                placeholder="editor@rastramanthan.com"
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
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                required
                className="w-full pl-9 pr-3 py-2 text-xs border border-rm-border rounded focus:outline-none focus:ring-1 focus:ring-rm-red"
              />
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

        {/* Quick Credentials Info for Demo/Evaluation */}
        <div className="p-4 bg-rm-bg border-t border-rm-border text-[11px] text-rm-muted">
          <p className="font-bold text-rm-ink mb-1">Demonstration Staff Credentials:</p>
          <div className="space-y-0.5 font-mono">
            <div>Super Admin: <span className="text-rm-red font-bold">admin@rastramanthan.com</span> / Admin@12345</div>
            <div>Editor: <span className="text-rm-red font-bold">editor@rastramanthan.com</span> / Editor@12345</div>
            <div>Reporter: <span className="text-rm-red font-bold">reporter@rastramanthan.com</span> / Reporter@12345</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;

