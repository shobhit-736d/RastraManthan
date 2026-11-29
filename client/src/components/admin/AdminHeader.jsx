import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { LogOut, Globe, User, Bell } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminHeader = () => {
  const { user, logout } = useAuth();

  return (
    <header className="bg-white border-b border-rm-border h-14 px-6 flex items-center justify-between z-30">
      <div className="flex items-center gap-3 text-xs text-rm-muted">
        <span className="font-semibold text-rm-ink">
          {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' })}
        </span>
        <span>•</span>
        <span className="text-green-700 bg-green-50 px-2 py-0.5 rounded border border-green-200 font-medium">
          ● Publishing System Online
        </span>
      </div>

      <div className="flex items-center gap-4 text-xs">
        {user && (
          <Link
            to="/admin/credentials"
            className="hidden sm:flex items-center gap-2 text-rm-muted hover:text-rm-ink transition-colors"
            title="Edit my login credentials & password"
          >
            <User size={14} className="text-rm-ink" />
            <span className="font-semibold text-rm-ink max-w-[180px] truncate">{user.name}</span>
            <span className="px-2 py-0.5 rounded bg-rm-bg border border-rm-border text-[10px] font-bold uppercase text-rm-red">
              {user.role?.replace('_', ' ')}
            </span>
          </Link>
        )}

        <div className="h-4 w-[1px] bg-rm-border hidden sm:block"></div>

        <a
          href="/"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1.5 text-rm-ink hover:text-rm-red transition-colors font-medium"
        >
          <Globe size={15} />
          <span>View Live Site</span>
        </a>

        <div className="h-4 w-[1px] bg-rm-border"></div>

        <button
          onClick={logout}
          className="flex items-center gap-1 text-rm-muted hover:text-rm-red transition-colors font-semibold"
          title="Sign Out"
        >
          <LogOut size={15} />
          <span>Logout</span>
        </button>
      </div>
    </header>
  );
};

export default AdminHeader;

