import React, { useState, useEffect } from 'react';
import { adService } from '../../services/adService';
import { Megaphone, PlusCircle, Trash2, Edit2, ExternalLink, Eye, MousePointerClick } from 'lucide-react';

const AdminAds = () => {
  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form State
  const [editingId, setEditingId] = useState(null);
  const [title, setTitle] = useState('');
  const [placement, setPlacement] = useState('home_banner');
  const [imageUrl, setImageUrl] = useState('');
  const [destinationUrl, setDestinationUrl] = useState('');
  const [sponsorName, setSponsorName] = useState('');
  const [displayOrder, setDisplayOrder] = useState(1);
  const [isActive, setIsActive] = useState(true);

  const fetchAds = () => {
    setLoading(true);
    adService
      .getAllAds()
      .then((res) => {
        setAds(res.ads || []);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchAds();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setPlacement('home_banner');
    setImageUrl('');
    setDestinationUrl('');
    setSponsorName('');
    setDisplayOrder(1);
    setIsActive(true);
  };

  const handleEdit = (ad) => {
    setEditingId(ad._id);
    setTitle(ad.title || '');
    setPlacement(ad.placement || 'home_banner');
    setImageUrl(ad.imageUrl || '');
    setDestinationUrl(ad.destinationUrl || '');
    setSponsorName(ad.sponsorName || '');
    setDisplayOrder(ad.displayOrder || 1);
    setIsActive(Boolean(ad.isActive));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      title: title.trim(),
      placement,
      imageUrl: imageUrl.trim(),
      destinationUrl: destinationUrl.trim(),
      sponsorName: sponsorName.trim(),
      displayOrder: Number(displayOrder),
      isActive,
    };

    try {
      if (editingId) {
        await adService.updateAd(editingId, payload);
      } else {
        await adService.createAd(payload);
      }
      resetForm();
      fetchAds();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save ad');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this advertisement campaign?')) {
      try {
        await adService.deleteAd(id);
        fetchAds();
      } catch (err) {
        alert(err.response?.data?.message || 'Delete failed');
      }
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-16">
      <div className="pb-4 border-b border-rm-border">
        <h1 className="text-2xl font-serif font-black text-rm-ink flex items-center gap-2">
          <Megaphone size={22} className="text-rm-red" />
          <span>Advertisement & Campaign Manager</span>
        </h1>
        <p className="text-xs text-rm-muted mt-0.5">
          Manage header banners, sidebar creatives, in-article sponsors and track CTRs.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form (5 cols) */}
        <div className="lg:col-span-5 bg-white border border-rm-border p-5 rounded shadow-sm">
          <h3 className="font-serif font-bold text-base text-rm-ink pb-2 mb-4 border-b border-rm-border">
            {editingId ? 'Edit Ad Campaign' : 'Create New Ad Campaign'}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-3 text-xs">
            <div>
              <label className="block font-semibold mb-1">Campaign Title *</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Digital India Initiative"
                required
                className="w-full p-2 border border-rm-border rounded font-bold"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Placement *</label>
              <select
                value={placement}
                onChange={(e) => setPlacement(e.target.value)}
                className="w-full p-2 border border-rm-border rounded bg-white"
              >
                <option value="header_top">Header Top (728x90 / 970x90)</option>
                <option value="home_banner">Homepage Mid-Banner (1200x160)</option>
                <option value="sidebar">Sidebar Rectangle (300x250 / 300x600)</option>
                <option value="in_article">In-Article Content Ad (Responsive)</option>
                <option value="footer">Footer Banner (Responsive)</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold mb-1">Creative Image URL *</label>
              <input
                type="text"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://images.unsplash.com/..."
                required
                className="w-full p-2 border border-rm-border rounded"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Destination Click URL *</label>
              <input
                type="url"
                value={destinationUrl}
                onChange={(e) => setDestinationUrl(e.target.value)}
                placeholder="https://advertiser.com"
                required
                className="w-full p-2 border border-rm-border rounded"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Sponsor Name (Optional)</label>
              <input
                type="text"
                value={sponsorName}
                onChange={(e) => setSponsorName(e.target.value)}
                placeholder="e.g. Ministry of Electronics"
                className="w-full p-2 border border-rm-border rounded"
              />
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
                  <span>Active Live</span>
                </label>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                type="submit"
                className="flex-1 py-2 bg-rm-red hover:bg-rm-red-dark text-white font-bold rounded transition-colors"
              >
                {editingId ? 'Update Campaign' : 'Launch Campaign'}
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

        {/* Ads Table (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-rm-border rounded shadow-sm overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-rm-bg border-b border-rm-border font-serif uppercase tracking-wider text-rm-muted text-[11px]">
                <th className="p-3">Campaign</th>
                <th className="p-3">Placement</th>
                <th className="p-3">Views</th>
                <th className="p-3">Clicks</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rm-border">
              {loading ? (
                <tr>
                  <td colSpan="6" className="py-8 text-center text-rm-muted">
                    Loading campaigns...
                  </td>
                </tr>
              ) : ads.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-8 text-center text-rm-muted italic">
                    No advertisements registered.
                  </td>
                </tr>
              ) : (
                ads.map((ad) => (
                  <tr key={ad._id} className="hover:bg-rm-bg/60">
                    <td className="p-3">
                      <div className="font-bold text-rm-ink line-clamp-1">{ad.title}</div>
                      <a
                        href={ad.destinationUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[10px] text-rm-red hover:underline flex items-center gap-1 mt-0.5 truncate max-w-[150px]"
                      >
                        <span>{ad.destinationUrl}</span>
                        <ExternalLink size={10} />
                      </a>
                    </td>
                    <td className="p-3">
                      <span className="font-mono text-[10px] px-1.5 py-0.5 bg-rm-bg border border-rm-border rounded">
                        {ad.placement}
                      </span>
                    </td>
                    <td className="p-3 font-semibold text-rm-ink">{ad.viewCount || 0}</td>
                    <td className="p-3 font-semibold text-green-700">{ad.clickCount || 0}</td>
                    <td className="p-3">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          ad.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {ad.isActive ? 'Active' : 'Paused'}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleEdit(ad)}
                          className="p-1 text-blue-600 hover:bg-blue-50 rounded"
                          title="Edit"
                        >
                          <Edit2 size={13} />
                        </button>
                        <button
                          onClick={() => handleDelete(ad._id)}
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

export default AdminAds;

