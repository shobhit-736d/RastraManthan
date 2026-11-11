import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { formatRelativeTime } from '../../utils/dateFormatter';
import { Clock, User } from 'lucide-react';

const HeroLeadStory = ({ article }) => {
  const { lang, t } = useLanguage();
  if (!article) return null;

  const title = lang === 'hi' ? article.translations?.hi?.title : article.translations?.en?.title;
  const subtitle = lang === 'hi' ? article.translations?.hi?.subtitle : article.translations?.en?.subtitle;
  const excerpt = lang === 'hi' ? article.translations?.hi?.excerpt : article.translations?.en?.excerpt;
  const catName = lang === 'hi' ? article.category?.name?.hi : article.category?.name?.en;
  const authorName = lang === 'hi' ? article.author?.name?.hi : article.author?.name?.en;
  const timeAgo = formatRelativeTime(article.publishedAt, lang);

  return (
    <article className="bg-white border border-rm-border p-4 sm:p-6 shadow-sm hover:border-rm-ink/30 transition-all group">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left / Top: Hero Image */}
        <div className="lg:col-span-7 overflow-hidden relative">
          <Link to={`/news/${article.slug}`} className="block overflow-hidden relative">
            <img
              src={article.featuredImage || 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&w=1200&q=80'}
              alt={title || ''}
              className="w-full h-72 sm:h-96 object-cover transform group-hover:scale-[1.02] transition-transform duration-500 ease-out"
              loading="eager"
            />
            {/* Category tag overlay on image */}
            {catName && (
              <span className="absolute top-3 left-3 bg-rm-red text-white text-xs font-bold uppercase tracking-wider px-2.5 py-1 shadow-sm">
                {catName}
              </span>
            )}
          </Link>
          {article.imageCredit && (
            <p className="text-[10px] text-rm-muted italic mt-1.5 text-right">
              {lang === 'hi' ? article.imageCredit.hi : article.imageCredit.en}
            </p>
          )}
        </div>

        {/* Right: Dominant Headline, Subtitle, Excerpt & Metadata */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          <div className="flex items-center gap-2 text-xs text-rm-muted mb-2 font-medium">
            <span className="text-rm-red font-bold uppercase tracking-wide">
              {lang === 'hi' ? 'विशेष संपादकीय पड़ताल' : 'Lead Investigation'}
            </span>
            <span>•</span>
            <div className="flex items-center gap-1">
              <Clock size={12} />
              <span>{timeAgo}</span>
            </div>
          </div>

          <Link to={`/news/${article.slug}`}>
            <h2 className="text-2xl sm:text-3xl lg:text-3xl xl:text-4xl font-serif font-black text-rm-ink group-hover:text-rm-red transition-colors leading-[1.2] mb-3">
              {title}
            </h2>
          </Link>

          {subtitle && (
            <h3 className="text-sm sm:text-base font-serif italic text-rm-ink/80 mb-3 border-l-2 border-rm-red pl-3 leading-snug">
              {subtitle}
            </h3>
          )}

          {excerpt && (
            <p className="text-xs sm:text-sm text-rm-muted leading-relaxed line-clamp-3 mb-4">
              {excerpt}
            </p>
          )}

          {/* Author Byline */}
          <div className="pt-3 border-t border-rm-border flex items-center justify-between text-xs text-rm-muted">
            <div className="flex items-center gap-2">
              {article.author?.avatar ? (
                <img
                  src={article.author.avatar}
                  alt={authorName || ''}
                  className="w-7 h-7 rounded-full object-cover border border-rm-border"
                />
              ) : (
                <div className="w-7 h-7 rounded-full bg-rm-border flex items-center justify-center text-rm-ink">
                  <User size={13} />
                </div>
              )}
              <span className="font-semibold text-rm-ink">{authorName}</span>
            </div>

            <span className="text-[11px] text-rm-muted">
              {article.readTimeMinutes || 4} {t('article.minRead')}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
};

export default HeroLeadStory;

