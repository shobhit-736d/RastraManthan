import React, { useState, useEffect } from 'react';
import { categoryService } from '../../services/categoryService';
import { useAuth } from '../../context/AuthContext';
import { slugifyText } from '../../utils/helpers';
import { PlusCircle, Edit2, Trash2, FolderTree, CheckCircle, AlertCircle } from 'lucide-react';

const AdminCategories = () => {
  const { hasRole } = useAuth();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form State
  const [editingId, setEditingId] = useState(null);
  const [nameHi, setNameHi] = useState('');
  const [nameEn, setNameEn] = useState('');
  const [slug, setSlug] = useState('');
  const [descHi, setDescHi] = useState('');
  const [descEn, setDescEn] = useState('');
  const [displayOrder, setDisplayOrder] = useState(0);
  const [isActive, setIsActive] = useState(true);
  const [feedback, setFeedback] = useState(null);

  const fetchCategories = () => {
    setLoading(true);
    categoryService
      .getAdminCategories()
      .then((res) => {
        setCategories(res.categories || []);
      })
      .catch((err) => {
        console.error('Failed to load categories:', err);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setNameHi('');
    setNameEn('');
    setSlug('');
    setDescHi('');
    setDescEn('');
    setDisplayOrder(0);
    setIsActive(true);
  };

  const handleEditClick = (cat) => {
    setEditingId(cat._id);
    setNameHi(cat.name?.hi || '');
    setNameEn(cat.name?.en || '');
    setSlug(cat.slug || '');
    setDescHi(cat.description?.hi || '');
    setDescEn(cat.description?.en || '');
    setDisplayOrder(cat.displayOrder || 0);
    setIsActive(Boolean(cat.isActive));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback(null);

    const payload = {
      name: { hi: nameHi.trim(), en: nameEn.trim() },
      slug: slug.trim(),
      description: { hi: descHi.trim(), en: descEn.trim() },
      displayOrder: Number(displayOrder),
      isActive,
    };

    try {
      if (editingId) {
        await categoryService.updateCategory(editingId, payload);
        setFeedback({ type: 'success', text: 'Category updated successfully!' });
      } else {
        await categoryService.createCategory(payload);
        setFeedback({ type: 'success', text: 'Category created successfully!' });
      }
      resetForm();
      fetchCategories();
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.response?.data?.message || 'Failed to save category',
      });
    }
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`Are you sure you want to delete category "${name}"?`)) {
      try {
        await categoryService.deleteCategory(id);
        fetchCategories();
      } catch (err) {
        alert(err.response?.data?.message || 'Delete failed');
      }
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-16">
      <div className="pb-4 border-b border-rm-border">
        <h1 className="text-2xl font-serif font-black text-rm-ink">
          Editorial Category Taxonomy
        </h1>
        <p className="text-xs text-rm-muted mt-0.5">
          Manage dynamic news sections, bilingual naming, and homepage display hierarchy.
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
        {/* Create / Edit Form (4 cols) */}
        <div className="lg:col-span-4 bg-white border border-rm-border p-5 rounded shadow-sm">
          <h3 className="font-serif font-bold text-base text-rm-ink pb-2 mb-4 border-b border-rm-border">
            {editingId ? 'Edit Category' : 'Create New Category'}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-3 text-xs">
            <div>
              <label className="block font-semibold mb-1">Hindi Name (हिन्दी नाम) *</label>
              <input
                type="text"
                value={nameHi}
                onChange={(e) => setNameHi(e.target.value)}
                placeholder="उदा. राष्ट्रीय"
                required
                className="w-full p-2 border border-rm-border rounded font-bold"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">English Name *</label>
              <input
                type="text"
                value={nameEn}
                onChange={(e) => {
                  setNameEn(e.target.value);
                  if (!editingId && !slug) setSlug(slugifyText(e.target.value));
                }}
                placeholder="e.g. National"
                required
                className="w-full p-2 border border-rm-border rounded font-bold"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Slug *</label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(slugifyText(e.target.value))}
                placeholder="national"
                required
                className="w-full p-2 font-mono text-[11px] border border-rm-border rounded"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Description (Hindi)</label>
              <textarea
                rows="2"
                value={descHi}
                onChange={(e) => setDescHi(e.target.value)}
                className="w-full p-2 border border-rm-border rounded"
              ></textarea>
            </div>

            <div>
              <label className="block font-semibold mb-1">Description (English)</label>
              <textarea
                rows="2"
                value={descEn}
                onChange={(e) => setDescEn(e.target.value)}
                className="w-full p-2 border border-rm-border rounded"
              ></textarea>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex-1">
                <label className="block font-semibold mb-1">Display Order</label>
                <input
                  type="number"
                  value={displayOrder}
                  onChange={(e) => setDisplayOrder(e.target.value)}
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
                  <span>Active</span>
                </label>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                type="submit"
                className="flex-1 py-2 bg-rm-red hover:bg-rm-red-dark text-white font-bold rounded transition-colors"
              >
                {editingId ? 'Update Category' : 'Create Category'}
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

        {/* Categories Table (8 cols) */}
        <div className="lg:col-span-8 bg-white border border-rm-border rounded shadow-sm overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-rm-bg border-b border-rm-border font-serif uppercase tracking-wider text-rm-muted text-[11px]">
                <th className="p-3">Order</th>
                <th className="p-3">Names (Hindi / English)</th>
                <th className="p-3">Slug</th>
                <th className="p-3">Articles</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rm-border">
              {loading ? (
                <tr>
                  <td colSpan="6" className="py-8 text-center text-rm-muted">
                    Loading categories...
                  </td>
                </tr>
              ) : (
                categories.map((c) => (
                  <tr key={c._id} className="hover:bg-rm-bg/60">
                    <td className="p-3 font-bold text-rm-muted">{c.displayOrder}</td>
                    <td className="p-3">
                      <div className="font-bold text-rm-ink">{c.name.hi}</div>
                      <div className="text-[11px] text-rm-muted">{c.name.en}</div>
                    </td>
                    <td className="p-3 font-mono text-[11px] text-rm-muted">/{c.slug}</td>
                    <td className="p-3 font-semibold text-rm-ink">{c.articleCount || 0}</td>
                    <td className="p-3">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          c.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {c.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleEditClick(c)}
                          className="p-1 text-blue-600 hover:bg-blue-50 rounded"
                          title="Edit"
                        >
                          <Edit2 size={13} />
                        </button>
                        {hasRole('SUPER_ADMIN') && (
                          <button
                            onClick={() => handleDelete(c._id, c.name.en)}
                            className="p-1 text-red-600 hover:bg-red-50 rounded"
                            title="Delete"
                          >
                            <Trash2 size={13} />
                          </button>
                        )}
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

export default AdminCategories;

