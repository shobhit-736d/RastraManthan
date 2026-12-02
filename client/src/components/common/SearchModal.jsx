import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { articleService } from '../../services/articleService';
import { Search, X, ArrowRight, Clock, FileText } from 'lucide-react';
import { resolveMediaUrl } from '../../utils/helpers';

const SearchModal = ({ isOpen, onClose }) => {
  const { lang, t } = useLanguage();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  // Debounced live search
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const handler = setTimeout(async () => {
      setLoading(true);
      try {
        const data = await articleService.searchArticles({ q: query.trim(), limit: 5, lang });
        setResults(data.articles || []);
      } catch (e) {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 350);

    return () => clearTimeout(handler);
  }, [query, lang]);

  // Handle Escape key
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl overflow-hidden border border-rm-border">
        {/* Input Bar */}
        <form onSubmit={handleSubmit} className="flex items-center px-4 py-3.5 border-b border-rm-border">
          <Search size={20} className="text-rm-muted mr-3 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('search.placeholder')}
            autoFocus
            className="w-full text-base sm:text-lg bg-transparent text-rm-ink placeholder-rm-muted focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="p-1 text-rm-muted hover:text-rm-ink mr-2"
            >
              <X size={16} />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="text-xs uppercase font-bold text-rm-muted hover:text-rm-red px-2 py-1 rounded"
          >
            {t('common.close')}
          </button>
        </form>

        {/* Live Results Area */}
        <div className="max-h-96 overflow-y-auto p-4">
          {loading && (
            <div className="py-8 text-center text-sm text-rm-muted">
              {t('common.loading')}
            </div>
          )}

          {!loading && results.length > 0 && (
            <div className="space-y-3">
              <div className="text-xs font-semibold text-rm-muted uppercase tracking-wider">
                {t('search.resultsFor')} "{query}"
              </div>
              <ul className="divide-y divide-rm-border">
                {results.map((art) => {
                  const title = lang === 'hi' ? art.translations?.hi?.title : art.translations?.en?.title;
                  const catName = lang === 'hi' ? art.category?.name?.hi : art.category?.name?.en;

                  return (
                    <li key={art._id} className="py-2.5">
                      <Link
                        to={`/news/${art.slug}`}
                        onClick={onClose}
                        className="group flex items-start gap-3"
                      >
                        {art.featuredImage && (
                          <img
                            src={resolveMediaUrl(art.featuredImage)}
                            alt=""
                            className="w-16 h-12 object-cover rounded shrink-0 border border-rm-border"
                          />
                        )}
                        <div className="flex-1 min-w-0">
                          {catName && (
                            <span className="text-[10px] font-bold text-rm-red uppercase tracking-wide">
                              {catName}
                            </span>
                          )}
                          <h4 className="text-sm font-semibold text-rm-ink group-hover:text-rm-red line-clamp-2 transition-colors">
                            {title || art.slug}
                          </h4>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <button
                onClick={handleSubmit}
                className="w-full mt-3 py-2 text-center text-xs font-bold text-rm-red hover:underline flex items-center justify-center gap-1.5"
              >
                <span>{t('sections.viewAll')}</span>
                <ArrowRight size={14} />
              </button>
            </div>
          )}

          {!loading && query.trim() && results.length === 0 && (
            <div className="py-12 text-center text-rm-muted">
              <FileText size={32} className="mx-auto mb-2 opacity-50" />
              <p className="text-sm font-medium">{t('search.noResults')}</p>
            </div>
          )}

          {!query.trim() && (
            <div className="py-8 text-center text-xs text-rm-muted">
              <p className="font-semibold text-rm-ink mb-1">
                {lang === 'hi' ? 'लोकप्रिय खोज विषय:' : 'Trending Search Terms:'}
              </p>
              <div className="flex flex-wrap justify-center gap-2 mt-2">
                {(lang === 'hi'
                  ? ['डिजिटल भारत', 'उत्तर प्रदेश', 'अर्थव्यवस्था', 'अंतरिक्ष', 'स्वास्थ्य']
                  : ['Digital India', 'Uttar Pradesh', 'Economy', 'Space', 'Health']
                ).map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setQuery(tag)}
                    className="px-2.5 py-1 bg-rm-bg hover:bg-rm-border border border-rm-border rounded-full text-xs text-rm-ink transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchModal;

