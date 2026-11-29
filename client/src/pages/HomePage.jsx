import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { articleService } from '../services/articleService';
import HeroLeadStory from '../components/article/HeroLeadStory';
import SecondaryHeroCard from '../components/article/SecondaryHeroCard';
import ArticleCard from '../components/article/ArticleCard';
import TrendingSection from '../components/article/TrendingSection';
import CategoryNewsBlock from '../components/article/CategoryNewsBlock';
import RastraManthanTV from '../components/media/RastraManthanTV';
import NewsletterSection from '../components/common/NewsletterSection';
import AdBanner from '../components/common/AdBanner';
import { Newspaper, ChevronRight, Flame } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getLocalizedArticleField } from '../utils/helpers';

const HomePage = () => {
  const { lang, t } = useLanguage();
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const fetchArticles = async () => {
      try {
        const data = await articleService.getArticles({ limit: 40 });
        if (isMounted && data.articles) {
          setArticles(data.articles);
        }
      } catch (err) {
        console.error('Error fetching homepage articles:', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchArticles();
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

  // Segment articles for editorial hierarchy
  const leadStory = articles.find((a) => a.isLeadStory) || articles[0];
  const secondaryStories = articles
    .filter((a) => a._id !== leadStory?._id)
    .slice(0, 2);

  // Group by categories
  const nationalArticles = articles.filter(
    (a) => a.category?.slug === 'national' || a.category?.slug === 'politics'
  );
  const upArticles = articles.filter((a) => a.category?.slug === 'uttar-pradesh');
  const techArticles = articles.filter(
    (a) => a.category?.slug === 'technology' || a.category?.slug === 'science'
  );
  const businessArticles = articles.filter((a) => a.category?.slug === 'business');
  const internationalArticles = articles.filter((a) => a.category?.slug === 'international');
  const opinionArticles = articles.filter((a) => a.category?.slug === 'opinion');

  return (
    <div className="space-y-8 animate-fade-in">
      {/* 1. HERO SECTION: Lead Dominant Story + Secondary Stories */}
      <section className="newspaper-border-b pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Lead Dominant Story (8 cols on large screens) */}
          <div className="lg:col-span-8">
            <HeroLeadStory article={leadStory} />
          </div>

          {/* Secondary Hero Stories (4 cols on large screens) */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            {secondaryStories.map((sec) => (
              <SecondaryHeroCard key={sec._id} article={sec} />
            ))}
          </div>
        </div>
      </section>

      {/* 2. MID SECTION: Latest News Feed + Trending Sidebar */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left 8 Cols: Latest News Feed */}
        <div className="lg:col-span-8">
          <div className="flex items-center justify-between pb-2 mb-4 border-b-2 border-rm-ink">
            <h3 className="text-xl sm:text-2xl font-serif font-black text-rm-ink tracking-tight flex items-center gap-2">
              <Newspaper size={20} className="text-rm-red" />
              <span>{t('sections.latestNews')}</span>
            </h3>
            <span className="text-xs text-rm-muted font-medium">
              {articles.length} {lang === 'hi' ? 'ताज़ा रिपोर्ट' : 'reports'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {articles.slice(3, 9).map((art) => (
              <ArticleCard key={art._id} article={art} showExcerpt={true} />
            ))}
          </div>
        </div>

        {/* Right 4 Cols: Trending Stories + Sidebar Ad */}
        <div className="lg:col-span-4 space-y-6">
          <TrendingSection />
          <AdBanner placement="sidebar" />
        </div>
      </section>

      {/* 3. HOME BANNER ADVERTISEMENT */}
      <AdBanner placement="home_banner" />

      {/* 4. RASTRAMANTHAN TV: Integrated YouTube News & Video Experience */}
      <RastraManthanTV />

      {/* 5. DEDICATED CATEGORY SECTIONS */}
      {nationalArticles.length > 0 && (
        <CategoryNewsBlock
          title={lang === 'hi' ? 'राष्ट्रीय एवं राजनीतिक मंथन' : 'National & Political Discourse'}
          slug="national"
          articles={nationalArticles}
        />
      )}

      {upArticles.length > 0 && (
        <CategoryNewsBlock
          title={lang === 'hi' ? 'उत्तर प्रदेश: जमीनी हकीकत और विकास' : 'Uttar Pradesh: Ground Realities & Policy'}
          slug="uttar-pradesh"
          articles={upArticles}
        />
      )}

      {techArticles.length > 0 && (
        <CategoryNewsBlock
          title={lang === 'hi' ? 'प्रौद्योगिकी, विज्ञान एवं नवाचार' : 'Technology, Space & Innovation'}
          slug="technology"
          articles={techArticles}
        />
      )}

      {businessArticles.length > 0 && (
        <CategoryNewsBlock
          title={lang === 'hi' ? 'अर्थव्यवस्था, व्यापार एवं बाज़ार' : 'Economy, Markets & Finance'}
          slug="business"
          articles={businessArticles}
        />
      )}

      {internationalArticles.length > 0 && (
        <CategoryNewsBlock
          title={lang === 'hi' ? 'अंतरराष्ट्रीय एवं वैश्विक मामले' : 'International & Global Affairs'}
          slug="international"
          articles={internationalArticles}
          aside={<AdBanner placement="footer" className="my-0" />}
        />
      )}

      {/* 6. OPINION & EDITORIAL SECTION */}
      {opinionArticles.length > 0 && (
        <section className="bg-white border-y-2 border-rm-ink p-6 my-10">
          <div className="flex items-center justify-between pb-3 mb-6 border-b border-rm-border">
            <div>
              <h3 className="text-xl sm:text-2xl font-serif font-black text-rm-ink">
                {t('sections.editorialOpinion')}
              </h3>
              <p className="text-xs text-rm-muted mt-0.5">
                {lang === 'hi' ? 'राष्ट्र मंथन के प्रबुद्ध स्तंभकारों की स्वतंत्र दृष्टि' : 'Independent Perspectives from Leading Commentators'}
              </p>
            </div>
            <Link
              to="/opinion"
              className="text-xs font-bold text-rm-red hover:underline uppercase tracking-wider flex items-center gap-1"
            >
              <span>{t('sections.viewAll')}</span>
              <ChevronRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {opinionArticles.slice(0, 3).map((art) => {
              const title = getLocalizedArticleField(art.translations, lang, 'title') || art.slug;
              const authorName = lang === 'hi'
                ? (art.author?.name?.hi || art.author?.name?.en)
                : (art.author?.name?.en || art.author?.name?.hi);
              const designation = lang === 'hi'
                ? (art.author?.designation?.hi || art.author?.designation?.en)
                : (art.author?.designation?.en || art.author?.designation?.hi);

              return (
                <div key={art._id} className="border-l-2 border-rm-red pl-4 py-1">
                  <div className="flex items-center gap-3 mb-2">
                    {art.author?.avatar && (
                      <img
                        src={art.author.avatar}
                        alt=""
                        className="w-10 h-10 rounded-full object-cover border border-rm-border"
                      />
                    )}
                    <div>
                      <h4 className="text-xs font-bold text-rm-ink">{authorName}</h4>
                      <p className="text-[10px] text-rm-muted">{designation}</p>
                    </div>
                  </div>
                  <Link to={`/news/${art.slug}`}>
                    <h5 className="font-serif font-bold text-sm sm:text-base text-rm-ink hover:text-rm-red transition-colors line-clamp-2 leading-snug">
                      {title}
                    </h5>
                  </Link>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 7. NEWSLETTER SUBSCRIPTION */}
      <NewsletterSection />
    </div>
  );
};

export default HomePage;

