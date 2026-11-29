import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import ArticleCard from './ArticleCard';
import { ChevronRight } from 'lucide-react';

const CategoryNewsBlock = ({ title, slug, articles = [], aside = null }) => {
  const { lang, t } = useLanguage();
  if (!articles || articles.length === 0) return null;

  const lead = articles[0];
  const secondaries = articles.slice(1, 4);

  return (
    <section className="my-8">
      {/* Section Header */}
      <div className="flex items-center justify-between pb-2 mb-4 border-b-2 border-rm-ink">
        <h3 className="text-xl sm:text-2xl font-serif font-black text-rm-ink tracking-tight">
          {title}
        </h3>
        <Link
          to={`/category/${slug}`}
          className="text-xs font-bold text-rm-red hover:underline flex items-center gap-1 uppercase tracking-wider shrink-0"
        >
          <span>{t('sections.viewAll')}</span>
          <ChevronRight size={14} />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Left: Lead card */}
        <div className={secondaries.length > 0 || aside ? 'md:col-span-7' : 'md:col-span-12'}>
          <ArticleCard article={lead} showExcerpt={true} />
        </div>

        {/* Right: Secondary articles and/or paired Advertisement slot */}
        {(secondaries.length > 0 || aside) && (
          <div className="md:col-span-5 flex flex-col justify-between gap-4">
            {secondaries.length > 0 && (
              <div className="divide-y divide-rm-border">
                {secondaries.map((art) => (
                  <ArticleCard key={art._id} article={art} horizontal={true} showExcerpt={false} />
                ))}
              </div>
            )}
            {aside}
          </div>
        )}
      </div>
    </section>
  );
};

export default CategoryNewsBlock;

