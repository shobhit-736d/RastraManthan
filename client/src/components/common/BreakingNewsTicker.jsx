import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { breakingNewsService } from '../../services/breakingNewsService';
import { Zap, Pause, Play, ChevronRight } from 'lucide-react';

const BreakingNewsTicker = () => {
  const { lang, t } = useLanguage();
  const [items, setItems] = useState([]);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const fetchBreaking = async () => {
      try {
        const data = await breakingNewsService.getActiveBreakingNews();
        if (isMounted && data.breakingNews && data.breakingNews.length > 0) {
          setItems(data.breakingNews);
        }
      } catch (err) {
        // Silent fallback in dev
      }
    };

    fetchBreaking();
    const interval = setInterval(fetchBreaking, 60000); // Check for fresh breaking updates every minute
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  if (!items || items.length === 0) {
    return null; // Do not display sample or fake news if none active!
  }

  return (
    <div className="bg-white border-b border-rm-border overflow-hidden">
      <div className="max-w-7xl mx-auto flex items-center">
        {/* Red Live Breaking Badge */}
        <div className="bg-rm-red text-white px-3.5 py-2 flex items-center gap-2 shrink-0 z-10 shadow-sm">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white"></span>
          </span>
          <span className="text-xs font-bold uppercase tracking-wider font-sans whitespace-nowrap">
            {t('breakingNews')}
          </span>
        </div>

        {/* Ticker Content */}
        <div
          className="relative flex-1 overflow-hidden py-2 px-3 text-xs sm:text-sm text-rm-ink"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            className={`flex items-center gap-8 whitespace-nowrap ${
              isPaused ? '' : 'animate-ticker'
            }`}
            style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
          >
            {/* Duplicated for smooth infinite loop */}
            {[...items, ...items].map((item, idx) => {
              const headline = lang === 'hi' ? item.title.hi : item.title.en;
              const link = item.destinationArticle?.slug
                ? `/news/${item.destinationArticle.slug}`
                : item.linkUrl || '#';

              return (
                <div key={idx} className="flex items-center gap-3 shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-rm-red"></span>
                  <Link
                    to={link}
                    className="font-medium hover:text-rm-red hover:underline transition-colors"
                  >
                    {headline}
                  </Link>
                </div>
              );
            })}
          </div>
        </div>

        {/* Pause / Resume Control */}
        <div className="hidden sm:flex items-center px-3 border-l border-rm-border shrink-0 text-rm-muted">
          <button
            onClick={() => setIsPaused(!isPaused)}
            className="p-1 rounded hover:text-rm-ink"
            title={isPaused ? 'Resume Ticker' : 'Pause Ticker'}
            aria-label={isPaused ? 'Resume Ticker' : 'Pause Ticker'}
          >
            {isPaused ? <Play size={13} /> : <Pause size={13} />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BreakingNewsTicker;

