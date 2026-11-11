import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { articleService } from '../services/articleService';
import ArticleCard from '../components/article/ArticleCard';
import { Search, FileQuestion, ChevronRight } from 'lucide-react';

const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const queryParam = searchParams.get('q') || '';
  const { lang, t } = useLanguage();

  const [inputVal, setInputVal] = useState(queryParam);
  const [articles, setArticles] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!queryParam.trim()) {
      setArticles([]);
      setTotal(0);
      return;
    }

    setLoading(true);
    articleService
      .searchArticles({ q: queryParam.trim(), limit: 20, lang })
      .then((res) => {
        setArticles(res.articles || []);
        setTotal(res.total || 0);
      })
      .catch(() => {
        setArticles([]);
        setTotal(0);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [queryParam, lang]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (inputVal.trim()) {
      setSearchParams({ q: inputVal.trim() });
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in pb-16">
      <nav className="flex items-center gap-1.5 text-xs text-rm-muted mb-2">
        <Link to="/" className="hover:text-rm-ink transition-colors">
          {t('nav.home')}
        </Link>
        <ChevronRight size={12} />
        <span className="font-bold text-rm-ink uppercase tracking-wide">
          {t('search.title')}
        </span>
      </nav>

      {/* Search Input Bar */}
      <div className="bg-white border border-rm-border p-6 shadow-sm">
        <h1 className="text-2xl font-serif font-black text-rm-ink mb-4">
          {t('search.title')}
        </h1>
        <form onSubmit={handleSearchSubmit} className="flex gap-2">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3.5 top-3.5 text-rm-muted" />
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder={t('search.placeholder')}
              className="w-full pl-10 pr-4 py-2.5 text-sm border border-rm-border rounded focus:outline-none focus:ring-1 focus:ring-rm-red"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-2.5 bg-rm-red hover:bg-rm-red-dark text-white text-xs font-bold uppercase tracking-wider rounded transition-colors"
          >
            {lang === 'hi' ? 'खोजें' : 'Search'}
          </button>
        </form>

        {queryParam && (
          <div className="mt-3 text-xs text-rm-muted">
            {lang === 'hi'
              ? `"${queryParam}" के लिए कुल ${total} समाचार मिले`
              : `Found ${total} reports matching "${queryParam}"`}
          </div>
        )}
      </div>

      {/* Results */}
      {loading ? (
        <div className="py-20 text-center">
          <div className="inline-block w-8 h-8 border-4 border-rm-red border-t-transparent rounded-full animate-spin"></div>
          <p className="text-xs uppercase font-bold text-rm-muted tracking-widest mt-3">
            {t('common.loading')}
          </p>
        </div>
      ) : articles.length > 0 ? (
        <div className="space-y-4">
          {articles.map((art) => (
            <div key={art._id} className="bg-white border border-rm-border p-4 rounded">
              <ArticleCard article={art} horizontal={true} showExcerpt={true} />
            </div>
          ))}
        </div>
      ) : queryParam ? (
        <div className="bg-white border border-rm-border p-12 text-center rounded">
          <FileQuestion size={40} className="mx-auto text-rm-muted opacity-40 mb-3" />
          <h3 className="font-serif font-bold text-lg text-rm-ink mb-1">
            {t('search.noResults')}
          </h3>
          <p className="text-xs text-rm-muted max-w-sm mx-auto">
            {lang === 'hi'
              ? 'कृपया शब्दों की वर्तनी जांचें या किसी अन्य संबंधित शब्द से खोजें।'
              : 'Try checking your spelling or using more general search terms.'}
          </p>
        </div>
      ) : null}
    </div>
  );
};

export default SearchPage;

