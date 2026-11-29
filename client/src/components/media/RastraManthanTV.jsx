import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { videoService } from '../../services/videoService';
import { PlayCircle, Youtube, Clock, ExternalLink } from 'lucide-react';

const RastraManthanTV = () => {
  const { lang, t } = useLanguage();
  const [featuredVideo, setFeaturedVideo] = useState(null);
  const [videoList, setVideoList] = useState([]);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const fetchVideos = async () => {
      try {
        const data = await videoService.getVideos({ limit: 4 });
        if (isMounted) {
          if (data.featured) {
            setFeaturedVideo(data.featured);
          } else if (data.videos && data.videos.length > 0) {
            setFeaturedVideo(data.videos[0]);
          }
          setVideoList(data.videos || []);
        }
      } catch (e) {}
    };
    fetchVideos();
    return () => {
      isMounted = false;
    };
  }, []);

  if (!featuredVideo && videoList.length === 0) return null;

  const currentVideo = featuredVideo || videoList[0];
  const title = lang === 'hi' ? currentVideo.title?.hi : currentVideo.title?.en;
  const description = lang === 'hi' ? currentVideo.description?.hi : currentVideo.description?.en;

  return (
    <section className="bg-rm-ink text-white py-8 px-4 sm:px-6 my-10 border-t-4 border-rm-red shadow-lg">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-6 border-b border-[#2A2D34] gap-3">
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-rm-red animate-ping"></span>
            <div>
              <h3 className="text-xl sm:text-2xl font-serif font-black tracking-tight text-white flex items-center gap-2">
                <span>{t('sections.rastramanthanTV')}</span>
                <span className="text-xs bg-rm-red font-sans font-bold px-2 py-0.5 rounded uppercase">
                  {lang === 'hi' ? 'प्रसारण' : 'Broadcast'}
                </span>
              </h3>
              <p className="text-xs text-[#A5A9B0] mt-0.5">
                {lang === 'hi' ? 'विशेष खोजी बुलेटिन और संपादकीय परिचर्चा' : 'Investigative Video Dispatches & Studio Debates'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://youtube.com/@rastramanthan"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded text-xs font-bold transition-colors shadow-sm"
            >
              <Youtube size={16} />
              <span>{t('tv.subscribeChannel')}</span>
            </a>
            <Link
              to="/videos"
              className="text-xs font-bold text-[#A5A9B0] hover:text-white uppercase tracking-wider transition-colors"
            >
              {t('tv.allEpisodes')}
            </Link>
          </div>
        </div>

        {/* Video Stage: Left Featured Player, Right Secondary Videos */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main Featured Player */}
          <div className="lg:col-span-8">
            <div className="relative aspect-video w-full bg-black rounded overflow-hidden shadow-2xl border border-[#2A2D34]">
              {isPlaying ? (
                <iframe
                  src={`https://www.youtube.com/embed/${currentVideo.youtubeId}?autoplay=1&rel=0`}
                  title={title || 'RastraManthan Video'}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              ) : (
                <div
                  onClick={() => setIsPlaying(true)}
                  className="relative w-full h-full cursor-pointer group"
                >
                  <img
                    src={currentVideo.thumbnail || `https://img.youtube.com/vi/${currentVideo.youtubeId}/hqdefault.jpg`}
                    alt={title || ''}
                    className="w-full h-full object-cover group-hover:opacity-90 transition-opacity"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-4 sm:p-6">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-12 h-12 rounded-full bg-rm-red flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
                        <PlayCircle size={28} />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-wider text-white bg-black/60 px-2.5 py-1 rounded">
                        {currentVideo.duration || (lang === 'hi' ? 'प्राइम वीडियो' : 'Prime Video')}
                      </span>
                    </div>
                    <h4 className="text-lg sm:text-2xl font-serif font-bold text-white leading-snug line-clamp-2">
                      {title}
                    </h4>
                  </div>
                </div>
              )}
            </div>

            {/* Main Video Meta */}
            <div className="mt-3">
              <h4 className="font-serif font-bold text-lg text-white mb-1">{title}</h4>
              {description && (
                <p className="text-xs sm:text-sm text-[#A5A9B0] line-clamp-2 leading-relaxed">
                  {description}
                </p>
              )}
            </div>
          </div>

          {/* Right: Secondary Playlist Videos */}
          <div className="lg:col-span-4 space-y-3">
            <div className="text-xs font-bold text-[#A5A9B0] uppercase tracking-wider pb-2 border-b border-[#2A2D34]">
              {lang === 'hi' ? 'हालिया प्रसारण सूची' : 'Recent Broadcasts'}
            </div>
            <div className="divide-y divide-[#2A2D34]">
              {videoList.map((vid) => {
                const vidTitle = lang === 'hi' ? vid.title?.hi : vid.title?.en;
                return (
                  <div
                    key={vid._id}
                    onClick={() => {
                      setFeaturedVideo(vid);
                      setIsPlaying(true);
                    }}
                    className="py-2.5 flex gap-3 cursor-pointer group hover:bg-[#2A2D34]/50 p-2 rounded transition-colors"
                  >
                    <div className="relative w-28 h-18 shrink-0 overflow-hidden rounded bg-black">
                      <img
                        src={vid.thumbnail || `https://img.youtube.com/vi/${vid.youtubeId}/mqdefault.jpg`}
                        alt=""
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                      <div className="absolute inset-0 bg-black/20 flex items-center justify-center group-hover:bg-black/0 transition-colors">
                        <PlayCircle size={20} className="text-white opacity-90" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h5 className="text-xs font-serif font-semibold text-white group-hover:text-rm-red transition-colors line-clamp-2 leading-snug">
                        {vidTitle}
                      </h5>
                      <span className="text-[10px] text-[#888C94] mt-1 block">
                        {vid.playlist || 'Prime Bulletin'} • {vid.duration || '15 min'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RastraManthanTV;

