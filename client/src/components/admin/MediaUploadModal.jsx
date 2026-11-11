import React, { useState } from 'react';
import { adminService } from '../../services/adminService';
import { Upload, X, Check, Copy, Image as ImageIcon } from 'lucide-react';
import { copyToClipboard } from '../../utils/helpers';

const MediaUploadModal = ({ isOpen, onClose, onSelect }) => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [title, setTitle] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState('');

  if (!isOpen) return null;

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      setFile(selected);
      setPreview(URL.createObjectURL(selected));
      if (!title) setTitle(selected.name.replace(/\.[^/.]+$/, ''));
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);
    formData.append('title', title);

    try {
      const res = await adminService.uploadMedia(formData);
      if (res.media) {
        setUploadedUrl(res.media.url);
        if (onSelect) {
          onSelect(res.media.url);
        }
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-md overflow-hidden border border-rm-border">
        <div className="flex items-center justify-between p-4 border-b border-rm-border">
          <div className="flex items-center gap-2">
            <ImageIcon size={18} className="text-rm-red" />
            <h3 className="font-serif font-bold text-base text-rm-ink">
              Upload Media
            </h3>
          </div>
          <button onClick={onClose} className="p-1 rounded text-rm-muted hover:text-rm-ink">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleUpload} className="p-5 space-y-4 text-xs">
          {preview ? (
            <div className="relative aspect-video rounded overflow-hidden border border-rm-border bg-rm-bg">
              <img src={preview} alt="Preview" className="w-full h-full object-contain" />
              <button
                type="button"
                onClick={() => {
                  setFile(null);
                  setPreview(null);
                }}
                className="absolute top-2 right-2 p-1 bg-black/70 text-white rounded-full hover:bg-black"
              >
                <X size={14} />
              </button>
            </div>
          ) : (
            <label className="border-2 border-dashed border-rm-border rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer hover:border-rm-red transition-colors bg-rm-bg">
              <Upload size={28} className="text-rm-muted mb-2" />
              <span className="font-semibold text-rm-ink">Click or drag image here</span>
              <span className="text-[11px] text-rm-muted mt-1">JPEG, PNG, WEBP, GIF up to 10MB</span>
              <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
            </label>
          )}

          <div>
            <label className="block font-semibold mb-1 text-rm-ink">Image Title / Description</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. India Semiconductor Fab Unit"
              className="w-full p-2 border border-rm-border rounded"
            />
          </div>

          {uploadedUrl && (
            <div className="p-2.5 bg-green-50 border border-green-200 rounded flex items-center justify-between">
              <span className="text-green-800 truncate font-mono text-[11px]">{uploadedUrl}</span>
              <button
                type="button"
                onClick={() => copyToClipboard(uploadedUrl)}
                className="ml-2 text-green-800 hover:text-green-950 font-bold flex items-center gap-1 shrink-0"
              >
                <Copy size={12} />
                <span>Copy</span>
              </button>
            </div>
          )}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-rm-border rounded text-rm-muted hover:text-rm-ink"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!file || uploading}
              className="px-5 py-2 bg-rm-red hover:bg-rm-red-dark text-white font-bold rounded disabled:opacity-50"
            >
              {uploading ? 'Uploading...' : 'Upload Image'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MediaUploadModal;

