import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { adService } from '../../services/adService';
import { handleArticleImageError, resolveMediaUrl } from '../../utils/helpers';

const PLACEMENT_CLASSES = {
  header_top: 'w-full max-w-[728px] max-h-[110px]',
  home_banner: 'w-full max-w-[970px] max-h-[180px]',
  in_article: 'w-full max-w-[900px] max-h-[180px]',
  sidebar: 'w-full max-w-[360px] max-h-[300px]',
  footer: 'w-full max-w-[420px] max-h-[260px]',
};

const localizeDualText = (value = '', lang = 'hi') => {
  if (!value || typeof value !== 'string') return '';
  if (!value.includes(' / ')) return value;
  const [hiPart, enPart] = value.split(' / ');
  return lang === 'hi' ? (hiPart || enPart).trim() : (enPart || hiPart).trim();
};

const AdBanner = ({ placement = 'header_top', className = '' }) => {
  const { lang, t } = useLanguage();
  const [ad, setAd] = useState(null);

  useEffect(() => {
    let isMounted = true;
    const fetchAd = async () => {
      try {
        const data = await adService.getAdsByPlacement(placement);
        if (isMounted && data.ads && data.ads.length > 0) {
          setAd(data.ads[0]);
        }
      } catch (err) {}
    };
    fetchAd();
    return () => {
      isMounted = false;
    };
  }, [placement]);

  if (!ad) return null;

  const localizedTitle = localizeDualText(ad.title, lang);
  const localizedSponsor = localizeDualText(ad.sponsorName, lang);

  const handleClick = () => {
    if (ad._id) {
      adService.recordClick(ad._id).catch(() => {});
    }
  };

  return (
    <aside
      className={`ad-unit my-4 mx-auto text-center ${className}`}
      aria-label={t('common.advertisement')}
    >
      <div className="text-[10px] uppercase font-semibold text-rm-muted tracking-widest mb-1">
        {t('common.advertisement')}
      </div>
      <a
        href={ad.destinationUrl}
        target="_blank"
        rel="noopener noreferrer sponsored"
        onClick={handleClick}
        className="inline-block overflow-hidden border border-rm-border hover:opacity-95 transition-opacity bg-white relative group"
      >
        <img
          src={resolveMediaUrl(ad.imageUrl)}
          alt={localizedTitle || t('common.advertisement')}
          onError={handleArticleImageError}
          className={`${PLACEMENT_CLASSES[placement] || 'max-w-full h-auto'} object-cover`}
          loading="lazy"
        />
        {localizedTitle && (
          <div className="bg-rm-ink/85 text-white px-3 py-1.5 text-left text-xs font-medium truncate">
            {localizedTitle}
          </div>
        )}
      </a>
      {localizedSponsor && (
        <div className="text-[10px] text-rm-muted mt-0.5">
          {lang === 'hi' ? 'प्रायोजक: ' : 'Sponsored by: '}{localizedSponsor}
        </div>
      )}
    </aside>
  );
};

export default AdBanner;

