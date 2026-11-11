import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { formatRelativeTime } from '../../utils/dateFormatter';
import { Clock } from 'lucide-react';

const ArticleCard = ({ article, horizontal = false, showExcerpt = true }) => {
  const { lang } = useLanguage();
  if (!article) return null;

  const title = lang === 'hi' ? article.translations?.hi?.title : article.translations?.en?.title;
  const excerpt = lang === 'hi' ? article.translations?.hi?.excerpt : article.translations?.en?.excerpt;
  const catName = lang === 'hi' ? article.category?.name?.hi : article.category?.name?.en;
  const authorName = lang === 'hi' ? article.author?.name?.hi : article.author?.name?.en;
  const timeAgo = formatRelativeTime(article.publishedAt, lang);

  if (horizontal) {
    return (
      <article className="group flex gap-4 py-3 border-b border-rm-border last:border-b-0 items-start">
        {article.featuredImage && (
          <Link to={`/news/${article.slug}`} className="shrink-0 overflow-hidden w-28 sm:w-36 h-20 sm:h-24">
            <img
              src={article.featuredImage}
              alt=""
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />
          </Link>
        )}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            {catName && (
              <span className="text-[10px] font-bold text-rm-red uppercase tracking-wider">
                {catName}
              </span>
            )}
            <span className="text-[10px] text-rm-muted">•</span>
            <span className="text-[10px] text-rm-muted flex items-center gap-1">
              <Clock size={10} />
              {timeAgo}
            </span>
          </div>
          <Link to={`/news/${article.slug}`}>
            <h4 className="font-serif font-bold text-sm sm:text-base text-rm-ink group-hover:text-rm-red transition-colors line-clamp-2 leading-snug">
              {title}
            </h4>
          </Link>
          {showExcerpt && excerpt && (
            <p className="text-xs text-rm-muted line-clamp-2 mt-1 leading-relaxed hidden sm:block">
              {excerpt}
            </p>
          )}
        </div>
      </article>
    );
  }

  return (
    <article className="bg-white border border-rm-border p-3 flex flex-col justify-between group hover:border-rm-ink/30 transition-all h-full">
      <div>
        {article.featuredImage && (
          <Link to={`/news/${article.slug}`} className="block overflow-hidden mb-2.5 relative">
            <img
              src={article.featuredImage}
              alt=""
              className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />
            {catName && (
              <span className="absolute top-2 left-2 bg-rm-ink/80 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5">
                {catName}
              </span>
            )}
          </Link>
        )}

        <div className="flex items-center gap-1.5 text-[11px] text-rm-muted mb-1">
          <Clock size={10} />
          <span>{timeAgo}</span>
        </div>

        <Link to={`/news/${article.slug}`}>
          <h4 className="font-serif font-bold text-base text-rm-ink group-hover:text-rm-red transition-colors line-clamp-2 leading-snug mb-1.5">
            {title}
          </h4>
        </Link>

        {showExcerpt && excerpt && (
          <p className="text-xs text-rm-muted line-clamp-2 leading-relaxed">
            {excerpt}
          </p>
        )}
      </div>

      <div className="pt-2 mt-3 border-t border-rm-border/60 text-[11px] text-rm-muted flex items-center justify-between">
        <span className="font-semibold text-rm-ink">{authorName}</span>
        <span>{article.readTimeMinutes || 3} min</span>
      </div>
    </article>
  );
};

export default ArticleCard;

