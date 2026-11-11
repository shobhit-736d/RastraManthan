import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';
import { slugifyText } from '../../utils/helpers';
import { Users, PlusCircle, Edit2, Trash2, CheckCircle, AlertCircle } from 'lucide-react';

const AdminAuthors = () => {
  const [authors, setAuthors] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form State
  const [editingId, setEditingId] = useState(null);
  const [nameHi, setNameHi] = useState('');
  const [nameEn, setNameEn] = useState('');
  const [slug, setSlug] = useState('');
  const [designationHi, setDesignationHi] = useState('विशेष संवाददाता');
  const [designationEn, setDesignationEn] = useState('Special Correspondent');
  const [avatar, setAvatar] = useState('');
  const [email, setEmail] = useState('');
  const [bioHi, setBioHi] = useState('');
  const [bioEn, setBioEn] = useState('');
  const [feedback, setFeedback] = useState(null);

  const fetchAuthors = () => {
    setLoading(true);
    adminService
      .getAdminAuthors()
      .then((res) => {
        setAuthors(res.authors || []);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchAuthors();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setNameHi('');
    setNameEn('');
    setSlug('');
    setDesignationHi('विशेष संवाददाता');
    setDesignationEn('Special Correspondent');
    setAvatar('');
    setEmail('');
    setBioHi('');
    setBioEn('');
  };

  const handleEdit = (a) => {
    setEditingId(a._id);
    setNameHi(a.name?.hi || '');
    setNameEn(a.name?.en || '');
    setSlug(a.slug || '');
    setDesignationHi(a.designation?.hi || '');
    setDesignationEn(a.designation?.en || '');
    setAvatar(a.avatar || '');
    setEmail(a.email || '');
    setBioHi(a.bio?.hi || '');
    setBioEn(a.bio?.en || '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback(null);

    const payload = {
      name: { hi: nameHi.trim(), en: nameEn.trim() },
      slug: slug.trim(),
      designation: { hi: designationHi.trim(), en: designationEn.trim() },
      avatar: avatar.trim(),
      email: email.trim(),
      bio: { hi: bioHi.trim(), en: bioEn.trim() },
      isStaff: true,
    };

    try {
      if (editingId) {
        await adminService.updateAuthor(editingId, payload);
        setFeedback({ type: 'success', text: 'Author updated successfully!' });
      } else {
        await adminService.createAuthor(payload);
        setFeedback({ type: 'success', text: 'Author created successfully!' });
      }
      resetForm();
      fetchAuthors();
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.response?.data?.message || 'Failed to save author',
      });
    }
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`Delete author profile "${name}"?`)) {
      try {
        await adminService.deleteAuthor(id);
        fetchAuthors();
      } catch (err) {
        alert(err.response?.data?.message || 'Delete failed');
      }
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-16">
      <div className="pb-4 border-b border-rm-border">
        <h1 className="text-2xl font-serif font-black text-rm-ink flex items-center gap-2">
          <Users size={22} className="text-rm-red" />
          <span>Editorial Authors & Byline Profiles</span>
        </h1>
        <p className="text-xs text-rm-muted mt-0.5">
          Manage journalists, special correspondents, and guest columnists.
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
            {editingId ? 'Edit Author Profile' : 'Add Author Profile'}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-3 text-xs">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block font-semibold mb-1">Hindi Name *</label>
                <input
                  type="text"
                  value={nameHi}
                  onChange={(e) => setNameHi(e.target.value)}
                  placeholder="उदा. शशांक शेखर"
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
                  placeholder="e.g. Shashank S. Tripathi"
                  required
                  className="w-full p-2 border border-rm-border rounded font-bold"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold mb-1">Slug *</label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(slugifyText(e.target.value))}
                placeholder="shashank-tripathi"
                required
                className="w-full p-2 font-mono text-[11px] border border-rm-border rounded"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block font-semibold mb-1">Designation (Hindi)</label>
                <input
                  type="text"
                  value={designationHi}
                  onChange={(e) => setDesignationHi(e.target.value)}
                  className="w-full p-2 border border-rm-border rounded"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Designation (English)</label>
                <input
                  type="text"
                  value={designationEn}
                  onChange={(e) => setDesignationEn(e.target.value)}
                  className="w-full p-2 border border-rm-border rounded"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold mb-1">Avatar Image URL</label>
              <input
                type="text"
                value={avatar}
                onChange={(e) => setAvatar(e.target.value)}
                placeholder="https://images.unsplash.com/..."
                className="w-full p-2 border border-rm-border rounded"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="author@rastramanthan.com"
                className="w-full p-2 border border-rm-border rounded"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Bio (Hindi)</label>
              <textarea
                rows="2"
                value={bioHi}
                onChange={(e) => setBioHi(e.target.value)}
                className="w-full p-2 border border-rm-border rounded"
              ></textarea>
            </div>

            <div>
              <label className="block font-semibold mb-1">Bio (English)</label>
              <textarea
                rows="2"
                value={bioEn}
                onChange={(e) => setBioEn(e.target.value)}
                className="w-full p-2 border border-rm-border rounded"
              ></textarea>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                type="submit"
                className="flex-1 py-2 bg-rm-red hover:bg-rm-red-dark text-white font-bold rounded transition-colors"
              >
                {editingId ? 'Update Profile' : 'Save Author Profile'}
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

        {/* Authors Table (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-rm-border rounded shadow-sm overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-rm-bg border-b border-rm-border font-serif uppercase tracking-wider text-rm-muted text-[11px]">
                <th className="p-3">Author</th>
                <th className="p-3">Designation</th>
                <th className="p-3">Articles</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rm-border">
              {loading ? (
                <tr>
                  <td colSpan="4" className="py-8 text-center text-rm-muted">
                    Loading authors...
                  </td>
                </tr>
              ) : (
                authors.map((a) => (
                  <tr key={a._id} className="hover:bg-rm-bg/60">
                    <td className="p-3 flex items-center gap-2.5">
                      {a.avatar ? (
                        <img src={a.avatar} alt="" className="w-8 h-8 rounded-full object-cover border border-rm-border" />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-rm-red text-white flex items-center justify-center font-bold text-xs">
                          {a.name?.en?.charAt(0) || 'A'}
                        </div>
                      )}
                      <div>
                        <div className="font-bold text-rm-ink">{a.name?.en}</div>
                        <div className="text-[11px] text-rm-muted">{a.name?.hi}</div>
                      </div>
                    </td>
                    <td className="p-3 text-rm-muted text-[11px]">{a.designation?.en}</td>
                    <td className="p-3 font-semibold text-rm-ink">{a.articleCount || 0}</td>
                    <td className="p-3 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleEdit(a)}
                          className="p-1 text-blue-600 hover:bg-blue-50 rounded"
                          title="Edit"
                        >
                          <Edit2 size={13} />
                        </button>
                        <button
                          onClick={() => handleDelete(a._id, a.name?.en)}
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

export default AdminAuthors;

