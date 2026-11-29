import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { Youtube, Twitter, Facebook, Instagram, ShieldCheck, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  const { lang, t } = useLanguage();

  return (
    <footer className="bg-rm-ink text-[#E6E4DF] border-t-4 border-rm-red pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Top Masthead In Footer */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pb-8 border-b border-[#2A2D34]">
          <div>
            <span className="text-2xl sm:text-3xl font-serif font-black text-white tracking-tight">
              {lang === 'hi' ? 'राष्ट्र मंथन' : 'RastraManthan'}
            </span>
            <p className="text-xs text-[#A5A9B0] mt-0.5">
              {lang === 'hi' ? 'देश की बात, निष्पक्ष अंदाज़।' : 'News That Matters. Perspectives That Count.'}
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <span className="text-xs text-[#A5A9B0] mr-2">
              {lang === 'hi' ? 'हमसे जुड़ें:' : 'Connect:'}
            </span>
            <a
              href="https://youtube.com/@rastramanthan"
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-full bg-[#2A2D34] hover:bg-red-600 text-white flex items-center justify-center transition-colors"
              title="YouTube"
            >
              <Youtube size={16} />
            </a>
            <a
              href="https://twitter.com/rastramanthan"
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-full bg-[#2A2D34] hover:bg-sky-500 text-white flex items-center justify-center transition-colors"
              title="Twitter"
            >
              <Twitter size={16} />
            </a>
            <a
              href="https://facebook.com/rastramanthan"
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-full bg-[#2A2D34] hover:bg-blue-600 text-white flex items-center justify-center transition-colors"
              title="Facebook"
            >
              <Facebook size={16} />
            </a>
            <a
              href="https://instagram.com/rastramanthan"
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-full bg-[#2A2D34] hover:bg-pink-600 text-white flex items-center justify-center transition-colors"
              title="Instagram"
            >
              <Instagram size={16} />
            </a>
          </div>
        </div>

        {/* 4 Column Editorial Directory */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 py-8 border-b border-[#2A2D34] text-xs">
          {/* Col 1: About */}
          <div>
            <h4 className="text-sm font-serif font-bold text-white mb-3 uppercase tracking-wider">
              {lang === 'hi' ? 'संपादकीय संकल्प' : 'Editorial Mission'}
            </h4>
            <p className="text-[#A5A9B0] leading-relaxed mb-4">
              {t('footer.aboutDesc')}
            </p>
            <div className="flex items-center gap-2 text-rm-accent font-medium">
              <ShieldCheck size={16} />
              <span>{lang === 'hi' ? 'तथ्य-सत्यापित पत्रकारिता' : 'Fact-Checked Journalism'}</span>
            </div>
          </div>

          {/* Col 2: News Sections */}
          <div>
            <h4 className="text-sm font-serif font-bold text-white mb-3 uppercase tracking-wider">
              {t('footer.categories')}
            </h4>
            <ul className="grid grid-cols-2 gap-y-2 text-[#A5A9B0]">
              <li><Link to="/category/national" className="hover:text-white transition-colors">{t('nav.national')}</Link></li>
              <li><Link to="/category/politics" className="hover:text-white transition-colors">{t('nav.politics')}</Link></li>
              <li><Link to="/category/uttar-pradesh" className="hover:text-white transition-colors">{t('nav.uttarPradesh')}</Link></li>
              <li><Link to="/category/international" className="hover:text-white transition-colors">{t('nav.international')}</Link></li>
              <li><Link to="/category/business" className="hover:text-white transition-colors">{t('nav.business')}</Link></li>
              <li><Link to="/category/technology" className="hover:text-white transition-colors">{t('nav.technology')}</Link></li>
              <li><Link to="/opinion" className="hover:text-white transition-colors">{t('nav.opinion')}</Link></li>
              <li><Link to="/category/sports" className="hover:text-white transition-colors">{t('nav.sports')}</Link></li>
              <li><Link to="/category/education" className="hover:text-white transition-colors">{t('nav.education')}</Link></li>
              <li><Link to="/videos" className="hover:text-white transition-colors">{t('nav.videos')}</Link></li>
            </ul>
          </div>

          {/* Col 3: Editorial Standards & Grievance */}
          <div>
            <h4 className="text-sm font-serif font-bold text-white mb-3 uppercase tracking-wider">
              {t('footer.legal')}
            </h4>
            <ul className="space-y-2 text-[#A5A9B0]">
              <li><Link to="/editorial-policy" className="hover:text-white transition-colors">{lang === 'hi' ? 'संपादकीय संहिता' : 'Editorial Policy'}</Link></li>
              <li><Link to="/corrections-policy" className="hover:text-white transition-colors">{t('footer.correctionsPolicy')}</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-white transition-colors">{t('footer.privacyPolicy')}</Link></li>
              <li><Link to="/terms" className="hover:text-white transition-colors">{t('footer.termsOfService')}</Link></li>
              <li><Link to="/contact#grievance" className="hover:text-white transition-colors">{t('footer.grievanceOfficer')}</Link></li>
              <li><Link to="/admin/login" className="text-rm-muted hover:text-white transition-colors">{lang === 'hi' ? 'स्टाफ लॉगिन' : 'Staff CMS'}</Link></li>
            </ul>
          </div>

          {/* Col 4: Contact & Bureau */}
          <div>
            <h4 className="text-sm font-serif font-bold text-white mb-3 uppercase tracking-wider">
              {t('footer.contactInfo')}
            </h4>
            <div className="space-y-2.5 text-[#A5A9B0]">
              <div className="flex items-start gap-2">
                <MapPin size={15} className="text-rm-red shrink-0 mt-0.5" />
                <span>{t('footer.address')}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={15} className="text-rm-red shrink-0" />
                <span>contact@rastramanthan.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={15} className="text-rm-red shrink-0" />
                <span>+91 11 2345 6789</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Disclaimer & Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#888C94] gap-2">
          <p>© {new Date().getFullYear()} {t('footer.allRightsReserved')}</p>
          <p className="font-serif italic text-rm-muted">
            {lang === 'hi' ? 'सत्य, निष्पक्षता और राष्ट्रहित' : 'Veracity, Fairness, and Public Accountability'}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

