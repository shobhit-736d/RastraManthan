import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { formatCurrentDate } from '../../utils/dateFormatter';
import { Globe, Youtube, Twitter, Facebook, Instagram } from 'lucide-react';

const TopUtilityBar = () => {
  const { lang, setLanguage, t } = useLanguage();
  const currentDate = formatCurrentDate(lang);

  return (
    <div className="bg-rm-ink text-[#E6E4DF] text-xs py-1.5 px-4 border-b border-[#2A2D34]">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5">
        {/* Date & Edition */}
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="font-medium text-white tracking-wide whitespace-nowrap">{currentDate}</span>
          <span className="text-[#888C94] hidden sm:inline">|</span>
          <span className="text-[#A5A9B0] hidden sm:inline font-hindi whitespace-nowrap">
            {lang === 'hi' ? 'राष्ट्रीय संस्करण (नई दिल्ली)' : 'National Edition (New Delhi)'}
          </span>
        </div>

        {/* Utility links & Language Switcher */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0 ml-auto">
          <nav className="hidden md:flex items-center gap-2.5 text-[#A5A9B0] whitespace-nowrap">
            <Link to="/about" className="hover:text-white transition-colors">
              {t('topBar.aboutUs')}
            </Link>
            <span>•</span>
            <Link to="/contact" className="hover:text-white transition-colors">
              {t('topBar.contact')}
            </Link>
            <span>•</span>
            <Link to="/editorial-policy" className="hover:text-white transition-colors">
              {t('topBar.editorialPolicy')}
            </Link>
            <span>•</span>
            <Link to="/opinion" className="hover:text-white transition-colors">
              {t('sections.editorialOpinion')}
            </Link>
          </nav>

          {/* Social Links */}
          <div className="hidden lg:flex items-center gap-2.5 text-[#A5A9B0] pl-2 border-l border-[#2A2D34] shrink-0">
            <a
              href="https://youtube.com/@rastramanthan"
              target="_blank"
              rel="noreferrer"
              className="hover:text-red-500 transition-colors"
              title="YouTube"
            >
              <Youtube size={14} />
            </a>
            <a
              href="https://twitter.com/rastramanthan"
              target="_blank"
              rel="noreferrer"
              className="hover:text-sky-400 transition-colors"
              title="Twitter"
            >
              <Twitter size={14} />
            </a>
            <a
              href="https://facebook.com/rastramanthan"
              target="_blank"
              rel="noreferrer"
              className="hover:text-blue-500 transition-colors"
              title="Facebook"
            >
              <Facebook size={14} />
            </a>
            <a
              href="https://instagram.com/rastramanthan"
              target="_blank"
              rel="noreferrer"
              className="hover:text-pink-400 transition-colors"
              title="Instagram"
            >
              <Instagram size={14} />
            </a>
          </div>

          {/* Language Switcher */}
          <div className="flex items-center bg-[#2A2D34] rounded overflow-hidden p-0.5 border border-[#3A3D44]">
            <button
              onClick={() => setLanguage('hi')}
              className={`px-2 py-0.5 rounded text-[11px] font-medium transition-all ${
                lang === 'hi'
                  ? 'bg-rm-red text-white font-bold shadow-sm'
                  : 'text-[#C7C5BE] hover:text-white'
              }`}
            >
              हिन्दी
            </button>
            <button
              onClick={() => setLanguage('en')}
              className={`px-2 py-0.5 rounded text-[11px] font-medium transition-all ${
                lang === 'en'
                  ? 'bg-rm-red text-white font-bold shadow-sm'
                  : 'text-[#C7C5BE] hover:text-white'
              }`}
            >
              English
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopUtilityBar;

