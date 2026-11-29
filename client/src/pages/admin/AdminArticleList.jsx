import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { articleService } from '../../services/articleService';
import { useAuth } from '../../context/AuthContext';
import {
  PlusCircle,
  Search,
  Filter,
  Edit2,
  Trash2,
  Eye,
  ExternalLink,
  CheckCircle,
  Clock,
  AlertCircle,
  Star,
  Globe,
  Sparkles,
} from 'lucide-react';

const AdminArticleList = () => {
  const { hasRole } = useAuth();
  const [articles, setArticles] = useState([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');
  const [demoFilter, setDemoFilter] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const fetchArticles = () => {
    setLoading(true);
    const params = { status: statusFilter, search, page, limit: 15 };
    if (demoFilter) params.isDemoContent = demoFilter;

    articleService
      .getAdminArticles(params)
      .then((res) => {
        setArticles(res.articles || []);
        setTotal(res.total || 0);
        setTotalPages(res.totalPages || 1);
      })
      .catch((err) => {
        console.error('Failed to load admin articles:', err);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchArticles();
  }, [statusFilter, demoFilter, page]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    fetchArticles();
  };

  const handleDelete = async (id, slug) => {
    if (window.confirm(`Are you sure you want to permanently delete article "${slug}"?`)) {
      try {
        await articleService.deleteArticle(id);
        fetchArticles();
      } catch (err) {
        alert(err.response?.data?.message || 'Delete failed');
      }
    }
  };

  const handleToggleFeatured = async (art) => {
    try {
      await articleService.updateArticle(art._id, { isEditorPick: !art.isEditorPick });
      fetchArticles();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update featured status');
    }
  };

  const handleTogglePublish = async (art) => {
    const nextStatus = art.status === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED';
    try {
      await articleService.updateArticle(art._id, { status: nextStatus });
      fetchArticles();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update publish status');
    }
  };

  // Status badge styling
  const statusBadges = {
    PUBLISHED: 'bg-green-100 text-green-800 border-green-200',
    DRAFT: 'bg-gray-100 text-gray-800 border-gray-200',
    PENDING_REVIEW: 'bg-amber-100 text-amber-800 border-amber-200',
    SCHEDULED: 'bg-blue-100 text-blue-800 border-blue-200',
    ARCHIVED: 'bg-red-100 text-red-800 border-red-200',
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Title & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-rm-border">
        <div>
          <h1 className="text-2xl font-serif font-black text-rm-ink">
            Editorial Article Management
          </h1>
          <p className="text-xs text-rm-muted mt-0.5">
            Total {total} news articles recorded across publishing workflows.
          </p>
        </div>

        <Link
          to="/admin/articles/create"
          className="flex items-center gap-1.5 px-3.5 py-2 bg-rm-red hover:bg-rm-red-dark text-white text-xs font-bold rounded shadow-sm transition-colors"
        >
          <PlusCircle size={15} />
          <span>New Article</span>
        </Link>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white border border-rm-border p-4 rounded shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Search */}
        <form onSubmit={handleSearchSubmit} className="flex items-center w-full sm:w-80">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search headline or slug..."
            className="w-full text-xs p-2 border border-rm-border rounded-l focus:outline-none focus:ring-1 focus:ring-rm-red"
          />
          <button
            type="submit"
            className="px-3 py-2 bg-rm-ink text-white rounded-r text-xs font-bold hover:bg-rm-red transition-colors"
          >
            <Search size={14} />
          </button>
        </form>

        {/* Status & Content Origin Filters */}
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto text-xs">
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {['', 'PUBLISHED', 'DRAFT', 'PENDING_REVIEW', 'SCHEDULED'].map((st) => (
              <button
                key={st}
                onClick={() => {
                  setStatusFilter(st);
                  setPage(1);
                }}
                className={`px-3 py-1.5 rounded font-medium whitespace-nowrap transition-colors ${
                  statusFilter === st
                    ? 'bg-rm-ink text-white font-bold'
                    : 'bg-rm-bg text-rm-muted hover:text-rm-ink border border-rm-border'
                }`}
              >
                {st || 'All Status'}
              </button>
            ))}
          </div>

          <select
            value={demoFilter}
            onChange={(e) => {
              setDemoFilter(e.target.value);
              setPage(1);
            }}
            className="px-2.5 py-1.5 rounded border border-rm-border bg-rm-bg text-xs font-medium text-rm-ink"
            aria-label="Filter by content type"
          >
            <option value="">All Content</option>
            <option value="true">Sample Articles Only</option>
            <option value="false">Editorial Only</option>
          </select>
        </div>
      </div>

      {/* Table of Articles */}
      <div className="bg-white border border-rm-border rounded shadow-sm overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-rm-bg border-b border-rm-border font-serif uppercase tracking-wider text-rm-muted text-[11px]">
              <th className="p-3.5">Headline & Slug</th>
              <th className="p-3.5">Section</th>
              <th className="p-3.5">Byline</th>
              <th className="p-3.5">Status</th>
              <th className="p-3.5">Readership</th>
              <th className="p-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-rm-border">
            {loading ? (
              <tr>
                <td colSpan="6" className="py-12 text-center text-rm-muted">
                  Loading articles...
                </td>
              </tr>
            ) : articles.length === 0 ? (
              <tr>
                <td colSpan="6" className="py-12 text-center text-rm-muted italic">
                  No articles found matching criteria.
                </td>
              </tr>
            ) : (
              articles.map((art) => {
                const titleHi = art.translations?.hi?.title;
                const titleEn = art.translations?.en?.title;
                const catName = art.category?.name?.en || 'General';

                return (
                  <tr key={art._id} className="hover:bg-rm-bg/60 transition-colors">
                    <td className="p-3.5 max-w-sm">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-rm-ink text-xs line-clamp-1">
                          {titleHi || titleEn || art.slug}
                        </span>
                      </div>
                      {titleEn && titleHi && (
                        <div className="text-[11px] text-rm-muted line-clamp-1 italic mt-0.5">
                          {titleEn}
                        </div>
                      )}
                      <div className="flex flex-wrap items-center gap-1.5 mt-1">
                        <span className="text-[10px] font-mono text-rm-muted">
                          /{art.slug}
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 text-[9px] font-bold uppercase">
                          {art.primaryLanguage === 'both' ? 'HI/EN' : (art.primaryLanguage || 'hi').toUpperCase()}
                        </span>
                        {art.isDemoContent && (
                          <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200 text-[9px] font-bold uppercase">
                            <Sparkles size={9} />
                            Sample
                          </span>
                        )}
                        {(art.isEditorPick || art.isLeadStory) && (
                          <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200 text-[9px] font-bold uppercase">
                            <Star size={9} />
                            Featured
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="p-3.5">
                      <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-rm-bg border border-rm-border text-rm-ink">
                        {catName}
                      </span>
                    </td>
                    <td className="p-3.5 text-rm-ink font-medium">
                      {art.author?.name?.en || art.author?.name?.hi || 'Staff'}
                    </td>
                    <td className="p-3.5">
                      <span
                        className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${
                          statusBadges[art.status] || 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {art.status}
                      </span>
                    </td>
                    <td className="p-3.5 font-semibold text-rm-ink">
                      {art.viewsCount?.toLocaleString() || 0}
                    </td>
                    <td className="p-3.5 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1.5">
                        {art.status === 'PUBLISHED' && (
                          <a
                            href={`/news/${art.slug}`}
                            target="_blank"
                            rel="noreferrer"
                            className="p-1.5 text-rm-muted hover:text-rm-ink rounded hover:bg-rm-bg"
                            title="View on site"
                          >
                            <ExternalLink size={14} />
                          </a>
                        )}
                        {hasRole('SUPER_ADMIN', 'EDITOR') && (
                          <>
                            <button
                              onClick={() => handleToggleFeatured(art)}
                              className={`p-1.5 rounded ${
                                art.isEditorPick
                                  ? 'text-amber-600 bg-amber-50 hover:bg-amber-100'
                                  : 'text-rm-muted hover:text-amber-600 hover:bg-amber-50'
                              }`}
                              title={art.isEditorPick ? 'Unfeature article' : 'Feature article'}
                            >
                              <Star size={14} fill={art.isEditorPick ? 'currentColor' : 'none'} />
                            </button>
                            <button
                              onClick={() => handleTogglePublish(art)}
                              className={`p-1.5 rounded ${
                                art.status === 'PUBLISHED'
                                  ? 'text-green-700 bg-green-50 hover:bg-green-100'
                                  : 'text-rm-muted hover:text-green-700 hover:bg-green-50'
                              }`}
                              title={art.status === 'PUBLISHED' ? 'Unpublish (move to Draft)' : 'Publish article'}
                            >
                              <Globe size={14} />
                            </button>
                          </>
                        )}
                        <Link
                          to={`/admin/articles/edit/${art._id}`}
                          className="p-1.5 text-blue-600 hover:text-blue-800 rounded hover:bg-blue-50"
                          title="Edit Article"
                        >
                          <Edit2 size={14} />
                        </Link>
                        {hasRole('SUPER_ADMIN', 'EDITOR') && (
                          <button
                            onClick={() => handleDelete(art._id, art.slug)}
                            className="p-1.5 text-red-600 hover:text-red-800 rounded hover:bg-red-50"
                            title="Delete Article"
                          >
                            <Trash2 size={14} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between bg-white border border-rm-border px-4 py-3 rounded shadow-sm text-xs">
          <span className="text-rm-muted">
            Page {page} of {totalPages} ({total} total articles)
          </span>
          <div className="flex items-center gap-2">
            <button
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="px-3 py-1.5 border border-rm-border rounded font-bold disabled:opacity-40 hover:bg-rm-bg"
            >
              Previous
            </button>
            <button
              disabled={page >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="px-3 py-1.5 border border-rm-border rounded font-bold disabled:opacity-40 hover:bg-rm-bg"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminArticleList;

