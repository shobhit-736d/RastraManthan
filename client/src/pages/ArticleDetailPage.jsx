import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { articleService } from '../services/articleService';
import { formatArticleDate, formatRelativeTime } from '../utils/dateFormatter';
import ReadingProgress from '../components/article/ReadingProgress';
import ShareBar from '../components/article/ShareBar';
import FontSizeControls from '../components/article/FontSizeControls';
import RelatedArticles from '../components/article/RelatedArticles';
import CommentsSection from '../components/article/CommentsSection';
import AdBanner from '../components/common/AdBanner';
import { FALLBACK_EDITORIAL_IMAGE, handleArticleImageError, resolveMediaUrl } from '../utils/helpers';
import { Clock, User, AlertTriangle, ChevronRight, Languages, Eye } from 'lucide-react';

const ArticleDetailPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { lang, setLanguage, t } = useLanguage();

  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [fontSize, setFontSize] = useState('normal'); // 'small' | 'normal' | 'large'
  const [activeArticleLang, setActiveArticleLang] = useState(lang);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    articleService
      .getArticleBySlug(slug)
      .then((data) => {
        if (isMounted && data.article) {
          setArticle(data.article);

          // Record genuine view count once per visit
          articleService.recordView(data.article._id, lang).catch(() => {});
        }
      })
      .catch((err) => {
        console.error('Error fetching article:', err);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [slug]);

  // Keep active article lang in sync with global language switcher
  useEffect(() => {
    setActiveArticleLang(lang);
  }, [lang]);

  if (loading) {
    return (
      <div className="py-32 text-center">
        <div className="inline-block w-8 h-8 border-4 border-rm-red border-t-transparent rounded-full animate-spin"></div>
        <p className="text-xs uppercase font-bold text-rm-muted tracking-widest mt-3">
          {t('common.loading')}
        </p>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="py-24 text-center max-w-md mx-auto">
        <h2 className="text-2xl font-serif font-bold text-rm-ink mb-2">
          {lang === 'hi' ? 'समाचार नहीं मिला' : 'Article Not Found'}
        </h2>
        <p className="text-xs text-rm-muted mb-4">
          {lang === 'hi'
            ? 'यह समाचार हटा दिया गया है अथवा इसका लिंक परिवर्तित हो गया है।'
            : 'The requested report might have been withdrawn or relocated.'}
        </p>
        <Link
          to="/"
          className="inline-block px-4 py-2 bg-rm-red text-white text-xs font-bold rounded"
        >
          {t('common.backToHome')}
        </Link>
      </div>
    );
  }

  // Determine which translation to display
  const transHi = article.translations?.hi;
  const transEn = article.translations?.en;

  // Fallback to whichever translation has content
  let currentTrans = activeArticleLang === 'hi' ? transHi : transEn;
  if (!currentTrans?.title) {
    currentTrans = transHi?.title ? transHi : transEn;
  }

  const title = currentTrans?.title || article.slug;
  const subtitle = currentTrans?.subtitle;
  const contentHtml = currentTrans?.content || (lang === 'hi' ? '<p>सामग्री लोड हो रही है...</p>' : '<p>Loading article content...</p>');
  const catName = lang === 'hi' ? article.category?.name?.hi : article.category?.name?.en;
  const authorName = lang === 'hi' ? article.author?.name?.hi : article.author?.name?.en;
  const authorDesignation = lang === 'hi' ? article.author?.designation?.hi : article.author?.designation?.en;

  // Font size class mapping
  const fontSizeClasses = {
    small: 'text-base leading-relaxed',
    normal: 'text-lg leading-[1.85]',
    large: 'text-xl leading-[2.0]',
  };

  return (
    <article className="animate-fade-in pb-16">
      {/* 1. Top Reading Progress Indicator */}
      <ReadingProgress />

      <div className="max-w-4xl mx-auto">
        {/* 2. Breadcrumb Navigation */}
        <nav className="flex flex-wrap items-center gap-1.5 text-xs text-rm-muted mb-4 min-w-0">
          <Link to="/" className="hover:text-rm-ink transition-colors shrink-0">
            {t('nav.home')}
          </Link>
          <ChevronRight size={12} className="shrink-0" />
          {article.category && (
            <Link
              to={`/category/${article.category.slug}`}
              className="text-rm-red font-bold uppercase hover:underline shrink-0"
            >
              {catName}
            </Link>
          )}
          <ChevronRight size={12} className="shrink-0" />
          <span className="truncate max-w-full sm:max-w-md min-w-0">{title}</span>
        </nav>

        {/* 3. Language Availability Banner */}
        {transHi?.title && transEn?.title && (
          <div className="flex flex-wrap items-center justify-between gap-2 bg-rm-bg-paper border border-rm-border p-2.5 rounded mb-4 text-xs">
            <div className="flex items-center gap-2 text-rm-ink font-medium">
              <Languages size={15} className="text-rm-red shrink-0" />
              <span>
                {activeArticleLang === 'hi'
                  ? 'यह समाचार अंग्रेजी में भी उपलब्ध है:'
                  : 'This article is also available in Hindi:'}
              </span>
            </div>
            <button
              onClick={() => {
                const target = activeArticleLang === 'hi' ? 'en' : 'hi';
                setActiveArticleLang(target);
                setLanguage(target);
              }}
              className="text-xs font-bold text-rm-red hover:underline uppercase tracking-wide shrink-0"
            >
              {activeArticleLang === 'hi' ? 'Read in English' : 'हिंदी में पढ़ें'}
            </button>
          </div>
        )}

        {/* 4. Article Headline */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-black text-rm-ink tracking-tight leading-[1.18] mb-3">
          {title}
        </h1>

        {/* 5. Subheadline */}
        {subtitle && (
          <h2 className="text-base sm:text-xl font-serif italic text-rm-ink/80 border-l-4 border-rm-red pl-4 py-0.5 mb-5 leading-snug">
            {subtitle}
          </h2>
        )}

        {/* 6. Byline & Metadata Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-3 border-y border-rm-border mb-6 text-xs text-rm-muted">
          {/* Author Byline */}
          <div className="flex items-center gap-3">
            {article.author?.avatar ? (
              <img
                src={article.author.avatar}
                alt={authorName || ''}
                className="w-10 h-10 rounded-full object-cover border border-rm-border"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-rm-border flex items-center justify-center text-rm-ink">
                <User size={18} />
              </div>
            )}
            <div>
              <div className="font-bold text-rm-ink text-sm">
                <Link to={`/author/${article.author?.slug}`} className="hover:text-rm-red">
                  {authorName}
                </Link>
              </div>
              <div className="text-[11px] text-rm-muted">{authorDesignation}</div>
            </div>
          </div>

          {/* Published Time, Read Time & Font Controls */}
          <div className="flex items-center gap-4">
            <div className="flex flex-col text-right">
              <span className="font-medium text-rm-ink">
                {formatArticleDate(article.publishedAt, activeArticleLang)}
              </span>
              <span className="text-[11px] text-rm-muted">
                {article.readTimeMinutes || 4} {t('article.minRead')} • {article.viewsCount || 1} {lang === 'hi' ? 'व्यूज' : 'views'}
              </span>
            </div>
            <FontSizeControls fontSize={fontSize} onChange={setFontSize} />
          </div>
        </div>

        {/* 7. Share Bar */}
        <ShareBar title={title} />

        {/* 8. Featured Photography & Caption */}
        <figure className="my-6">
          <img
            src={resolveMediaUrl(article.featuredImage, FALLBACK_EDITORIAL_IMAGE)}
            alt={title || ''}
            onError={handleArticleImageError}
            className="w-full h-auto max-h-[500px] object-cover rounded border border-rm-border"
            loading="eager"
          />
          {(article.imageCaption || article.imageCredit) && (
            <figcaption className="text-xs text-rm-muted mt-2 flex flex-wrap justify-between gap-2 border-b border-rm-border pb-2">
              <span>
                {activeArticleLang === 'hi'
                  ? (article.imageCaption?.hi || article.imageCaption?.en)
                  : (article.imageCaption?.en || article.imageCaption?.hi)}
              </span>
              <span className="italic font-medium">
                {activeArticleLang === 'hi'
                  ? (article.imageCredit?.hi || article.imageCredit?.en)
                  : (article.imageCredit?.en || article.imageCredit?.hi)}
              </span>
            </figcaption>
          )}
        </figure>

        {/* 9. Correction / Update Notice (if editor made material change) */}
        {article.correctionNotice?.hasCorrection && (
          <div className="my-6 p-4 bg-amber-50 border-l-4 border-amber-600 rounded text-xs text-amber-950 flex items-start gap-3">
            <AlertTriangle size={18} className="text-amber-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold uppercase tracking-wider block mb-1">
                {t('article.correctionNotice')} ({formatArticleDate(article.correctionNotice.updatedAt, activeArticleLang)})
              </span>
              <p>
                {activeArticleLang === 'hi'
                  ? article.correctionNotice.text?.hi
                  : article.correctionNotice.text?.en}
              </p>
            </div>
          </div>
        )}

        {/* 10. Article Rich Text Body */}
        <div
          className={`editorial-content ${fontSizeClasses[fontSize]} mt-6`}
          dangerouslySetInnerHTML={{ __html: contentHtml }}
        />

        {/* Embedded YouTube video if present in article */}
        {article.youtubeVideoId && (
          <div className="my-8 aspect-video w-full rounded overflow-hidden border border-rm-border shadow-md">
            <iframe
              src={`https://www.youtube.com/embed/${article.youtubeVideoId}?rel=0`}
              title="YouTube video"
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        )}

        {/* 11. Article Tags */}
        {article.tags && article.tags.length > 0 && (
          <div className="my-6 pt-4 border-t border-rm-border">
            <span className="text-xs font-bold uppercase tracking-wider text-rm-muted mr-2">
              {lang === 'hi' ? 'संबंधित टैग्स:' : 'Tags:'}
            </span>
            <div className="inline-flex flex-wrap gap-2 mt-1">
              {article.tags.map((tag) => (
                <Link
                  key={tag}
                  to={`/search?q=${encodeURIComponent(tag)}`}
                  className="px-2.5 py-1 bg-white hover:bg-rm-red hover:text-white border border-rm-border rounded text-xs text-rm-ink transition-colors"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* 12. Bottom Share Bar */}
        <ShareBar title={title} className="mt-8" />

        {/* 13. In-Article Advertisement */}
        <AdBanner placement="in_article" />

        {/* 14. Related Stories */}
        <RelatedArticles articleId={article._id} />

        {/* 15. Reader Comments Section */}
        <CommentsSection articleId={article._id} />
      </div>
    </article>
  );
};

export default ArticleDetailPage;

