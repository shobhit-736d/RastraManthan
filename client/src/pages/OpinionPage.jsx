import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { articleService } from '../services/articleService';
import ArticleCard from '../components/article/ArticleCard';
import { Feather, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const OpinionPage = () => {
  const { lang, t } = useLanguage();
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    articleService
      .getArticles({ category: 'opinion', limit: 15 })
      .then((res) => {
        if (isMounted) setArticles(res.articles || []);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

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

  return (
    <div className="space-y-8 animate-fade-in pb-16">
      <nav className="flex items-center gap-1.5 text-xs text-rm-muted mb-2">
        <Link to="/" className="hover:text-rm-ink transition-colors">
          {t('nav.home')}
        </Link>
        <ChevronRight size={12} />
        <span className="font-bold text-rm-ink uppercase tracking-wide">
          {t('sections.editorialOpinion')}
        </span>
      </nav>

      {/* Header */}
      <div className="bg-white border border-rm-border p-6 shadow-sm border-l-4 border-l-rm-red">
        <div className="flex items-center gap-2 text-rm-red font-bold text-xs uppercase tracking-wider mb-1">
          <Feather size={16} />
          <span>{lang === 'hi' ? 'संपादकीय विमर्श एवं वैचारिक स्तंभ' : 'Editorial Perspectives & Columns'}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-serif font-black text-rm-ink mb-2">
          {t('sections.editorialOpinion')}
        </h1>
        <p className="text-xs sm:text-sm text-rm-muted max-w-3xl leading-relaxed">
          {lang === 'hi'
            ? 'राष्ट्र मंथन का विचार मंच: जहां राष्ट्रीय नीति, न्याय, भू-राजनीति और सामाजिक सरोकारों पर देश के शीर्ष विचारकों और संपादकीय मंडल के गंभीर दृष्टिकोण प्रस्तुत किए जाते हैं।'
            : 'The analytical forum of RastraManthan: Authoritative viewpoints on constitutional governance, strategic foreign policy, macroeconomics, and public accountability.'}
        </p>
      </div>

      {/* Columnists & Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {articles.map((art) => (
              <ArticleCard key={art._id} article={art} showExcerpt={true} />
            ))}
          </div>
        </div>

        {/* Editorial Standards Box */}
        <div className="md:col-span-4 space-y-6">
          <div className="bg-rm-bg-paper border border-rm-border p-5 rounded">
            <h4 className="font-serif font-bold text-base text-rm-ink mb-2">
              {lang === 'hi' ? 'संपादकीय नीति' : 'Editorial Creed'}
            </h4>
            <p className="text-xs text-rm-muted leading-relaxed mb-4">
              {lang === 'hi'
                ? 'राष्ट्र मंथन में विचार बहुआयामी और स्वतंत्र हैं, किंतु तथ्य अपरिवर्तनीय हैं। हम किसी दल, संप्रदाय या कॉर्पोरेट दबाव से मुक्त होकर केवल राष्ट्रीय हित और जनजवाबदेही के प्रति समर्पित हैं।'
                : 'At RastraManthan, opinions remain plural and independent, but factual integrity is non-negotiable. We remain fiercely free from political or commercial bias.'}
            </p>
            <Link
              to="/editorial-policy"
              className="text-xs font-bold text-rm-red hover:underline block"
            >
              {lang === 'hi' ? 'पूरी संपादकीय संहिता पढ़ें →' : 'Read Editorial Code →'}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OpinionPage;

