import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { categoryService } from '../services/categoryService';
import ArticleCard from '../components/article/ArticleCard';
import HeroLeadStory from '../components/article/HeroLeadStory';
import AdBanner from '../components/common/AdBanner';
import { ChevronRight, Newspaper } from 'lucide-react';

const CategoryPage = () => {
  const { slug } = useParams();
  const { lang, t } = useLanguage();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [slug]);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    categoryService
      .getCategoryArticles(slug, { page, limit: 12 })
      .then((res) => {
        if (isMounted) setData(res);
      })
      .catch((err) => {
        console.error('Error fetching category articles:', err);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [slug, page]);

  if (loading) {
    return (
      <div className="py-24 text-center">
        <div className="inline-block w-8 h-8 border-4 border-rm-red border-t-transparent rounded-full animate-spin"></div>
        <p className="text-xs uppercase font-bold text-rm-muted tracking-widest mt-3">
          {t('common.loading')}
        </p>
      </div>
    );
  }

  const category = data?.category;
  const articles = data?.articles || [];
  const catName = lang === 'hi' ? category?.name?.hi : category?.name?.en;
  const catDesc = lang === 'hi' ? category?.description?.hi : category?.description?.en;

  const leadStory = articles[0];
  const remainingArticles = articles.slice(1);

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs text-rm-muted mb-2">
        <Link to="/" className="hover:text-rm-ink transition-colors">
          {t('nav.home')}
        </Link>
        <ChevronRight size={12} />
        <span className="font-bold text-rm-ink uppercase tracking-wide">{catName}</span>
      </nav>

      {/* Category Header Banner */}
      <div className="bg-white border border-rm-border p-6 shadow-sm border-l-4 border-l-rm-red">
        <h1 className="text-3xl sm:text-4xl font-serif font-black text-rm-ink mb-2">
          {catName}
        </h1>
        {catDesc && <p className="text-sm text-rm-muted max-w-3xl leading-relaxed">{catDesc}</p>}
      </div>

      {articles.length === 0 ? (
        <div className="py-16 text-center bg-white border border-rm-border p-8 rounded">
          <Newspaper size={40} className="mx-auto text-rm-muted opacity-40 mb-3" />
          <h3 className="font-serif font-bold text-lg text-rm-ink mb-1">
            {lang === 'hi' ? 'इस श्रेणी में अभी कोई समाचार उपलब्ध नहीं है।' : 'No reports found in this section yet.'}
          </h3>
          <p className="text-xs text-rm-muted mb-4">
            {lang === 'hi'
              ? 'कृपया कुछ समय बाद पुनः देखें या मुख्य पृष्ठ पर जाएं।'
              : 'Please check back soon or browse latest headlines on the homepage.'}
          </p>
          <Link to="/" className="px-4 py-2 bg-rm-red text-white text-xs font-bold rounded">
            {t('common.backToHome')}
          </Link>
        </div>
      ) : (
        <>
          {/* Lead Category Article */}
          {leadStory && (
            <div className="mb-8">
              <HeroLeadStory article={leadStory} />
            </div>
          )}

          {/* Grid of Remaining Articles */}
          {remainingArticles.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {remainingArticles.map((art) => (
                <ArticleCard key={art._id} article={art} />
              ))}
            </div>
          )}

          {/* In-Category Ad Banner */}
          <AdBanner placement="home_banner" />

          {/* Pagination */}
          {data?.totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-8">
              <button
                disabled={page <= 1}
                onClick={() => setPage(page - 1)}
                className="px-3 py-1.5 border border-rm-border rounded text-xs font-bold disabled:opacity-40 hover:bg-white"
              >
                {lang === 'hi' ? 'पिछला पृष्ठ' : 'Previous'}
              </button>
              <span className="text-xs text-rm-muted px-2">
                {page} / {data.totalPages}
              </span>
              <button
                disabled={page >= data.totalPages}
                onClick={() => setPage(page + 1)}
                className="px-3 py-1.5 border border-rm-border rounded text-xs font-bold disabled:opacity-40 hover:bg-white"
              >
                {lang === 'hi' ? 'अगला पृष्ठ' : 'Next'}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default CategoryPage;

