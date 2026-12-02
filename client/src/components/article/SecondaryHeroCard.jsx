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

const SecondaryHeroCard = ({ article }) => {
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

  return (
    <article className="bg-white border border-rm-border p-3 sm:p-4 flex flex-col justify-between group hover:border-rm-ink/30 transition-all h-full">
      <div>
        <Link to={`/news/${article.slug}`} className="block overflow-hidden mb-3 relative bg-rm-bg">
          <img
            src={imageSrc}
            alt={title || ''}
            onError={handleArticleImageError}
            className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
          {catName && (
            <span className="absolute bottom-2 left-2 bg-rm-ink/90 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5">
              {catName}
            </span>
          )}
        </Link>

        <div className="flex items-center gap-1.5 text-[11px] text-rm-muted mb-1.5">
          <Clock size={11} />
          <span>{timeAgo}</span>
        </div>

        <Link to={`/news/${article.slug}`}>
          <h3 className="font-serif font-bold text-base sm:text-lg text-rm-ink group-hover:text-rm-red transition-colors leading-snug line-clamp-2 mb-2">
            {title}
          </h3>
        </Link>

        {excerpt && (
          <p className="text-xs text-rm-muted line-clamp-2 leading-relaxed">
            {excerpt}
          </p>
        )}
      </div>

      <div className="pt-2 mt-3 border-t border-rm-border/60 text-[11px] text-rm-muted flex items-center justify-between gap-2">
        <span className="font-medium text-rm-ink truncate">{authorName}</span>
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

export default SecondaryHeroCard;

