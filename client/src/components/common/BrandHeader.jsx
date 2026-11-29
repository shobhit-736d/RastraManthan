import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { Search, PlayCircle, Radio, Newspaper } from 'lucide-react';

const BrandHeader = ({ onOpenSearch }) => {
  const { lang, t } = useLanguage();

  return (
    <header className="bg-white border-b-2 border-rm-ink pt-4 pb-3 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 items-center gap-4">
        {/* Left Side: Edition Details & Live indicator */}
        <div className="hidden md:flex md:col-span-3 flex-col text-xs text-rm-muted min-w-0">
          <div className="flex items-center gap-1.5 text-rm-ink font-semibold">
            <Radio size={14} className="text-rm-red animate-pulse shrink-0" />
            <span className="truncate">{lang === 'hi' ? 'डिजिटल न्यूज़ नेटवर्क' : 'Digital News Network'}</span>
          </div>
          <p className="text-[11px] text-rm-muted mt-0.5 truncate">
            {lang === 'hi' ? 'सत्यमेव जयते • निष्पक्ष पत्रकारिता' : 'Unbiased • Authoritative • Independent'}
          </p>
          <div className="mt-2 text-[11px]">
            <span className="font-serif italic text-rm-ink">
              {lang === 'hi' ? 'अंक 4, संख्या 284' : 'Vol. IV, No. 284'}
            </span>
          </div>
        </div>

        {/* Center: Masthead Typographic Logo & Taglines */}
        <div className="text-center md:col-span-6 min-w-0">
          <Link to="/" className="inline-block group focus:outline-none max-w-full">
            {/* Bilingual Masthead Identity */}
            <div className="flex flex-col items-center">
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.2em] text-rm-red font-sans leading-snug">
                {lang === 'hi' ? 'भारत का स्वतंत्र डिजिटल समाचार मंच' : 'Independent Indian Digital News Publication'}
              </span>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-rm-ink tracking-tight font-serif mt-1.5 leading-tight group-hover:text-rm-red transition-colors">
                {lang === 'hi' ? 'राष्ट्र मंथन' : 'RashtraManthan'}
              </h1>

              <div className="flex items-center justify-center gap-3 w-full my-1.5">
                <span className="h-[1px] bg-rm-border flex-1 max-w-[80px]"></span>
                <span className="text-xs sm:text-sm font-serif italic text-rm-muted uppercase tracking-widest whitespace-nowrap">
                  {lang === 'hi' ? 'डिजिटल समाचार' : 'DIGITAL NEWS'}
                </span>
                <span className="h-[1px] bg-rm-border flex-1 max-w-[80px]"></span>
              </div>

              <p className="text-xs sm:text-sm font-medium text-rm-ink tracking-wide leading-snug">
                {lang === 'hi' ? 'देश की बात, निष्पक्ष अंदाज़।' : 'News That Matters. Perspectives That Count.'}
              </p>
            </div>
          </Link>
        </div>

        {/* Right Side: Search & YouTube Channel CTA */}
        <div className="flex items-center justify-center md:justify-end gap-2.5 md:col-span-3 min-w-0">
          <button
            onClick={onOpenSearch}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-rm-muted bg-rm-bg hover:bg-rm-border-light border border-rm-border rounded transition-colors focus:outline-none focus:ring-1 focus:ring-rm-red whitespace-nowrap shrink-0"
            title="Search news"
          >
            <Search size={14} className="text-rm-ink shrink-0" />
            <span className="hidden sm:inline">{lang === 'hi' ? 'खोजें...' : 'Search...'}</span>
          </button>

          <Link
            to="/videos"
            className="flex items-center gap-1.5 px-3 py-1.5 bg-rm-red hover:bg-rm-red-dark text-white rounded text-xs font-semibold shadow-sm transition-all group whitespace-nowrap shrink-0"
          >
            <PlayCircle size={15} className="group-hover:scale-110 transition-transform shrink-0" />
            <span>{lang === 'hi' ? 'राष्ट्र मंथन टीवी' : 'RastraManthan TV'}</span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default BrandHeader;

