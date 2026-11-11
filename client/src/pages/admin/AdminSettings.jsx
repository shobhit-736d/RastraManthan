import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';
import { Settings, Save, CheckCircle, AlertCircle } from 'lucide-react';

const AdminSettings = () => {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    adminService
      .getSettings()
      .then((res) => {
        setSettings(res.settings || {});
      })
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (field, subfield, value) => {
    if (subfield) {
      setSettings((prev) => ({
        ...prev,
        [field]: {
          ...prev[field],
          [subfield]: value,
        },
      }));
    } else {
      setSettings((prev) => ({
        ...prev,
        [field]: value,
      }));
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);

    try {
      await adminService.updateSettings(settings);
      setFeedback({ type: 'success', text: 'Site settings updated successfully!' });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.response?.data?.message || 'Failed to update settings',
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="py-24 text-center">
        <div className="inline-block w-8 h-8 border-4 border-rm-red border-t-transparent rounded-full animate-spin"></div>
        <p className="text-xs uppercase font-bold text-rm-muted tracking-widest mt-3">
          Loading Site Settings...
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl space-y-6 animate-fade-in pb-16">
      <div className="pb-4 border-b border-rm-border">
        <h1 className="text-2xl font-serif font-black text-rm-ink flex items-center gap-2">
          <Settings size={22} className="text-rm-red" />
          <span>General Site & Network Settings</span>
        </h1>
        <p className="text-xs text-rm-muted mt-0.5">
          Configure publication identity, bilingual masthead taglines, YouTube channel IDs, and contact info.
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

      <form onSubmit={handleSave} className="space-y-6 text-xs">
        {/* Brand Names & Taglines */}
        <div className="bg-white border border-rm-border p-5 rounded shadow-sm space-y-4">
          <h3 className="font-serif font-bold text-base text-rm-ink pb-2 border-b border-rm-border">
            Masthead & Editorial Taglines
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold mb-1">Hindi Brand Name *</label>
              <input
                type="text"
                value={settings?.siteName?.hi || ''}
                onChange={(e) => handleChange('siteName', 'hi', e.target.value)}
                className="w-full p-2 border border-rm-border rounded font-bold"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">English Brand Name *</label>
              <input
                type="text"
                value={settings?.siteName?.en || ''}
                onChange={(e) => handleChange('siteName', 'en', e.target.value)}
                className="w-full p-2 border border-rm-border rounded font-bold"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold mb-1">Hindi Official Tagline *</label>
              <input
                type="text"
                value={settings?.tagline?.hi || ''}
                onChange={(e) => handleChange('tagline', 'hi', e.target.value)}
                className="w-full p-2 border border-rm-border rounded"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">English Official Tagline *</label>
              <input
                type="text"
                value={settings?.tagline?.en || ''}
                onChange={(e) => handleChange('tagline', 'en', e.target.value)}
                className="w-full p-2 border border-rm-border rounded"
              />
            </div>
          </div>
        </div>

        {/* Contact & Newsroom Information */}
        <div className="bg-white border border-rm-border p-5 rounded shadow-sm space-y-4">
          <h3 className="font-serif font-bold text-base text-rm-ink pb-2 border-b border-rm-border">
            Contact & Newsroom Disclosure
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold mb-1">Editorial Contact Email *</label>
              <input
                type="email"
                value={settings?.contactEmail || ''}
                onChange={(e) => handleChange('contactEmail', null, e.target.value)}
                className="w-full p-2 border border-rm-border rounded"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Contact Phone</label>
              <input
                type="text"
                value={settings?.contactPhone || ''}
                onChange={(e) => handleChange('contactPhone', null, e.target.value)}
                className="w-full p-2 border border-rm-border rounded"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold mb-1">Newsroom Physical Address</label>
            <input
              type="text"
              value={settings?.address || ''}
              onChange={(e) => handleChange('address', null, e.target.value)}
              className="w-full p-2 border border-rm-border rounded"
            />
          </div>
        </div>

        {/* YouTube Channel & Social Integrations */}
        <div className="bg-white border border-rm-border p-5 rounded shadow-sm space-y-4">
          <h3 className="font-serif font-bold text-base text-rm-ink pb-2 border-b border-rm-border">
            YouTube Channel & Social Links
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold mb-1">YouTube Channel URL / Handle</label>
              <input
                type="text"
                value={settings?.socialLinks?.youtube || ''}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    socialLinks: { ...prev.socialLinks, youtube: e.target.value },
                  }))
                }
                placeholder="https://youtube.com/@rastramanthan"
                className="w-full p-2 border border-rm-border rounded font-mono"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">YouTube Channel ID (e.g. UCxxxxxxxxxxxx)</label>
              <input
                type="text"
                value={settings?.youtubeChannelId || ''}
                onChange={(e) => handleChange('youtubeChannelId', null, e.target.value)}
                placeholder="UCxxxxxxxxxxxx"
                className="w-full p-2 border border-rm-border rounded font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold mb-1">Twitter / X URL</label>
              <input
                type="text"
                value={settings?.socialLinks?.twitter || ''}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    socialLinks: { ...prev.socialLinks, twitter: e.target.value },
                  }))
                }
                className="w-full p-2 border border-rm-border rounded"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Facebook Page URL</label>
              <input
                type="text"
                value={settings?.socialLinks?.facebook || ''}
                onChange={(e) =>
                  setSettings((prev) => ({
                    ...prev,
                    socialLinks: { ...prev.socialLinks, facebook: e.target.value },
                  }))
                }
                className="w-full p-2 border border-rm-border rounded"
              />
            </div>
          </div>
        </div>

        {/* Global Feature Toggles */}
        <div className="bg-white border border-rm-border p-5 rounded shadow-sm space-y-3">
          <h3 className="font-serif font-bold text-base text-rm-ink pb-2 border-b border-rm-border">
            Global Feature Controls
          </h3>

          <label className="flex items-center gap-2 cursor-pointer font-bold text-rm-ink">
            <input
              type="checkbox"
              checked={settings?.breakingNewsEnabled ?? true}
              onChange={(e) => handleChange('breakingNewsEnabled', null, e.target.checked)}
              className="rounded text-rm-red"
            />
            <span>Enable Breaking News Live Ticker on Public Website</span>
          </label>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="flex items-center gap-2 px-6 py-2.5 bg-rm-red hover:bg-rm-red-dark text-white font-bold rounded shadow transition-colors disabled:opacity-50"
        >
          <Save size={15} />
          <span>{saving ? 'Saving Changes...' : 'Save Site Settings'}</span>
        </button>
      </form>
    </div>
  );
};

export default AdminSettings;

