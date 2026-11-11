import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { videoService } from '../services/videoService';
import { PlayCircle, Youtube, Clock, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const VideosPage = () => {
  const { lang, t } = useLanguage();
  const [videos, setVideos] = useState([]);
  const [activeVideo, setActiveVideo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    videoService
      .getVideos({ limit: 20 })
      .then((res) => {
        if (isMounted) {
          setVideos(res.videos || []);
          setActiveVideo(res.featured || res.videos?.[0] || null);
        }
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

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

  const activeTitle = lang === 'hi' ? activeVideo?.title?.hi : activeVideo?.title?.en;
  const activeDesc = lang === 'hi' ? activeVideo?.description?.hi : activeVideo?.description?.en;

  return (
    <div className="space-y-8 animate-fade-in pb-16">
      <nav className="flex items-center gap-1.5 text-xs text-rm-muted mb-2">
        <Link to="/" className="hover:text-rm-ink transition-colors">
          {t('nav.home')}
        </Link>
        <ChevronRight size={12} />
        <span className="font-bold text-rm-ink uppercase tracking-wide">
          {t('sections.rastramanthanTV')}
        </span>
      </nav>

      {/* Hero Video Stage */}
      {activeVideo && (
        <div className="bg-rm-ink text-white p-4 sm:p-6 rounded-lg shadow-xl border-t-4 border-rm-red">
          <div className="aspect-video w-full rounded overflow-hidden bg-black mb-4">
            <iframe
              src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=0&rel=0`}
              title={activeTitle || 'RastraManthan TV'}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>

          <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] bg-rm-red text-white font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                  {activeVideo.playlist || 'Prime Broadcast'}
                </span>
                <span className="text-xs text-[#888C94]">• {activeVideo.duration || '20 min'}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-white mb-2 leading-snug">
                {activeTitle}
              </h2>
              {activeDesc && (
                <p className="text-xs sm:text-sm text-[#A5A9B0] max-w-3xl leading-relaxed">
                  {activeDesc}
                </p>
              )}
            </div>

            <a
              href="https://youtube.com/@rastramanthan"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded shadow transition-colors shrink-0"
            >
              <Youtube size={16} />
              <span>{t('tv.subscribeChannel')}</span>
            </a>
          </div>
        </div>
      )}

      {/* Video Gallery Grid */}
      <div>
        <h3 className="text-xl font-serif font-black text-rm-ink mb-4 pb-2 border-b-2 border-rm-ink">
          {lang === 'hi' ? 'सभी वीडियो बुलेटिन एवं परिचर्चा' : 'All Video Bulletins & Dispatches'}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((vid) => {
            const vidTitle = lang === 'hi' ? vid.title?.hi : vid.title?.en;
            return (
              <div
                key={vid._id}
                onClick={() => {
                  setActiveVideo(vid);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-white border border-rm-border p-3 rounded group cursor-pointer hover:border-rm-red transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-video w-full rounded overflow-hidden bg-black mb-2.5">
                    <img
                      src={vid.thumbnail || `https://img.youtube.com/vi/${vid.youtubeId}/hqdefault.jpg`}
                      alt=""
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/10 transition-colors">
                      <PlayCircle size={36} className="text-white opacity-90 group-hover:scale-110 transition-transform" />
                    </div>
                    {vid.duration && (
                      <span className="absolute bottom-2 right-2 bg-black/80 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                        {vid.duration}
                      </span>
                    )}
                  </div>

                  <span className="text-[10px] font-bold uppercase tracking-wider text-rm-red block mb-1">
                    {vid.playlist || 'Prime Broadcast'}
                  </span>

                  <h4 className="font-serif font-bold text-sm sm:text-base text-rm-ink group-hover:text-rm-red transition-colors line-clamp-2 leading-snug">
                    {vidTitle}
                  </h4>
                </div>

                <div className="mt-3 pt-2 border-t border-rm-border text-[11px] text-rm-muted flex items-center justify-between">
                  <span>{lang === 'hi' ? 'राष्ट्र मंथन टीवी' : 'RastraManthan TV'}</span>
                  <span className="text-rm-red font-semibold">{t('tv.watchNow')}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default VideosPage;

