import React, { useState, useEffect } from 'react';
import { contactService } from '../../services/contactService';
import {
  Inbox,
  Mail,
  CheckCircle,
  Archive,
  Trash2,
  Clock,
  Search,
  AlertCircle,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

const AdminContactMessages = () => {
  const [messages, setMessages] = useState([]);
  const [total, setTotal] = useState(0);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const fetchMessages = () => {
    setLoading(true);
    contactService
      .getMessages({ status: statusFilter || undefined, search: search || undefined })
      .then((res) => {
        setMessages(res.messages || []);
        setTotal(res.total || 0);
        setUnreadCount(res.unreadCount || 0);
      })
      .catch((err) => {
        setFeedback({
          type: 'error',
          text: err.response?.data?.message || 'Failed to load inquiries',
        });
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchMessages();
  }, [statusFilter]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchMessages();
  };

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      await contactService.updateStatus(id, { status: newStatus });
      setFeedback({ type: 'success', text: `Message marked as ${newStatus}` });
      fetchMessages();
    } catch (err) {
      setFeedback({ type: 'error', text: err.response?.data?.message || 'Update failed' });
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this contact message?')) {
      try {
        await contactService.deleteMessage(id);
        setFeedback({ type: 'success', text: 'Message deleted successfully' });
        fetchMessages();
      } catch (err) {
        setFeedback({ type: 'error', text: err.response?.data?.message || 'Delete failed' });
      }
    }
  };

  const toggleExpand = async (item) => {
    if (expandedId === item._id) {
      setExpandedId(null);
    } else {
      setExpandedId(item._id);
      if (item.status === 'unread') {
        try {
          await contactService.updateStatus(item._id, { status: 'read' });
          fetchMessages();
        } catch (e) {}
      }
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-16">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-rm-border">
        <div>
          <h1 className="text-2xl font-serif font-black text-rm-ink flex items-center gap-2">
            <Inbox size={22} className="text-rm-red" />
            <span>Editorial Contact Inquiries & Tips</span>
            {unreadCount > 0 && (
              <span className="ml-2 px-2 py-0.5 bg-rm-red text-white text-[11px] font-bold rounded-full">
                {unreadCount} New
              </span>
            )}
          </h1>
          <p className="text-xs text-rm-muted mt-0.5">
            Public inquiries, press releases, and editorial feedback saved in MongoDB database.
          </p>
        </div>

        <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
          <div className="relative">
            <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-rm-muted" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search sender, email, subject..."
              className="pl-8 pr-3 py-1.5 text-xs border border-rm-border rounded bg-white w-64"
            />
          </div>
          <button
            type="submit"
            className="px-3 py-1.5 bg-rm-ink text-white text-xs font-bold rounded hover:bg-black"
          >
            Search
          </button>
        </form>
      </div>

      {feedback && (
        <div
          className={`p-3 rounded text-xs flex items-center gap-2 ${
            feedback.type === 'success'
              ? 'bg-green-50 border border-green-200 text-green-800'
              : 'bg-red-50 border border-red-200 text-red-800'
          }`}
        >
          {feedback.type === 'success' ? <CheckCircle size={15} /> : <AlertCircle size={15} />}
          <span>{feedback.text}</span>
        </div>
      )}

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 border-b border-rm-border pb-2 text-xs font-medium">
        <button
          onClick={() => setStatusFilter('')}
          className={`px-3 py-1 rounded transition-colors ${
            statusFilter === '' ? 'bg-rm-red text-white font-bold' : 'text-rm-ink hover:bg-neutral-100'
          }`}
        >
          All ({total})
        </button>
        <button
          onClick={() => setStatusFilter('unread')}
          className={`px-3 py-1 rounded transition-colors ${
            statusFilter === 'unread' ? 'bg-rm-red text-white font-bold' : 'text-rm-ink hover:bg-neutral-100'
          }`}
        >
          Unread ({unreadCount})
        </button>
        <button
          onClick={() => setStatusFilter('read')}
          className={`px-3 py-1 rounded transition-colors ${
            statusFilter === 'read' ? 'bg-rm-red text-white font-bold' : 'text-rm-ink hover:bg-neutral-100'
          }`}
        >
          Read
        </button>
        <button
          onClick={() => setStatusFilter('replied')}
          className={`px-3 py-1 rounded transition-colors ${
            statusFilter === 'replied' ? 'bg-rm-red text-white font-bold' : 'text-rm-ink hover:bg-neutral-100'
          }`}
        >
          Replied
        </button>
        <button
          onClick={() => setStatusFilter('archived')}
          className={`px-3 py-1 rounded transition-colors ${
            statusFilter === 'archived' ? 'bg-rm-red text-white font-bold' : 'text-rm-ink hover:bg-neutral-100'
          }`}
        >
          Archived
        </button>
      </div>

      {/* Messages List */}
      {loading ? (
        <div className="py-16 text-center text-xs uppercase font-bold text-rm-muted tracking-widest">
          Loading inquiries...
        </div>
      ) : messages.length === 0 ? (
        <div className="p-8 text-center bg-white border border-rm-border rounded text-sm text-rm-muted">
          No inquiries found matching this criteria.
        </div>
      ) : (
        <div className="space-y-3">
          {messages.map((item) => (
            <div
              key={item._id}
              className={`bg-white border rounded transition-all ${
                item.status === 'unread'
                  ? 'border-l-4 border-l-rm-red border-rm-border shadow-sm'
                  : 'border-rm-border'
              }`}
            >
              <div
                onClick={() => toggleExpand(item)}
                className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer hover:bg-neutral-50/50"
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`mt-0.5 p-1.5 rounded-full shrink-0 ${
                      item.status === 'unread'
                        ? 'bg-red-100 text-rm-red'
                        : item.status === 'replied'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-neutral-100 text-rm-muted'
                    }`}
                  >
                    <Mail size={16} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-rm-ink">{item.name}</span>
                      <span className="text-xs text-rm-muted font-mono">&lt;{item.email}&gt;</span>
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded font-bold uppercase ${
                          item.status === 'unread'
                            ? 'bg-red-50 text-rm-red border border-red-200'
                            : item.status === 'replied'
                            ? 'bg-blue-50 text-blue-700 border border-blue-200'
                            : 'bg-neutral-100 text-neutral-600'
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-rm-ink mt-0.5">{item.subject}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs text-rm-muted shrink-0">
                  <span className="flex items-center gap-1 font-mono">
                    <Clock size={12} />
                    {new Date(item.createdAt).toLocaleString('en-IN', {
                      day: '2-digit',
                      month: 'short',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                  {expandedId === item._id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </div>
              </div>

              {expandedId === item._id && (
                <div className="p-4 border-t border-rm-border bg-rm-bg text-xs space-y-4">
                  <div className="bg-white p-4 rounded border border-rm-border whitespace-pre-wrap font-sans text-rm-ink leading-relaxed">
                    {item.message}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <div className="flex items-center gap-2">
                      <a
                        href={`mailto:${item.email}?subject=Re: ${encodeURIComponent(item.subject)}`}
                        className="px-3 py-1.5 bg-rm-red text-white font-bold rounded hover:bg-rm-red-dark flex items-center gap-1.5"
                      >
                        <Mail size={13} />
                        <span>Reply via Email Client</span>
                      </a>
                      {item.status !== 'replied' && (
                        <button
                          onClick={() => handleStatusUpdate(item._id, 'replied')}
                          className="px-3 py-1.5 bg-white border border-rm-border font-bold text-rm-ink rounded hover:bg-neutral-100"
                        >
                          Mark Replied
                        </button>
                      )}
                      {item.status !== 'archived' && (
                        <button
                          onClick={() => handleStatusUpdate(item._id, 'archived')}
                          className="px-3 py-1.5 bg-white border border-rm-border font-bold text-neutral-600 rounded hover:bg-neutral-100 flex items-center gap-1"
                        >
                          <Archive size={13} />
                          <span>Archive</span>
                        </button>
                      )}
                    </div>

                    <button
                      onClick={() => handleDelete(item._id)}
                      className="px-3 py-1.5 text-red-600 hover:bg-red-50 border border-transparent hover:border-red-200 rounded font-bold flex items-center gap-1"
                    >
                      <Trash2 size={13} />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminContactMessages;

