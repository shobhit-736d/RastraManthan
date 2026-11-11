import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { newsletterService } from '../../services/newsletterService';
import { Mail, CheckCircle, AlertCircle } from 'lucide-react';

const NewsletterSection = () => {
  const { lang, t } = useLanguage();
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setMessage(null);

    if (!email || !email.includes('@')) {
      setError(lang === 'hi' ? 'कृपया एक वैध ईमेल पता दर्ज करें।' : 'Please provide a valid email address.');
      return;
    }

    if (!consent) {
      setError(
        lang === 'hi'
          ? 'कृपया सहमति बॉक्स को चेक करें।'
          : 'Please check the consent box to proceed.'
      );
      return;
    }

    setLoading(true);
    try {
      const res = await newsletterService.subscribe({
        email: email.trim(),
        languagePreference: lang === 'hi' ? 'hi' : 'en',
        consent: true,
      });

      setMessage(res.message || t('newsletter.successMsg'));
      setEmail('');
      setConsent(false);
    } catch (err) {
      const errMsg =
        err.response?.data?.message ||
        (lang === 'hi'
          ? 'सदस्यता में त्रुटि हुई। कृपया पुनः प्रयास करें।'
          : 'Failed to subscribe. Please try again.');
      setError(errMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-rm-ink text-white py-12 px-4 my-8 border-y-4 border-rm-red">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-rm-red text-white mb-3 shadow-md">
          <Mail size={22} />
        </div>

        <h3 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight mb-2">
          {t('newsletter.title')}
        </h3>

        <p className="text-sm sm:text-base text-[#D0D2D6] max-w-2xl mx-auto mb-6">
          {t('newsletter.subtitle')}
        </p>

        {message ? (
          <div className="bg-[#1C3B2B] border border-[#2E6B4A] text-[#A3E7BD] p-4 rounded-md max-w-lg mx-auto flex items-center justify-center gap-2">
            <CheckCircle size={18} />
            <span className="text-sm font-medium">{message}</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-xl mx-auto">
            <div className="flex flex-col sm:flex-row items-center gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('newsletter.placeholder')}
                className="w-full px-4 py-3 text-sm text-rm-ink bg-white rounded focus:outline-none focus:ring-2 focus:ring-rm-red"
                required
              />
              <button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto px-6 py-3 bg-rm-red hover:bg-rm-red-dark text-white rounded text-sm font-bold tracking-wide transition-colors whitespace-nowrap shadow-sm disabled:opacity-60"
              >
                {loading ? t('newsletter.subscribing') : t('newsletter.subscribeBtn')}
              </button>
            </div>

            {/* Consent checkbox */}
            <div className="flex items-start gap-2 mt-3 text-left">
              <input
                type="checkbox"
                id="newsletter-consent"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 rounded text-rm-red focus:ring-rm-red"
              />
              <label htmlFor="newsletter-consent" className="text-xs text-[#A5A9B0] cursor-pointer">
                {t('newsletter.consent')}
              </label>
            </div>

            {error && (
              <div className="mt-3 text-xs text-red-300 flex items-center gap-1.5 justify-center">
                <AlertCircle size={14} />
                <span>{error}</span>
              </div>
            )}

            <p className="text-[11px] text-[#888C94] mt-2">{t('newsletter.privacyNote')}</p>
          </form>
        )}
      </div>
    </section>
  );
};

export default NewsletterSection;

