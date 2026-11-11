import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { articleService } from '../../services/articleService';
import ArticleCard from './ArticleCard';

const RelatedArticles = ({ articleId }) => {
  const { t } = useLanguage();
  const [related, setRelated] = useState([]);

  useEffect(() => {
    let isMounted = true;
    if (articleId) {
      articleService.getRelatedArticles(articleId).then((res) => {
        if (isMounted && res.articles) {
          setRelated(res.articles);
        }
      }).catch(() => {});
    }
    return () => {
      isMounted = false;
    };
  }, [articleId]);

  if (!related || related.length === 0) return null;

  return (
    <div className="my-10 pt-8 border-t-2 border-rm-ink">
      <h3 className="text-xl sm:text-2xl font-serif font-black text-rm-ink mb-6">
        {t('sections.relatedStories')}
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {related.map((art) => (
          <ArticleCard key={art._id} article={art} showExcerpt={false} />
        ))}
      </div>
    </div>
  );
};

export default RelatedArticles;

