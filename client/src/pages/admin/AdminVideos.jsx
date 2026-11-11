import React, { useState, useEffect } from 'react';
import { videoService } from '../../services/videoService';
import { Video, PlusCircle, RefreshCw, Trash2, CheckCircle, AlertCircle, PlayCircle, Star } from 'lucide-react';

const AdminVideos = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);

  // Form State
  const [titleHi, setTitleHi] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [youtubeId, setYoutubeId] = useState('');
  const [playlist, setPlaylist] = useState('Prime Bulletin');
  const [duration, setDuration] = useState('20:00');
  const [isFeatured, setIsFeatured] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const fetchVideos = () => {
    setLoading(true);
    videoService
      .getVideos({ limit: 30 })
      .then((res) => {
        setVideos(res.videos || []);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setFeedback(null);

    try {
      await videoService.createVideo({
        title: { hi: titleHi.trim(), en: titleEn.trim() },
        youtubeId: youtubeId.trim(),
        playlist,
        duration,
        isFeatured,
      });

      setFeedback({ type: 'success', text: 'Video broadcast added successfully!' });
      setTitleHi('');
      setTitleEn('');
      setYoutubeId('');
      fetchVideos();
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.response?.data?.message || 'Failed to add video',
      });
    }
  };

  const handleSync = async () => {
    setSyncing(true);
    setFeedback(null);
    try {
      const res = await videoService.syncYouTube();
      setFeedback({
        type: 'success',
        text: `Sync complete (${res.result?.source || 'success'}).`,
      });
      fetchVideos();
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.response?.data?.message || 'YouTube sync failed',
      });
    } finally {
      setSyncing(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this video entry?')) {
      try {
        await videoService.deleteVideo(id);
        fetchVideos();
      } catch (err) {
        alert(err.response?.data?.message || 'Delete failed');
      }
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-16">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-rm-border">
        <div>
          <h1 className="text-2xl font-serif font-black text-rm-ink flex items-center gap-2">
            <Video size={22} className="text-rm-red" />
            <span>RastraManthan TV Broadcast CMS</span>
          </h1>
          <p className="text-xs text-rm-muted mt-0.5">
            Curate YouTube video dispatches and sync with your official YouTube Channel.
          </p>
        </div>

        <button
          onClick={handleSync}
          disabled={syncing}
          className="flex items-center gap-1.5 px-3.5 py-2 bg-rm-ink hover:bg-rm-red text-white text-xs font-bold rounded shadow-sm transition-colors disabled:opacity-50"
        >
          <RefreshCw size={14} className={syncing ? 'animate-spin' : ''} />
          <span>{syncing ? 'Syncing...' : 'Sync YouTube Channel'}</span>
        </button>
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
            Add Video Broadcast
          </h3>

          <form onSubmit={handleCreate} className="space-y-3 text-xs">
            <div>
              <label className="block font-semibold mb-1">Hindi Title *</label>
              <textarea
                rows="2"
                value={titleHi}
                onChange={(e) => setTitleHi(e.target.value)}
                placeholder="उदा. राष्ट्र मंथन प्राइम बुलेटिन: भारत की सेमीकंडक्टर क्रांति..."
                required
                className="w-full p-2 border border-rm-border rounded font-bold"
              ></textarea>
            </div>

            <div>
              <label className="block font-semibold mb-1">English Title *</label>
              <textarea
                rows="2"
                value={titleEn}
                onChange={(e) => setTitleEn(e.target.value)}
                placeholder="e.g. RastraManthan Prime: Inside India Semiconductor Race..."
                required
                className="w-full p-2 border border-rm-border rounded font-bold"
              ></textarea>
            </div>

            <div>
              <label className="block font-semibold mb-1">YouTube Video ID or Full URL *</label>
              <input
                type="text"
                value={youtubeId}
                onChange={(e) => setYoutubeId(e.target.value)}
                placeholder="e.g. dQw4w9WgXcQ or https://youtube.com/watch?v=..."
                required
                className="w-full p-2 font-mono text-[11px] border border-rm-border rounded"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold mb-1">Playlist / Series</label>
                <input
                  type="text"
                  value={playlist}
                  onChange={(e) => setPlaylist(e.target.value)}
                  placeholder="Prime Bulletin"
                  className="w-full p-2 border border-rm-border rounded"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Duration</label>
                <input
                  type="text"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  placeholder="24:15"
                  className="w-full p-2 border border-rm-border rounded"
                />
              </div>
            </div>

            <div className="pt-2">
              <label className="flex items-center gap-1.5 cursor-pointer font-bold">
                <input
                  type="checkbox"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                  className="rounded text-rm-red"
                />
                <span>Set as Main Featured Broadcast on Homepage</span>
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-rm-red hover:bg-rm-red-dark text-white font-bold rounded transition-colors mt-2"
            >
              Add Video Entry
            </button>
          </form>
        </div>

        {/* Video Table (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-rm-border rounded shadow-sm overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-rm-bg border-b border-rm-border font-serif uppercase tracking-wider text-rm-muted text-[11px]">
                <th className="p-3">Video</th>
                <th className="p-3">Playlist</th>
                <th className="p-3">Featured</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rm-border">
              {loading ? (
                <tr>
                  <td colSpan="4" className="py-8 text-center text-rm-muted">
                    Loading videos...
                  </td>
                </tr>
              ) : videos.length === 0 ? (
                <tr>
                  <td colSpan="4" className="py-8 text-center text-rm-muted italic">
                    No videos configured yet.
                  </td>
                </tr>
              ) : (
                videos.map((vid) => (
                  <tr key={vid._id} className="hover:bg-rm-bg/60">
                    <td className="p-3 max-w-xs flex items-center gap-2.5">
                      <img
                        src={vid.thumbnail || `https://img.youtube.com/vi/${vid.youtubeId}/default.jpg`}
                        alt=""
                        className="w-14 h-9 object-cover rounded shrink-0 border border-rm-border"
                      />
                      <div className="min-w-0">
                        <div className="font-bold text-rm-ink line-clamp-1">
                          {vid.title?.en || vid.title?.hi}
                        </div>
                        <span className="text-[10px] text-rm-muted font-mono">
                          ID: {vid.youtubeId}
                        </span>
                      </div>
                    </td>
                    <td className="p-3 text-rm-muted">{vid.playlist || 'Prime'}</td>
                    <td className="p-3">
                      {vid.isFeatured ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded">
                          <Star size={10} className="fill-amber-600" />
                          <span>Featured</span>
                        </span>
                      ) : (
                        <span className="text-rm-muted text-[11px]">-</span>
                      )}
                    </td>
                    <td className="p-3 text-right">
                      <button
                        onClick={() => handleDelete(vid._id)}
                        className="p-1 text-red-600 hover:bg-red-50 rounded"
                        title="Delete"
                      >
                        <Trash2 size={13} />
                      </button>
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

export default AdminVideos;

