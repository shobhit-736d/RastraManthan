import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';
import { MessageSquare, Check, X, Trash2 } from 'lucide-react';

const AdminComments = () => {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchComments = () => {
    setLoading(true);
    adminService
      .getComments({ limit: 50 })
      .then((res) => {
        setComments(res.comments || []);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchComments();
  }, []);

  const handleStatusChange = async (id, status) => {
    try {
      await adminService.updateCommentStatus(id, status);
      fetchComments();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update status');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Permanently delete this comment?')) {
      try {
        await adminService.deleteComment(id);
        fetchComments();
      } catch (err) {
        alert(err.response?.data?.message || 'Failed to delete');
      }
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-16">
      <div className="pb-4 border-b border-rm-border">
        <h1 className="text-2xl font-serif font-black text-rm-ink flex items-center gap-2">
          <MessageSquare size={22} className="text-rm-red" />
          <span>Reader Discussion & Moderation Queue</span>
        </h1>
        <p className="text-xs text-rm-muted mt-0.5">
          Review, approve, or reject reader comments submitted across articles.
        </p>
      </div>

      <div className="bg-white border border-rm-border rounded shadow-sm overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-rm-bg border-b border-rm-border font-serif uppercase tracking-wider text-rm-muted text-[11px]">
              <th className="p-3">Author</th>
              <th className="p-3">Comment Content</th>
              <th className="p-3">Article</th>
              <th className="p-3">Status</th>
              <th className="p-3 text-right">Moderation Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-rm-border">
            {loading ? (
              <tr>
                <td colSpan="5" className="py-8 text-center text-rm-muted">
                  Loading comments...
                </td>
              </tr>
            ) : comments.length === 0 ? (
              <tr>
                <td colSpan="5" className="py-8 text-center text-rm-muted italic">
                  No reader comments in moderation queue.
                </td>
              </tr>
            ) : (
              comments.map((c) => (
                <tr key={c._id} className="hover:bg-rm-bg/60">
                  <td className="p-3">
                    <div className="font-bold text-rm-ink">{c.authorName}</div>
                    <div className="text-[10px] text-rm-muted">{c.authorEmail}</div>
                  </td>
                  <td className="p-3 max-w-sm">
                    <p className="text-rm-ink leading-relaxed line-clamp-3">{c.content}</p>
                    <span className="text-[10px] text-rm-muted mt-1 block">
                      {new Date(c.createdAt).toLocaleString()}
                    </span>
                  </td>
                  <td className="p-3 text-[11px] text-rm-muted max-w-[150px] truncate">
                    /{c.article?.slug || 'article'}
                  </td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        c.status === 'approved'
                          ? 'bg-green-100 text-green-800'
                          : c.status === 'rejected'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {c.status}
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      {c.status !== 'approved' && (
                        <button
                          onClick={() => handleStatusChange(c._id, 'approved')}
                          className="p-1 text-green-600 hover:bg-green-50 rounded"
                          title="Approve"
                        >
                          <Check size={14} />
                        </button>
                      )}
                      {c.status !== 'rejected' && (
                        <button
                          onClick={() => handleStatusChange(c._id, 'rejected')}
                          className="p-1 text-amber-600 hover:bg-amber-50 rounded"
                          title="Reject"
                        >
                          <X size={14} />
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(c._id)}
                        className="p-1 text-red-600 hover:bg-red-50 rounded"
                        title="Delete"
                      >
                        <Trash2 size={14} />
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
  );
};

export default AdminComments;

