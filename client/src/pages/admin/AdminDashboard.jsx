import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminService } from '../../services/adminService';
import { useAuth } from '../../context/AuthContext';
import {
  FileText,
  CheckCircle,
  Clock,
  FolderTree,
  Users,
  Eye,
  PlusCircle,
  TrendingUp,
  ArrowRight,
  Mail,
  Edit2,
  Zap,
  Settings,
  Image,
  ShieldCheck,
} from 'lucide-react';

const AdminDashboard = () => {
  const { user } = useAuth();
  const role = user?.role || 'REPORTER';
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    adminService
      .getDashboardAnalytics()
      .then((res) => {
        setData(res.data);
      })
      .catch((err) => {
        console.error('Error fetching dashboard analytics:', err);
        setError(err.response?.data?.message || 'Unable to load dashboard metrics.');
      })
      .finally(() => {
        setLoading(false);
      });
  }, [role]);

  if (loading) {
    return (
      <div className="py-24 text-center">
        <div className="inline-block w-8 h-8 border-4 border-rm-red border-t-transparent rounded-full animate-spin"></div>
        <p className="text-xs uppercase font-bold text-rm-muted tracking-widest mt-3">
          Loading {role.replace('_', ' ')} Dashboard...
        </p>
      </div>
    );
  }

  const stats = data?.stats || {};
  const mostViewed = data?.mostViewedArticles || [];
  const pendingReview = data?.pendingReviewArticles || [];
  const myArticles = data?.myArticles || [];
  const categories = data?.categoryDistribution || [];

  // ==================== 1. REPORTER DASHBOARD ====================
  if (role === 'REPORTER') {
    const statusBadges = {
      PUBLISHED: 'bg-green-100 text-green-800 border-green-200',
      DRAFT: 'bg-gray-100 text-gray-800 border-gray-200',
      PENDING_REVIEW: 'bg-amber-100 text-amber-800 border-amber-200',
      SCHEDULED: 'bg-blue-100 text-blue-800 border-blue-200',
    };

    return (
      <div className="space-y-6 animate-fade-in pb-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-rm-border">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-serif font-black text-rm-ink">
                Reporter Writing Dashboard
              </h1>
              <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-800 border border-blue-200 text-[10px] font-bold uppercase">
                Reporter
              </span>
            </div>
            <p className="text-xs text-rm-muted mt-0.5">
              Welcome, {user?.name}. Draft dispatches, upload field photos, and submit stories for editorial review.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/admin/media"
              className="flex items-center gap-1.5 px-3.5 py-2 bg-white border border-rm-border hover:bg-rm-bg text-rm-ink text-xs font-bold rounded transition-colors"
            >
              <Image size={15} />
              <span>Media Library</span>
            </Link>
            <Link
              to="/admin/articles/create"
              className="flex items-center gap-1.5 px-3.5 py-2 bg-rm-red hover:bg-rm-red-dark text-white text-xs font-bold rounded shadow-sm transition-colors"
            >
              <PlusCircle size={15} />
              <span>Write New Article</span>
            </Link>
          </div>
        </div>

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 text-red-800 text-xs rounded">{error}</div>
        )}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-rm-border p-4 rounded shadow-sm border-l-4 border-l-rm-ink">
            <div className="flex items-center justify-between text-xs text-rm-muted mb-1">
              <span>My Total Stories</span>
              <FileText size={16} className="text-rm-ink" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-rm-ink">{stats.totalArticles || 0}</div>
            <span className="text-[10px] text-rm-muted">All drafts & submissions</span>
          </div>

          <div className="bg-white border border-rm-border p-4 rounded shadow-sm border-l-4 border-l-green-600">
            <div className="flex items-center justify-between text-xs text-rm-muted mb-1">
              <span>Published Reports</span>
              <CheckCircle size={16} className="text-green-600" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-rm-ink">{stats.publishedArticles || 0}</div>
            <span className="text-[10px] text-rm-muted">Approved & live</span>
          </div>

          <div className="bg-white border border-rm-border p-4 rounded shadow-sm border-l-4 border-l-amber-500">
            <div className="flex items-center justify-between text-xs text-rm-muted mb-1">
              <span>Pending / Drafts</span>
              <Clock size={16} className="text-amber-500" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-rm-ink">
              {(stats.draftArticles || 0) + (stats.pendingArticles || 0)}
            </div>
            <span className="text-[10px] text-rm-muted">
              {stats.pendingArticles || 0} in review • {stats.draftArticles || 0} drafts
            </span>
          </div>

          <div className="bg-white border border-rm-border p-4 rounded shadow-sm border-l-4 border-l-rm-red">
            <div className="flex items-center justify-between text-xs text-rm-muted mb-1">
              <span>My Readership</span>
              <Eye size={16} className="text-rm-red" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-rm-ink">
              {(stats.totalViews || 0).toLocaleString()}
            </div>
            <span className="text-[10px] text-rm-muted">Total story views</span>
          </div>
        </div>

        {/* Reporter's Own Articles Table */}
        <div className="bg-white border border-rm-border p-5 rounded shadow-sm">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-rm-border">
            <h3 className="font-serif font-bold text-base text-rm-ink">
              My Recent Dispatches & Drafts
            </h3>
            <Link to="/admin/articles" className="text-xs font-bold text-rm-red hover:underline flex items-center gap-1">
              <span>View All My Articles</span>
              <ArrowRight size={12} />
            </Link>
          </div>

          {myArticles.length === 0 ? (
            <div className="py-10 text-center text-xs text-rm-muted">
              <p className="mb-3">You have not created any dispatches yet.</p>
              <Link
                to="/admin/articles/create"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-rm-red text-white font-bold rounded"
              >
                <PlusCircle size={14} />
                <span>Start Your First Draft</span>
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-rm-border">
              {myArticles.map((art) => (
                <div key={art._id} className="py-3 flex items-center justify-between gap-4 text-xs">
                  <div className="min-w-0">
                    <div className="font-bold text-rm-ink truncate">
                      {art.translations?.hi?.title || art.translations?.en?.title || art.slug}
                    </div>
                    <div className="flex items-center gap-2 mt-1 text-[10px] text-rm-muted">
                      <span>{art.category?.name?.en || 'General'}</span>
                      <span>•</span>
                      <span
                        className={`px-1.5 py-0.5 rounded border font-bold uppercase ${
                          statusBadges[art.status] || 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {art.status}
                      </span>
                    </div>
                  </div>
                  <Link
                    to={`/admin/articles/edit/${art._id}`}
                    className="flex items-center gap-1 px-2.5 py-1.5 bg-rm-bg hover:bg-blue-50 text-blue-700 border border-rm-border rounded font-semibold shrink-0"
                  >
                    <Edit2 size={12} />
                    <span>Edit</span>
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // ==================== 2. SUPER ADMIN & EDITOR DASHBOARDS ====================
  const isSuperAdmin = role === 'SUPER_ADMIN';

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Page Title & Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-rm-border">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-serif font-black text-rm-ink">
              {isSuperAdmin ? 'Super Admin Command Dashboard' : 'Editorial Desk Dashboard'}
            </h1>
            <span
              className={`px-2 py-0.5 rounded border text-[10px] font-bold uppercase ${
                isSuperAdmin
                  ? 'bg-red-50 text-rm-red border-red-200'
                  : 'bg-amber-50 text-amber-800 border-amber-200'
              }`}
            >
              {isSuperAdmin ? 'Super Admin' : 'Editor'}
            </span>
          </div>
          <p className="text-xs text-rm-muted mt-0.5">
            {isSuperAdmin
              ? 'Full platform oversight: staff administration, site configuration, publishing metrics, and readership analytics.'
              : 'Editorial review queue, breaking news control, section curation, and verified newsroom readership.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isSuperAdmin ? (
            <>
              <Link
                to="/admin/users"
                className="flex items-center gap-1.5 px-3 py-2 bg-white border border-rm-border hover:bg-rm-bg text-rm-ink text-xs font-bold rounded transition-colors"
              >
                <Users size={14} />
                <span>Staff Users</span>
              </Link>
              <Link
                to="/admin/settings"
                className="flex items-center gap-1.5 px-3 py-2 bg-white border border-rm-border hover:bg-rm-bg text-rm-ink text-xs font-bold rounded transition-colors"
              >
                <Settings size={14} />
                <span>Site Settings</span>
              </Link>
            </>
          ) : (
            <Link
              to="/admin/breaking-news"
              className="flex items-center gap-1.5 px-3 py-2 bg-white border border-rm-border hover:bg-rm-bg text-rm-ink text-xs font-bold rounded transition-colors"
            >
              <Zap size={14} className="text-rm-red" />
              <span>Breaking Ticker</span>
            </Link>
          )}
          <Link
            to="/admin/articles/create"
            className="flex items-center gap-1.5 px-3.5 py-2 bg-rm-red hover:bg-rm-red-dark text-white text-xs font-bold rounded shadow-sm transition-colors"
          >
            <PlusCircle size={15} />
            <span>Write New Article</span>
          </Link>
        </div>
      </div>

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 text-red-800 text-xs rounded">{error}</div>
      )}

      {/* 1. Genuine Database Metrics Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-rm-border p-4 rounded shadow-sm border-l-4 border-l-green-600">
          <div className="flex items-center justify-between text-xs text-rm-muted mb-1">
            <span>Published Reports</span>
            <CheckCircle size={16} className="text-green-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-rm-ink">
            {stats.publishedArticles || 0}
          </div>
          <span className="text-[10px] text-rm-muted">Live across web & sitemaps</span>
        </div>

        <div className="bg-white border border-rm-border p-4 rounded shadow-sm border-l-4 border-l-amber-500">
          <div className="flex items-center justify-between text-xs text-rm-muted mb-1">
            <span>Drafts / In Review</span>
            <Clock size={16} className="text-amber-500" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-rm-ink">
            {(stats.draftArticles || 0) + (stats.pendingArticles || 0)}
          </div>
          <span className="text-[10px] text-rm-muted">
            {stats.pendingArticles || 0} awaiting review
          </span>
        </div>

        <div className="bg-white border border-rm-border p-4 rounded shadow-sm border-l-4 border-l-rm-red">
          <div className="flex items-center justify-between text-xs text-rm-muted mb-1">
            <span>Verified Readership</span>
            <Eye size={16} className="text-rm-red" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-rm-ink">
            {(stats.totalViews || 0).toLocaleString()}
          </div>
          <span className="text-[10px] text-rm-muted">Logged article views</span>
        </div>

        <div className="bg-white border border-rm-border p-4 rounded shadow-sm border-l-4 border-l-blue-600">
          <div className="flex items-center justify-between text-xs text-rm-muted mb-1">
            <span>{isSuperAdmin ? 'Staff & Subscribers' : 'Briefing Subscribers'}</span>
            {isSuperAdmin ? <ShieldCheck size={16} className="text-blue-600" /> : <Mail size={16} className="text-blue-600" />}
          </div>
          <div className="text-2xl sm:text-3xl font-black text-rm-ink">
            {isSuperAdmin ? `${stats.totalUsers || 0} / ${stats.totalSubscribers || 0}` : (stats.totalSubscribers || 0)}
          </div>
          <span className="text-[10px] text-rm-muted">
            {isSuperAdmin ? 'Active staff / email subscribers' : 'Active email readership'}
          </span>
        </div>
      </div>

      {/* Editor Pending Review Queue (highlighted when articles await review) */}
      {pendingReview.length > 0 && (
        <div className="bg-amber-50/70 border border-amber-200 p-5 rounded shadow-sm">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-amber-200">
            <h3 className="font-serif font-bold text-base text-rm-ink flex items-center gap-2">
              <Clock size={16} className="text-amber-600" />
              <span>Pending Editorial Review ({pendingReview.length})</span>
            </h3>
            <Link to="/admin/articles" className="text-xs font-bold text-rm-red hover:underline">
              Open Review Queue →
            </Link>
          </div>
          <div className="divide-y divide-amber-200/70">
            {pendingReview.map((art) => (
              <div key={art._id} className="py-2.5 flex items-center justify-between gap-4 text-xs">
                <div className="min-w-0">
                  <div className="font-bold text-rm-ink truncate">
                    {art.translations?.hi?.title || art.translations?.en?.title || art.slug}
                  </div>
                  <div className="text-[10px] text-rm-muted">
                    By {art.author?.name?.en || art.author?.name?.hi || 'Reporter'} • {art.category?.name?.en || 'General'}
                  </div>
                </div>
                <Link
                  to={`/admin/articles/edit/${art._id}`}
                  className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white rounded font-bold shrink-0"
                >
                  Review & Publish
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. Top Read Articles & Category Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bg-white border border-rm-border p-5 rounded shadow-sm">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-rm-border">
            <h3 className="font-serif font-bold text-base text-rm-ink flex items-center gap-2">
              <TrendingUp size={16} className="text-rm-red" />
              <span>Highest Engagement Reports</span>
            </h3>
            <Link to="/admin/articles" className="text-xs font-bold text-rm-red hover:underline flex items-center gap-1">
              <span>All Articles</span>
              <ArrowRight size={12} />
            </Link>
          </div>

          <div className="divide-y divide-rm-border">
            {mostViewed.map((art, idx) => (
              <div key={art._id} className="py-2.5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-5 font-bold text-rm-muted text-xs text-center">{idx + 1}</span>
                  <div className="min-w-0">
                    <Link
                      to={`/admin/articles/edit/${art._id}`}
                      className="text-xs font-bold text-rm-ink hover:text-rm-red truncate block"
                    >
                      {art.translations?.hi?.title || art.translations?.en?.title || art.slug}
                    </Link>
                    <span className="text-[10px] text-rm-muted">
                      Slug: /{art.slug}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-xs font-semibold text-rm-ink shrink-0 bg-rm-bg px-2.5 py-1 rounded">
                  <Eye size={12} className="text-rm-muted" />
                  <span>{(art.viewsCount || 0).toLocaleString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="lg:col-span-4 bg-white border border-rm-border p-5 rounded shadow-sm">
          <h3 className="font-serif font-bold text-base text-rm-ink mb-3 pb-2 border-b border-rm-border flex items-center gap-2">
            <FolderTree size={16} className="text-rm-red" />
            <span>Articles by Category</span>
          </h3>

          <div className="space-y-3">
            {categories.map((c) => (
              <div key={c.slug} className="text-xs">
                <div className="flex justify-between mb-1 font-medium">
                  <span>{c.categoryNameEn} / {c.categoryNameHi}</span>
                  <span className="font-bold text-rm-ink">{c.count}</span>
                </div>
                <div className="w-full h-1.5 bg-rm-bg rounded-full overflow-hidden">
                  <div
                    className="h-full bg-rm-red rounded-full"
                    style={{ width: `${Math.min(100, (c.count / (stats.totalArticles || 1)) * 100)}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
