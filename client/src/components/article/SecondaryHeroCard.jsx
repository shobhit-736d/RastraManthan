import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { formatRelativeTime } from '../../utils/dateFormatter';
import { Clock } from 'lucide-react';

const SecondaryHeroCard = ({ article }) => {
  const { lang } = useLanguage();
  if (!article) return null;

  const title = lang === 'hi' ? article.translations?.hi?.title : article.translations?.en?.title;
  const excerpt = lang === 'hi' ? article.translations?.hi?.excerpt : article.translations?.en?.excerpt;
  const catName = lang === 'hi' ? article.category?.name?.hi : article.category?.name?.en;
  const authorName = lang === 'hi' ? article.author?.name?.hi : article.author?.name?.en;
  const timeAgo = formatRelativeTime(article.publishedAt, lang);

  return (
    <article className="bg-white border border-rm-border p-3 sm:p-4 flex flex-col justify-between group hover:border-rm-ink/30 transition-all h-full">
      <div>
        {article.featuredImage && (
          <Link to={`/news/${article.slug}`} className="block overflow-hidden mb-3 relative">
            <img
              src={article.featuredImage}
              alt={title || ''}
              className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />
            {catName && (
              <span className="absolute bottom-2 left-2 bg-rm-ink/90 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5">
                {catName}
              </span>
            )}
          </Link>
        )}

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

      <div className="pt-2 mt-3 border-t border-rm-border/60 text-[11px] text-rm-muted flex items-center justify-between">
        <span className="font-medium text-rm-ink">{authorName}</span>
        <span>{article.readTimeMinutes || 3} min</span>
      </div>
    </article>
  );
};

export default SecondaryHeroCard;

