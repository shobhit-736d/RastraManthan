import React, { useState, useEffect } from 'react';
import { newsletterService } from '../../services/newsletterService';
import { Mail, Download, CheckCircle, Clock } from 'lucide-react';

const AdminNewsletter = () => {
  const [subscribers, setSubscribers] = useState([]);
  const [total, setTotal] = useState(0);
  const [activeCount, setActiveCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    newsletterService
      .getSubscribers({ limit: 100 })
      .then((res) => {
        setSubscribers(res.subscribers || []);
        setTotal(res.total || 0);
        setActiveCount(res.activeCount || 0);
      })
      .finally(() => setLoading(false));
  }, []);

  const exportCSV = () => {
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      ['Email,Language,Status,SubscribedAt']
        .concat(
          subscribers.map(
            (s) =>
              `"${s.email}","${s.languagePreference}","${s.isActive ? 'Active' : 'Unsubscribed'}","${s.subscribedAt}"`
          )
        )
        .join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `rastramanthan-subscribers-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <div className="space-y-6 animate-fade-in pb-16">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-rm-border">
        <div>
          <h1 className="text-2xl font-serif font-black text-rm-ink flex items-center gap-2">
            <Mail size={22} className="text-rm-red" />
            <span>Newsletter Audience & Subscribers</span>
          </h1>
          <p className="text-xs text-rm-muted mt-0.5">
            Total {total} registered readers ({activeCount} active).
          </p>
        </div>

        <button
          onClick={exportCSV}
          disabled={subscribers.length === 0}
          className="flex items-center gap-1.5 px-3.5 py-2 bg-rm-ink hover:bg-rm-red text-white text-xs font-bold rounded shadow-sm transition-colors disabled:opacity-50"
        >
          <Download size={14} />
          <span>Export CSV</span>
        </button>
      </div>

      <div className="bg-white border border-rm-border rounded shadow-sm overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-rm-bg border-b border-rm-border font-serif uppercase tracking-wider text-rm-muted text-[11px]">
              <th className="p-3">Subscriber Email</th>
              <th className="p-3">Language Preference</th>
              <th className="p-3">Subscribed Date</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-rm-border">
            {loading ? (
              <tr>
                <td colSpan="4" className="py-8 text-center text-rm-muted">
                  Loading subscribers...
                </td>
              </tr>
            ) : subscribers.length === 0 ? (
              <tr>
                <td colSpan="4" className="py-8 text-center text-rm-muted italic">
                  No subscribers recorded yet.
                </td>
              </tr>
            ) : (
              subscribers.map((s) => (
                <tr key={s._id} className="hover:bg-rm-bg/60">
                  <td className="p-3 font-semibold text-rm-ink font-mono">{s.email}</td>
                  <td className="p-3 uppercase text-[10px] text-rm-muted font-bold">
                    {s.languagePreference}
                  </td>
                  <td className="p-3 text-rm-muted">
                    {new Date(s.subscribedAt).toLocaleDateString()}
                  </td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        s.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {s.isActive ? 'Active' : 'Unsubscribed'}
                    </span>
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

export default AdminNewsletter;

