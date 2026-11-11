import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  FileText,
  PlusCircle,
  FolderTree,
  Zap,
  Image,
  Video,
  Users,
  Megaphone,
  Mail,
  MessageSquare,
  BarChart3,
  UserCheck,
  Settings,
  ExternalLink,
  Inbox,
} from 'lucide-react';

const AdminSidebar = () => {
  const { user, hasRole } = useAuth();

  const navItems = [
    { label: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Articles', path: '/admin/articles', icon: FileText },
    { label: 'New Article', path: '/admin/articles/create', icon: PlusCircle },
    { label: 'Categories', path: '/admin/categories', icon: FolderTree },
    { label: 'Breaking News', path: '/admin/breaking-news', icon: Zap },
    { label: 'Media Library', path: '/admin/media', icon: Image },
    { label: 'Videos & Broadcast', path: '/admin/videos', icon: Video },
    { label: 'Authors & Byline', path: '/admin/authors', icon: Users },
    { label: 'Advertisements', path: '/admin/advertisements', icon: Megaphone },
    { label: 'Newsletter', path: '/admin/newsletter', icon: Mail },
    { label: 'Contact Inquiries', path: '/admin/inquiries', icon: Inbox },
    { label: 'Comments', path: '/admin/comments', icon: MessageSquare },
    { label: 'Analytics', path: '/admin/analytics', icon: BarChart3 },
  ];

  // Super Admin only routes
  if (hasRole('SUPER_ADMIN')) {
    navItems.push(
      { label: 'Staff Users', path: '/admin/users', icon: UserCheck },
      { label: 'Site Settings', path: '/admin/settings', icon: Settings }
    );
  }

  return (
    <aside className="w-64 bg-rm-ink text-[#E6E4DF] flex flex-col shrink-0 min-h-screen border-r border-[#2A2D34]">
      {/* Brand in Sidebar */}
      <div className="p-4 border-b border-[#2A2D34] flex items-center justify-between">
        <div>
          <span className="font-serif font-black text-lg text-white tracking-tight">
            राष्ट्र मंथन CMS
          </span>
          <span className="block text-[10px] text-rm-red font-mono uppercase tracking-wider">
            Editorial Workspace
          </span>
        </div>
        <a
          href="/"
          target="_blank"
          rel="noreferrer"
          className="text-[#888C94] hover:text-white p-1"
          title="Open Public Site"
        >
          <ExternalLink size={16} />
        </a>
      </div>

      {/* User profile snippet */}
      <div className="p-4 border-b border-[#2A2D34] bg-[#1E2024]/50 flex items-center gap-3">
        {user?.avatar ? (
          <img src={user.avatar} alt="" className="w-9 h-9 rounded-full object-cover border border-[#3A3D44]" />
        ) : (
          <div className="w-9 h-9 rounded-full bg-rm-red text-white font-bold flex items-center justify-center text-xs">
            {user?.name?.charAt(0) || 'U'}
          </div>
        )}
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold text-white truncate">{user?.name}</p>
          <span className="inline-block px-1.5 py-0.2 rounded text-[9px] font-bold uppercase tracking-wider bg-rm-red/20 text-rm-red border border-rm-red/40">
            {user?.role}
          </span>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto text-xs font-medium">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded transition-colors ${
                  isActive
                    ? 'bg-rm-red text-white font-bold shadow-sm'
                    : 'text-[#A5A9B0] hover:bg-[#2A2D34] hover:text-white'
                }`
              }
            >
              <Icon size={16} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Footer Info */}
      <div className="p-3 border-t border-[#2A2D34] text-[10px] text-[#888C94] text-center">
        <span>RastraManthan Engine v1.0</span>
      </div>
    </aside>
  );
};

export default AdminSidebar;

