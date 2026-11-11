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
} from 'lucide-react';

const AdminArticleList = () => {
  const { hasRole } = useAuth();
  const [articles, setArticles] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const fetchArticles = () => {
    setLoading(true);
    articleService
      .getAdminArticles({ status: statusFilter, search, page, limit: 15 })
      .then((res) => {
        setArticles(res.articles || []);
        setTotal(res.total || 0);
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
  }, [statusFilter, page]);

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

        {/* Status Filters */}
        <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto text-xs">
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
                      <div className="font-bold text-rm-ink text-xs line-clamp-1">
                        {titleHi || titleEn || art.slug}
                      </div>
                      {titleEn && titleHi && (
                        <div className="text-[11px] text-rm-muted line-clamp-1 italic mt-0.5">
                          {titleEn}
                        </div>
                      )}
                      <span className="text-[10px] font-mono text-rm-muted block mt-0.5">
                        /{art.slug}
                      </span>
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
                      <div className="flex items-center justify-end gap-2">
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
    </div>
  );
};

export default AdminArticleList;

