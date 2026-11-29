import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { Menu, X, PlayCircle, Home, Sparkles } from 'lucide-react';

const PrimaryNavigation = ({ categories = [] }) => {
  const { lang, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Default core editorial categories
  const defaultNavItems = [
    { slug: 'national', labelHi: 'राष्ट्रीय', labelEn: 'National' },
    { slug: 'politics', labelHi: 'राजनीति', labelEn: 'Politics' },
    { slug: 'uttar-pradesh', labelHi: 'उत्तर प्रदेश', labelEn: 'Uttar Pradesh' },
    { slug: 'international', labelHi: 'अंतरराष्ट्रीय', labelEn: 'International' },
    { slug: 'business', labelHi: 'अर्थव्यवस्था', labelEn: 'Business' },
    { slug: 'technology', labelHi: 'प्रौद्योगिकी', labelEn: 'Technology' },
    { slug: 'opinion', labelHi: 'संपादकीय', labelEn: 'Opinion', path: '/opinion' },
    { slug: 'sports', labelHi: 'खेल', labelEn: 'Sports' },
    { slug: 'education', labelHi: 'शिक्षा', labelEn: 'Education' },
    { slug: 'health', labelHi: 'स्वास्थ्य', labelEn: 'Health' },
    { slug: 'entertainment', labelHi: 'मनोरंजन', labelEn: 'Entertainment' },
    { slug: 'videos', labelHi: 'वीडियो', labelEn: 'Videos', path: '/videos' },
  ];

  return (
    <nav className="bg-white border-b border-rm-border sticky top-0 z-40 shadow-newspaper">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        {/* Mobile menu trigger */}
        <div className="flex items-center lg:hidden py-2.5">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex items-center gap-2 text-rm-ink p-1 rounded hover:bg-rm-bg"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            <span className="text-xs font-bold uppercase tracking-wider">
              {lang === 'hi' ? 'मेन्यू' : 'Menu'}
            </span>
          </button>
        </div>

        {/* Desktop Primary Nav Bar */}
        <div className="hidden lg:flex items-center justify-between gap-3 w-full py-1">
          <ul className="flex-1 min-w-0 flex items-center gap-0.5 xl:gap-1 overflow-x-auto no-scrollbar text-[12px] xl:text-[13px] font-semibold tracking-normal whitespace-nowrap">
            {/* Home link */}
            <li className="shrink-0">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `px-2 xl:px-2.5 py-2 flex items-center gap-1.5 transition-colors border-b-2 leading-normal ${
                    isActive
                      ? 'border-rm-red text-rm-red font-bold'
                      : 'border-transparent text-rm-ink hover:text-rm-red'
                  }`
                }
              >
                <Home size={14} />
                <span>{t('nav.home')}</span>
              </NavLink>
            </li>

            {defaultNavItems.map((item) => {
              const linkPath = item.path || `/category/${item.slug}`;
              return (
                <li key={item.slug} className="shrink-0">
                  <NavLink
                    to={linkPath}
                    className={({ isActive }) =>
                      `px-2 xl:px-2.5 py-2 block transition-colors border-b-2 leading-normal ${
                        isActive
                          ? 'border-rm-red text-rm-red font-bold'
                          : 'border-transparent text-rm-ink hover:text-rm-red'
                      }`
                    }
                  >
                    {lang === 'hi' ? item.labelHi : item.labelEn}
                  </NavLink>
                </li>
              );
            })}
          </ul>

          {/* Quick Highlight: RastraManthan TV Button */}
          <Link
            to="/videos"
            className="shrink-0 whitespace-nowrap flex items-center gap-1.5 px-3 py-1 bg-rm-ink text-white rounded text-xs font-bold hover:bg-rm-red transition-colors"
          >
            <PlayCircle size={14} className="text-rm-red" />
            <span>TV</span>
          </Link>
        </div>

        {/* Mobile active indicator or title */}
        <div className="lg:hidden text-xs font-serif font-bold text-rm-ink">
          {lang === 'hi' ? 'राष्ट्र मंथन' : 'RashtraManthan'}
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-white w-4/5 max-w-sm h-full p-6 shadow-elevated overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-rm-border">
              <span className="font-serif font-bold text-lg text-rm-ink">
                {lang === 'hi' ? 'श्रेणियां एवं अनुभाग' : 'Sections & Topics'}
              </span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-1 rounded text-rm-muted hover:text-rm-ink"
              >
                <X size={20} />
              </button>
            </div>

            <ul className="divide-y divide-rm-border/60 py-2">
              <li>
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 py-3 text-sm font-semibold text-rm-ink hover:text-rm-red"
                >
                  <Home size={16} className="text-rm-red" />
                  <span>{t('nav.home')}</span>
                </Link>
              </li>

              {defaultNavItems.map((item) => (
                <li key={item.slug}>
                  <Link
                    to={item.path || `/category/${item.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between py-3 text-sm font-semibold text-rm-ink hover:text-rm-red"
                  >
                    <span>{lang === 'hi' ? item.labelHi : item.labelEn}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="pt-6 mt-4 border-t border-rm-border text-xs text-rm-muted space-y-2">
              <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="block hover:text-rm-ink">
                {t('topBar.aboutUs')}
              </Link>
              <Link to="/editorial-policy" onClick={() => setMobileMenuOpen(false)} className="block hover:text-rm-ink">
                {t('topBar.editorialPolicy')}
              </Link>
              <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="block hover:text-rm-ink">
                {t('topBar.contact')}
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default PrimaryNavigation;

