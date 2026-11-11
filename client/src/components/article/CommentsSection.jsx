import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { articleService } from '../../services/articleService';
import { formatRelativeTime } from '../../utils/dateFormatter';
import { MessageSquare, User, Send, CheckCircle, AlertCircle } from 'lucide-react';

const CommentsSection = ({ articleId }) => {
  const { lang, t } = useLanguage();
  const [comments, setComments] = useState([]);
  const [authorName, setAuthorName] = useState('');
  const [authorEmail, setAuthorEmail] = useState('');
  const [content, setContent] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);

  useEffect(() => {
    if (articleId) {
      articleService.getComments(articleId).then((res) => {
        setComments(res.comments || []);
      }).catch(() => {});
    }
  }, [articleId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMsg(null);
    setErrorMsg(null);

    if (!authorName.trim() || !authorEmail.trim() || !content.trim()) {
      setErrorMsg(lang === 'hi' ? 'कृपया सभी आवश्यक फ़ील्ड भरें।' : 'Please fill all required fields.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await articleService.postComment(articleId, {
        authorName: authorName.trim(),
        authorEmail: authorEmail.trim(),
        content: content.trim(),
      });

      if (res.comment) {
        setComments([res.comment, ...comments]);
      }
      setStatusMsg(lang === 'hi' ? 'आपकी टिप्पणी सफलतापूर्वक दर्ज कर ली गई है।' : 'Your comment has been posted successfully.');
      setContent('');
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Failed to submit comment');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="my-10 pt-8 border-t border-rm-border">
      <div className="flex items-center gap-2 mb-6">
        <MessageSquare size={20} className="text-rm-red" />
        <h3 className="text-xl sm:text-2xl font-serif font-black text-rm-ink">
          {t('article.comments')} ({comments.length})
        </h3>
      </div>

      {/* Write Comment Form */}
      <form onSubmit={handleSubmit} className="bg-white border border-rm-border p-4 sm:p-6 mb-8 rounded shadow-sm">
        <h4 className="font-serif font-bold text-base text-rm-ink mb-4">
          {t('article.writeComment')}
        </h4>

        {statusMsg && (
          <div className="mb-4 p-3 bg-green-50 border border-green-200 text-green-800 text-xs rounded flex items-center gap-2">
            <CheckCircle size={15} />
            <span>{statusMsg}</span>
          </div>
        )}

        {errorMsg && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-800 text-xs rounded flex items-center gap-2">
            <AlertCircle size={15} />
            <span>{errorMsg}</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-xs font-semibold text-rm-ink mb-1">
              {t('article.yourName')} *
            </label>
            <input
              type="text"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              required
              className="w-full text-xs p-2.5 border border-rm-border rounded focus:outline-none focus:ring-1 focus:ring-rm-red"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-rm-ink mb-1">
              {t('article.yourEmail')} *
            </label>
            <input
              type="email"
              value={authorEmail}
              onChange={(e) => setAuthorEmail(e.target.value)}
              required
              className="w-full text-xs p-2.5 border border-rm-border rounded focus:outline-none focus:ring-1 focus:ring-rm-red"
            />
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-xs font-semibold text-rm-ink mb-1">
            {lang === 'hi' ? 'टिप्पणी' : 'Comment'} *
          </label>
          <textarea
            rows="4"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={t('article.commentPlaceholder')}
            required
            className="w-full text-xs p-2.5 border border-rm-border rounded focus:outline-none focus:ring-1 focus:ring-rm-red"
          ></textarea>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="flex items-center gap-2 px-5 py-2.5 bg-rm-ink hover:bg-rm-red text-white text-xs font-bold rounded transition-colors disabled:opacity-60"
        >
          <Send size={13} />
          <span>{submitting ? '...' : t('article.submitComment')}</span>
        </button>
      </form>

      {/* Comments List */}
      {comments.length > 0 ? (
        <div className="space-y-4">
          {comments.map((c) => (
            <div key={c._id} className="bg-white border border-rm-border p-4 rounded">
              <div className="flex items-center justify-between text-xs text-rm-muted mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-rm-bg border border-rm-border flex items-center justify-center text-rm-ink font-bold text-[10px]">
                    {c.authorName ? c.authorName.charAt(0).toUpperCase() : 'U'}
                  </div>
                  <span className="font-bold text-rm-ink">{c.authorName}</span>
                </div>
                <span className="text-[11px]">{formatRelativeTime(c.createdAt, lang)}</span>
              </div>
              <p className="text-xs sm:text-sm text-rm-ink leading-relaxed pl-8">
                {c.content}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-xs text-rm-muted italic py-4">
          {lang === 'hi' ? 'अभी तक कोई टिप्पणी नहीं है। पहली टिप्पणी लिखें!' : 'No commentary yet. Be the first to share your perspective!'}
        </p>
      )}
    </section>
  );
};

export default CommentsSection;

