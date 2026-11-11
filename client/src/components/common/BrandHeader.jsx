import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { Search, PlayCircle, Radio, Newspaper } from 'lucide-react';

const BrandHeader = ({ onOpenSearch }) => {
  const { lang, t } = useLanguage();

  return (
    <header className="bg-white border-b-2 border-rm-ink pt-4 pb-3 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left Side: Edition Details & Live indicator */}
        <div className="hidden md:flex flex-col text-xs text-rm-muted order-2 md:order-1 w-1/4">
          <div className="flex items-center gap-1.5 text-rm-ink font-semibold">
            <Radio size={14} className="text-rm-red animate-pulse" />
            <span>{lang === 'hi' ? 'डिजिटल न्यूज़ नेटवर्क' : 'Digital News Network'}</span>
          </div>
          <p className="text-[11px] text-rm-muted mt-0.5">
            {lang === 'hi' ? 'सत्यमेव जयते • निष्पक्ष पत्रकारिता' : 'Unbiased • Authoritative • Independent'}
          </p>
          <div className="mt-2 text-[11px]">
            <span className="font-serif italic text-rm-ink">Vol. IV, No. 284</span>
          </div>
        </div>

        {/* Center: Masthead Typographic Logo & Taglines */}
        <div className="text-center order-1 md:order-2 flex-1">
          <Link to="/" className="inline-block group focus:outline-none">
            {/* Bilingual Masthead Identity */}
            <div className="flex flex-col items-center">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-rm-red font-sans">
                {lang === 'hi' ? 'भारत का स्वतंत्र डिजिटल समाचार मंच' : 'Independent Indian Digital News Publication'}
              </span>
              
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-rm-ink tracking-tight font-serif mt-1 leading-none group-hover:text-rm-red transition-colors">
                राष्ट्र मंथन
              </h1>
              
              <div className="flex items-center justify-center gap-3 w-full my-1.5">
                <span className="h-[1px] bg-rm-border flex-1 max-w-[80px]"></span>
                <span className="text-xs sm:text-sm font-serif italic text-rm-muted uppercase tracking-widest">
                  RASTRAMANTHAN
                </span>
                <span className="h-[1px] bg-rm-border flex-1 max-w-[80px]"></span>
              </div>

              <p className="text-xs sm:text-sm font-medium text-rm-ink tracking-wide">
                {lang === 'hi' ? 'देश की बात, निष्पक्ष अंदाज़।' : 'News That Matters. Perspectives That Count.'}
              </p>
            </div>
          </Link>
        </div>

        {/* Right Side: Search & YouTube Channel CTA */}
        <div className="flex items-center justify-end gap-3 order-3 w-full md:w-1/4">
          <button
            onClick={onOpenSearch}
            className="flex items-center gap-2 px-3 py-1.5 text-xs text-rm-muted bg-rm-bg hover:bg-rm-border-light border border-rm-border rounded transition-colors focus:outline-none focus:ring-1 focus:ring-rm-red"
            title="Search news"
          >
            <Search size={14} className="text-rm-ink" />
            <span className="hidden sm:inline">{lang === 'hi' ? 'खोजें...' : 'Search...'}</span>
          </button>

          <Link
            to="/videos"
            className="flex items-center gap-1.5 px-3 py-1.5 bg-rm-red hover:bg-rm-red-dark text-white rounded text-xs font-semibold shadow-sm transition-all group"
          >
            <PlayCircle size={15} className="group-hover:scale-110 transition-transform" />
            <span>{lang === 'hi' ? 'राष्ट्र मंथन टीवी' : 'RastraManthan TV'}</span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default BrandHeader;

