import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';
import MediaUploadModal from '../../components/admin/MediaUploadModal';
import { copyToClipboard, resolveMediaUrl } from '../../utils/helpers';
import { Image, Upload, Search, Trash2, Copy, Check } from 'lucide-react';

const AdminMedia = () => {
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  const fetchMedia = () => {
    setLoading(true);
    adminService
      .getMedia({ search, limit: 30 })
      .then((res) => {
        setMedia(res.media || []);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchMedia();
  }, [search]);

  const handleCopy = async (url, id) => {
    const ok = await copyToClipboard(url);
    if (ok) {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const handleDelete = async (id, title) => {
    if (window.confirm(`Delete image "${title || 'item'}"?`)) {
      try {
        await adminService.deleteMedia(id);
        fetchMedia();
      } catch (err) {
        alert(err.response?.data?.message || 'Delete failed');
      }
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-16">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-rm-border">
        <div>
          <h1 className="text-2xl font-serif font-black text-rm-ink">
            Media Library & Assets
          </h1>
          <p className="text-xs text-rm-muted mt-0.5">
            Manage high-resolution editorial photography (Cloudinary & Local Storage).
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-1.5 px-3.5 py-2 bg-rm-red hover:bg-rm-red-dark text-white text-xs font-bold rounded shadow-sm transition-colors"
        >
          <Upload size={15} />
          <span>Upload Image</span>
        </button>
      </div>

      {/* Search Input */}
      <div className="bg-white border border-rm-border p-3 rounded shadow-sm max-w-md flex items-center">
        <Search size={16} className="text-rm-muted mr-2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search media by title or caption..."
          className="w-full text-xs bg-transparent focus:outline-none"
        />
      </div>

      {/* Media Grid */}
      {loading ? (
        <div className="py-20 text-center">
          <div className="inline-block w-8 h-8 border-4 border-rm-red border-t-transparent rounded-full animate-spin"></div>
          <p className="text-xs uppercase font-bold text-rm-muted tracking-widest mt-3">
            Loading Media Assets...
          </p>
        </div>
      ) : media.length === 0 ? (
        <div className="bg-white border border-rm-border p-12 text-center rounded">
          <Image size={40} className="mx-auto text-rm-muted opacity-40 mb-3" />
          <h3 className="font-serif font-bold text-base text-rm-ink mb-1">
            No media assets uploaded yet.
          </h3>
          <p className="text-xs text-rm-muted mb-4">
            Upload news photography to use in lead stories and article bodies.
          </p>
          <button
            onClick={() => setModalOpen(true)}
            className="px-4 py-2 bg-rm-red text-white text-xs font-bold rounded"
          >
            Upload Now
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {media.map((item) => (
            <div
              key={item._id}
              className="bg-white border border-rm-border rounded overflow-hidden group shadow-sm flex flex-col justify-between"
            >
              <div className="relative aspect-square w-full bg-rm-bg overflow-hidden">
                <img
                  src={resolveMediaUrl(item.url)}
                  alt={item.altText || ''}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  loading="lazy"
                />
              </div>

              <div className="p-2 text-[11px]">
                <p className="font-bold text-rm-ink truncate" title={item.title}>
                  {item.title || 'Untitled'}
                </p>
                <span className="text-[10px] text-rm-muted block uppercase">
                  {item.storageType} • {Math.round((item.sizeBytes || 0) / 1024)} KB
                </span>

                <div className="flex items-center justify-between gap-1 pt-2 mt-1 border-t border-rm-border/60">
                  <button
                    onClick={() => handleCopy(item.url, item._id)}
                    className="flex items-center gap-1 text-rm-ink hover:text-rm-red font-medium"
                    title="Copy Image URL"
                  >
                    {copiedId === item._id ? (
                      <>
                        <Check size={12} className="text-green-600" />
                        <span className="text-green-600 text-[10px] font-bold">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy size={12} />
                        <span className="text-[10px]">Copy URL</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => handleDelete(item._id, item.title)}
                    className="p-1 text-red-600 hover:bg-red-50 rounded"
                    title="Delete"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Upload Modal */}
      <MediaUploadModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSelect={() => {
          setModalOpen(false);
          fetchMedia();
        }}
      />
    </div>
  );
};

export default AdminMedia;

