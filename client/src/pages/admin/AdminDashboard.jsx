import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminService } from '../../services/adminService';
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
  Video,
  Mail,
} from 'lucide-react';

const AdminDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminService
      .getDashboardAnalytics()
      .then((res) => {
        setData(res.data);
      })
      .catch((err) => {
        console.error('Error fetching dashboard analytics:', err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="py-24 text-center">
        <div className="inline-block w-8 h-8 border-4 border-rm-red border-t-transparent rounded-full animate-spin"></div>
        <p className="text-xs uppercase font-bold text-rm-muted tracking-widest mt-3">
          Loading Analytics...
        </p>
      </div>
    );
  }

  const stats = data?.stats || {};
  const mostViewed = data?.mostViewedArticles || [];
  const categories = data?.categoryDistribution || [];

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Page Title & Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-rm-border">
        <div>
          <h1 className="text-2xl font-serif font-black text-rm-ink">
            Editorial Command Dashboard
          </h1>
          <p className="text-xs text-rm-muted mt-0.5">
            Real-time verified newsroom publishing metrics and audience readership data.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/admin/articles/create"
            className="flex items-center gap-1.5 px-3.5 py-2 bg-rm-red hover:bg-rm-red-dark text-white text-xs font-bold rounded shadow-sm transition-colors"
          >
            <PlusCircle size={15} />
            <span>Write New Article</span>
          </Link>
        </div>
      </div>

      {/* 1. Genuine Database Metrics Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Published */}
        <div className="bg-white border border-rm-border p-4 rounded shadow-sm border-l-4 border-l-green-600">
          <div className="flex items-center justify-between text-xs text-rm-muted mb-1">
            <span>Published Reports</span>
            <CheckCircle size={16} className="text-green-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-rm-ink">
            {stats.publishedArticles || 0}
          </div>
          <span className="text-[10px] text-rm-muted">Live across web & RSS</span>
        </div>

        {/* Drafts & Reviews */}
        <div className="bg-white border border-rm-border p-4 rounded shadow-sm border-l-4 border-l-amber-500">
          <div className="flex items-center justify-between text-xs text-rm-muted mb-1">
            <span>Drafts / In Review</span>
            <Clock size={16} className="text-amber-500" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-rm-ink">
            {(stats.draftArticles || 0) + (stats.pendingArticles || 0)}
          </div>
          <span className="text-[10px] text-rm-muted">Editorial pipeline</span>
        </div>

        {/* Actual Article Views */}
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

        {/* Newsletter Subscribers */}
        <div className="bg-white border border-rm-border p-4 rounded shadow-sm border-l-4 border-l-blue-600">
          <div className="flex items-center justify-between text-xs text-rm-muted mb-1">
            <span>Briefing Subscribers</span>
            <Mail size={16} className="text-blue-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-rm-ink">
            {stats.totalSubscribers || 0}
          </div>
          <span className="text-[10px] text-rm-muted">Active email readership</span>
        </div>
      </div>

      {/* 2. Top Read Articles & Category Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Most Read Articles */}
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
                  <span>{art.viewsCount?.toLocaleString()}</span>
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

