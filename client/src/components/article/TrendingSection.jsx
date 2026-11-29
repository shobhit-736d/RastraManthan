import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { articleService } from '../../services/articleService';
import { Flame, TrendingUp } from 'lucide-react';
import { getLocalizedArticleField } from '../../utils/helpers';

const TrendingSection = () => {
  const { lang, t } = useLanguage();
  const [trending, setTrending] = useState([]);

  useEffect(() => {
    let isMounted = true;
    const fetchTrending = async () => {
      try {
        const data = await articleService.getTrendingArticles(5);
        if (isMounted && data.articles) {
          setTrending(data.articles);
        }
      } catch (e) {}
    };
    fetchTrending();
    return () => {
      isMounted = false;
    };
  }, []);

  if (!trending || trending.length === 0) return null;

  return (
    <div className="bg-white border border-rm-border p-4 shadow-sm">
      {/* Header with Flame icon */}
      <div className="flex items-center gap-2 pb-3 mb-3 border-b-2 border-rm-ink">
        <TrendingUp size={18} className="text-rm-red" />
        <h3 className="text-base font-serif font-black uppercase tracking-wider text-rm-ink">
          {t('sections.trending')}
        </h3>
      </div>

      <ol className="divide-y divide-rm-border">
        {trending.map((art, index) => {
          const title = getLocalizedArticleField(art.translations, lang, 'title') || art.slug;
          const catName = lang === 'hi'
            ? (art.category?.name?.hi || art.category?.name?.en)
            : (art.category?.name?.en || art.category?.name?.hi);

          return (
            <li key={art._id} className="py-3 flex items-start gap-3 group">
              {/* Number ranking badge */}
              <span className="font-serif font-bold text-2xl text-rm-muted group-hover:text-rm-red transition-colors w-6 text-center shrink-0">
                {index + 1}
              </span>

              <div className="flex-1 min-w-0">
                {catName && (
                  <span className="text-[10px] font-bold uppercase tracking-wider text-rm-red block mb-0.5">
                    {catName}
                  </span>
                )}
                <Link to={`/news/${art.slug}`}>
                  <h4 className="font-serif font-bold text-xs sm:text-sm text-rm-ink group-hover:text-rm-red transition-colors line-clamp-2 leading-snug">
                    {title}
                  </h4>
                </Link>
                {art.viewsCount > 0 && (
                  <span className="text-[10px] text-rm-muted mt-1 block">
                    {art.viewsCount.toLocaleString()} {lang === 'hi' ? 'पाठक' : 'readers'}
                  </span>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
};

export default TrendingSection;

