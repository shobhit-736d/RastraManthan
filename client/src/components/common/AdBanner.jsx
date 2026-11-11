import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { adService } from '../../services/adService';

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

  const handleClick = () => {
    if (ad._id) {
      adService.recordClick(ad._id).catch(() => {});
    }
  };

  return (
    <aside
      className={`ad-unit my-4 mx-auto text-center ${className}`}
      aria-label="Advertisement"
    >
      <div className="text-[10px] uppercase font-semibold text-rm-muted tracking-widest mb-1">
        {t('common.advertisement')}
      </div>
      <a
        href={ad.destinationUrl}
        target="_blank"
        rel="noopener noreferrer sponsored"
        onClick={handleClick}
        className="inline-block overflow-hidden border border-rm-border hover:opacity-95 transition-opacity"
      >
        <img
          src={ad.imageUrl}
          alt={ad.title || 'Advertisement'}
          className="max-w-full h-auto object-cover"
          loading="lazy"
        />
      </a>
      {ad.sponsorName && (
        <div className="text-[10px] text-rm-muted mt-0.5">
          {lang === 'hi' ? 'प्रायोजक: ' : 'Sponsored by: '} {ad.sponsorName}
        </div>
      )}
    </aside>
  );
};

export default AdBanner;

