import React, { useState, useEffect } from 'react';
import { breakingNewsService } from '../../services/breakingNewsService';
import { articleService } from '../../services/articleService';
import { Zap, PlusCircle, Edit2, Trash2, Power, CheckCircle, AlertCircle } from 'lucide-react';

const AdminBreakingNews = () => {
  const [items, setItems] = useState([]);
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form State
  const [editingId, setEditingId] = useState(null);
  const [titleHi, setTitleHi] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [destinationArticle, setDestinationArticle] = useState('');
  const [linkUrl, setLinkUrl] = useState('');
  const [priority, setPriority] = useState(1);
  const [isActive, setIsActive] = useState(true);
  const [feedback, setFeedback] = useState(null);

  const fetchBreaking = () => {
    setLoading(true);
    breakingNewsService
      .getAllBreakingNews()
      .then((res) => {
        setItems(res.breakingNews || []);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchBreaking();
    articleService.getArticles({ limit: 30 }).then((res) => {
      setArticles(res.articles || []);
    });
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setTitleHi('');
    setTitleEn('');
    setDestinationArticle('');
    setLinkUrl('');
    setPriority(1);
    setIsActive(true);
  };

  const handleEdit = (item) => {
    setEditingId(item._id);
    setTitleHi(item.title?.hi || '');
    setTitleEn(item.title?.en || '');
    setDestinationArticle(item.destinationArticle?._id || item.destinationArticle || '');
    setLinkUrl(item.linkUrl || '');
    setPriority(item.priority || 1);
    setIsActive(Boolean(item.isActive));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback(null);

    const payload = {
      title: { hi: titleHi.trim(), en: titleEn.trim() },
      destinationArticle: destinationArticle || null,
      linkUrl: linkUrl.trim(),
      priority: Number(priority),
      isActive,
    };

    try {
      if (editingId) {
        await breakingNewsService.updateBreakingNews(editingId, payload);
        setFeedback({ type: 'success', text: 'Breaking news ticker updated!' });
      } else {
        await breakingNewsService.createBreakingNews(payload);
        setFeedback({ type: 'success', text: 'Breaking news ticker created!' });
      }
      resetForm();
      fetchBreaking();
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.response?.data?.message || 'Failed to save breaking news item',
      });
    }
  };

  const handleToggle = async (id) => {
    try {
      await breakingNewsService.toggleBreakingNews(id);
      fetchBreaking();
    } catch (err) {
      alert(err.response?.data?.message || 'Toggle failed');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this breaking news alert?')) {
      try {
        await breakingNewsService.deleteBreakingNews(id);
        fetchBreaking();
      } catch (err) {
        alert(err.response?.data?.message || 'Delete failed');
      }
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-16">
      <div className="pb-4 border-b border-rm-border">
        <h1 className="text-2xl font-serif font-black text-rm-ink flex items-center gap-2">
          <Zap size={22} className="text-rm-red" />
          <span>Breaking News Ticker Manager</span>
        </h1>
        <p className="text-xs text-rm-muted mt-0.5">
          Manage urgent broadcast headlines appearing across the top ticker on the public site.
        </p>
      </div>

      {feedback && (
        <div
          className={`p-3 rounded text-xs flex items-center gap-2 ${
            feedback.type === 'success'
              ? 'bg-green-50 border border-green-200 text-green-800'
              : 'bg-red-50 border border-red-200 text-red-800'
          }`}
        >
          {feedback.type === 'success' ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
          <span>{feedback.text}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form (5 cols) */}
        <div className="lg:col-span-5 bg-white border border-rm-border p-5 rounded shadow-sm">
          <h3 className="font-serif font-bold text-base text-rm-ink pb-2 mb-4 border-b border-rm-border">
            {editingId ? 'Edit Breaking Alert' : 'Post New Breaking Alert'}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-3 text-xs">
            <div>
              <label className="block font-semibold mb-1">Hindi Headline (हिन्दी ब्रेकिंग) *</label>
              <textarea
                rows="2"
                value={titleHi}
                onChange={(e) => setTitleHi(e.target.value)}
                placeholder="उदा. संसद में सेमीकंडक्टर मिशन पर विशेष चर्चा शुरू..."
                required
                className="w-full p-2 border border-rm-border rounded font-bold"
              ></textarea>
            </div>

            <div>
              <label className="block font-semibold mb-1">English Headline *</label>
              <textarea
                rows="2"
                value={titleEn}
                onChange={(e) => setTitleEn(e.target.value)}
                placeholder="e.g. Parliament commences special debate on Semiconductor Fab..."
                required
                className="w-full p-2 border border-rm-border rounded font-bold"
              ></textarea>
            </div>

            <div>
              <label className="block font-semibold mb-1">Link Destination Article (Optional)</label>
              <select
                value={destinationArticle}
                onChange={(e) => setDestinationArticle(e.target.value)}
                className="w-full p-2 border border-rm-border rounded bg-white text-xs"
              >
                <option value="">-- No Destination Article --</option>
                {articles.map((art) => (
                  <option key={art._id} value={art._id}>
                    {art.translations?.hi?.title || art.translations?.en?.title || art.slug}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold mb-1">Custom External URL (Optional)</label>
              <input
                type="text"
                value={linkUrl}
                onChange={(e) => setLinkUrl(e.target.value)}
                placeholder="https://..."
                className="w-full p-2 border border-rm-border rounded"
              />
            </div>

            <div className="flex items-center gap-4">
              <div className="flex-1">
                <label className="block font-semibold mb-1">Priority (Higher = First)</label>
                <input
                  type="number"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="w-full p-2 border border-rm-border rounded"
                />
              </div>

              <div className="pt-4">
                <label className="flex items-center gap-1.5 cursor-pointer font-bold">
                  <input
                    type="checkbox"
                    checked={isActive}
                    onChange={(e) => setIsActive(e.target.checked)}
                    className="rounded text-rm-red"
                  />
                  <span>Active Live</span>
                </label>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                type="submit"
                className="flex-1 py-2 bg-rm-red hover:bg-rm-red-dark text-white font-bold rounded transition-colors"
              >
                {editingId ? 'Update Alert' : 'Publish Breaking Alert'}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-3 py-2 border border-rm-border rounded hover:bg-rm-bg"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Table of items (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-rm-border rounded shadow-sm overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-rm-bg border-b border-rm-border font-serif uppercase tracking-wider text-rm-muted text-[11px]">
                <th className="p-3">Priority</th>
                <th className="p-3">Breaking Alert</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rm-border">
              {loading ? (
                <tr>
                  <td colSpan="4" className="py-8 text-center text-rm-muted">
                    Loading alerts...
                  </td>
                </tr>
              ) : items.length === 0 ? (
                <tr>
                  <td colSpan="4" className="py-8 text-center text-rm-muted italic">
                    No breaking news items active.
                  </td>
                </tr>
              ) : (
                items.map((item) => (
                  <tr key={item._id} className="hover:bg-rm-bg/60">
                    <td className="p-3 font-bold text-rm-muted">{item.priority}</td>
                    <td className="p-3 max-w-xs">
                      <div className="font-bold text-rm-ink line-clamp-2">
                        {item.title?.hi}
                      </div>
                      <div className="text-[11px] text-rm-muted line-clamp-1 italic mt-0.5">
                        {item.title?.en}
                      </div>
                    </td>
                    <td className="p-3">
                      <button
                        onClick={() => handleToggle(item._id)}
                        className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase transition-colors ${
                          item.isActive
                            ? 'bg-red-100 text-red-800 hover:bg-red-200'
                            : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                        }`}
                        title="Click to toggle"
                      >
                        {item.isActive ? '● Live Ticker' : '○ Paused'}
                      </button>
                    </td>
                    <td className="p-3 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleEdit(item)}
                          className="p-1 text-blue-600 hover:bg-blue-50 rounded"
                          title="Edit"
                        >
                          <Edit2 size={13} />
                        </button>
                        <button
                          onClick={() => handleDelete(item._id)}
                          className="p-1 text-red-600 hover:bg-red-50 rounded"
                          title="Delete"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminBreakingNews;

