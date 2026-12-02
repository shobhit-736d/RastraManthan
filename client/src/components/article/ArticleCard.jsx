import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { formatRelativeTime } from '../../utils/dateFormatter';
import {
  FALLBACK_EDITORIAL_IMAGE,
  getLocalizedArticleField,
  handleArticleImageError,
  resolveMediaUrl,
} from '../../utils/helpers';
import { Clock, ArrowRight } from 'lucide-react';

const ArticleCard = ({ article, horizontal = false, showExcerpt = true }) => {
  const { lang, t } = useLanguage();
  if (!article) return null;

  const title = getLocalizedArticleField(article.translations, lang, 'title') || article.slug;
  const excerpt = getLocalizedArticleField(article.translations, lang, 'excerpt');
  const catName = lang === 'hi'
    ? (article.category?.name?.hi || article.category?.name?.en)
    : (article.category?.name?.en || article.category?.name?.hi);
  const authorName = lang === 'hi'
    ? (article.author?.name?.hi || article.author?.name?.en)
    : (article.author?.name?.en || article.author?.name?.hi);
  const timeAgo = formatRelativeTime(article.publishedAt, lang);
  const imageSrc = resolveMediaUrl(article.featuredImage, FALLBACK_EDITORIAL_IMAGE);

  if (horizontal) {
    return (
      <article className="group flex gap-4 py-3 border-b border-rm-border last:border-b-0 items-start">
        <Link to={`/news/${article.slug}`} className="shrink-0 overflow-hidden w-28 sm:w-36 h-20 sm:h-24 bg-rm-bg">
          <img
            src={imageSrc}
            alt={title}
            onError={handleArticleImageError}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        </Link>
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
          <Link
            to={`/news/${article.slug}`}
            className="inline-flex items-center gap-1 text-[11px] font-bold text-rm-red hover:underline mt-1.5"
          >
            <span>{t('common.readMore')}</span>
            <ArrowRight size={11} />
          </Link>
        </div>
      </article>
    );
  }

  return (
    <article className="bg-white border border-rm-border p-3 flex flex-col justify-between group hover:border-rm-ink/30 transition-all h-full">
      <div>
        <Link to={`/news/${article.slug}`} className="block overflow-hidden mb-2.5 relative bg-rm-bg">
          <img
            src={imageSrc}
            alt={title}
            onError={handleArticleImageError}
            className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
          {catName && (
            <span className="absolute top-2 left-2 bg-rm-ink/80 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5">
              {catName}
            </span>
          )}
        </Link>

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

      <div className="pt-2 mt-3 border-t border-rm-border/60 text-[11px] text-rm-muted flex items-center justify-between gap-2">
        <span className="font-semibold text-rm-ink truncate">{authorName}</span>
        <Link
          to={`/news/${article.slug}`}
          className="inline-flex items-center gap-1 font-bold text-rm-red hover:underline shrink-0"
        >
          <span>{t('common.readMore')}</span>
          <ArrowRight size={11} />
        </Link>
      </div>
    </article>
  );
};

export default ArticleCard;

