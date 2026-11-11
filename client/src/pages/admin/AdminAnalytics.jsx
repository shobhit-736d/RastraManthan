import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';
import { BarChart3, TrendingUp, Eye, Calendar, FolderTree } from 'lucide-react';

const AdminAnalytics = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminService
      .getDashboardAnalytics()
      .then((res) => {
        setData(res.data);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="py-24 text-center">
        <div className="inline-block w-8 h-8 border-4 border-rm-red border-t-transparent rounded-full animate-spin"></div>
        <p className="text-xs uppercase font-bold text-rm-muted tracking-widest mt-3">
          Compiling Readership Analytics...
        </p>
      </div>
    );
  }

  const stats = data?.stats || {};
  const mostViewed = data?.mostViewedArticles || [];
  const categories = data?.categoryDistribution || [];
  const recentViews = data?.recentViews || [];

  return (
    <div className="space-y-6 animate-fade-in pb-16">
      <div className="pb-4 border-b border-rm-border">
        <h1 className="text-2xl font-serif font-black text-rm-ink flex items-center gap-2">
          <BarChart3 size={22} className="text-rm-red" />
          <span>Editorial Readership & Audience Analytics</span>
        </h1>
        <p className="text-xs text-rm-muted mt-0.5">
          First-party measured reader activity, article view aggregates, and section velocity.
        </p>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white border border-rm-border p-4 rounded shadow-sm">
          <span className="text-xs text-rm-muted">Total Cumulative Views</span>
          <div className="text-2xl font-black text-rm-ink mt-1">
            {(stats.totalViews || 0).toLocaleString()}
          </div>
        </div>

        <div className="bg-white border border-rm-border p-4 rounded shadow-sm">
          <span className="text-xs text-rm-muted">Active Newsletter Subscribers</span>
          <div className="text-2xl font-black text-blue-700 mt-1">
            {stats.totalSubscribers || 0}
          </div>
        </div>

        <div className="bg-white border border-rm-border p-4 rounded shadow-sm">
          <span className="text-xs text-rm-muted">Published Reports</span>
          <div className="text-2xl font-black text-green-700 mt-1">
            {stats.publishedArticles || 0}
          </div>
        </div>

        <div className="bg-white border border-rm-border p-4 rounded shadow-sm">
          <span className="text-xs text-rm-muted">Curated Video Dispatches</span>
          <div className="text-2xl font-black text-rm-red mt-1">
            {stats.totalVideos || 0}
          </div>
        </div>
      </div>

      {/* Daily View Velocity Table */}
      <div className="bg-white border border-rm-border p-5 rounded shadow-sm">
        <h3 className="font-serif font-bold text-base text-rm-ink mb-3 pb-2 border-b border-rm-border flex items-center gap-2">
          <Calendar size={16} className="text-rm-red" />
          <span>Daily Readership Logs (Last 7 Days)</span>
        </h3>

        {recentViews.length === 0 ? (
          <p className="text-xs text-rm-muted italic py-4">No daily logs recorded yet.</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
            {recentViews.map((day) => (
              <div key={day._id} className="bg-rm-bg p-3 rounded text-center border border-rm-border">
                <span className="text-[10px] text-rm-muted font-mono">{day._id}</span>
                <div className="text-lg font-bold text-rm-ink mt-1">{day.views}</div>
                <span className="text-[9px] uppercase font-bold text-rm-red">views</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Most Read Articles */}
      <div className="bg-white border border-rm-border p-5 rounded shadow-sm">
        <h3 className="font-serif font-bold text-base text-rm-ink mb-3 pb-2 border-b border-rm-border flex items-center gap-2">
          <TrendingUp size={16} className="text-rm-red" />
          <span>Top Read News Reports</span>
        </h3>

        <div className="divide-y divide-rm-border">
          {mostViewed.map((art, idx) => (
            <div key={art._id} className="py-3 flex items-center justify-between gap-4 text-xs">
              <div className="flex items-center gap-3">
                <span className="font-bold text-rm-muted w-4">{idx + 1}</span>
                <div>
                  <div className="font-bold text-rm-ink line-clamp-1">
                    {art.translations?.en?.title || art.translations?.hi?.title || art.slug}
                  </div>
                  <span className="text-[10px] text-rm-muted font-mono">/{art.slug}</span>
                </div>
              </div>

              <div className="flex items-center gap-1 font-bold text-rm-ink shrink-0 bg-rm-bg px-2.5 py-1 rounded">
                <Eye size={12} className="text-rm-muted" />
                <span>{(art.viewsCount || 0).toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminAnalytics;

