import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ShieldCheck, Target, Award, Users, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const AboutPage = () => {
  const { lang, t } = useLanguage();

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in pb-16">
      <nav className="flex items-center gap-1.5 text-xs text-rm-muted mb-2">
        <Link to="/" className="hover:text-rm-ink transition-colors">
          {t('nav.home')}
        </Link>
        <ChevronRight size={12} />
        <span className="font-bold text-rm-ink uppercase tracking-wide">
          {t('topBar.aboutUs')}
        </span>
      </nav>

      <div className="bg-white border border-rm-border p-6 sm:p-10 shadow-sm border-l-4 border-l-rm-red">
        <span className="text-xs font-bold text-rm-red uppercase tracking-widest block mb-1">
          {lang === 'hi' ? 'संस्थागत परिचय' : 'About the Publication'}
        </span>
        <h1 className="text-3xl sm:text-5xl font-serif font-black text-rm-ink mb-4">
          {lang === 'hi' ? 'राष्ट्र मंथन: निष्पक्ष, निर्भीक एवं जिम्मेदार पत्रकारिता' : 'RastraManthan: Fearless, Unbiased Indian Journalism'}
        </h1>
        <p className="font-serif italic text-base sm:text-lg text-rm-ink/80 mb-6 border-l-2 border-rm-red pl-4">
          {lang === 'hi' ? 'देश की बात, निष्पक्ष अंदाज़।' : 'News That Matters. Perspectives That Count.'}
        </p>

        <div className="editorial-content space-y-4 text-sm sm:text-base leading-relaxed text-rm-ink">
          <p>
            {lang === 'hi'
              ? 'राष्ट्र मंथन (RastraManthan) भारत का एक अग्रणी, स्वतंत्र डिजिटल समाचार एवं वैचारिक मंच है। डिजिटल युग में जब सूचना का अतिरेक सत्य को धुंधला करने लगा है और टीआरपी की होड़ में पत्रकारिता की विश्वसनीयता प्रभावित हुई है, राष्ट्र मंथन तथ्य-आधारित पत्रकारिता और गंभीर जनविमर्श का केंद्र बनकर उभरा है।'
              : 'RastraManthan is an independent digital news media publication dedicated to public interest journalism, evidence-backed investigative reporting, and serious editorial analysis. Established to counter sensationalism and algorithmic polarization, our newsroom adheres to rigorous verification and democratic accountability.'}
          </p>

          <h2>{lang === 'hi' ? 'हमारा मिशन एवं संपादकीय मूल्य' : 'Our Mission & Editorial Creed'}</h2>
          <ul>
            <li>
              <strong>{lang === 'hi' ? 'तथ्य सर्वोपरि:' : 'Inviolable Facts:'}</strong>{' '}
              {lang === 'hi'
                ? 'हम किसी भी खबर को प्रकाशित करने से पूर्व उसके स्रोतों की स्वतंत्र पड़ताल करते हैं।'
                : 'Every report is corroborated across credible primary sources before dissemination.'}
            </li>
            <li>
              <strong>{lang === 'hi' ? 'संपादकीय स्वायत्तता:' : 'Editorial Independence:'}</strong>{' '}
              {lang === 'hi'
                ? 'हमारी संपादकीय दृष्टि किसी भी राजनीतिक दल, औद्योगिक घराने या दबाव समूह के प्रभाव से सर्वथा मुक्त है।'
                : 'Zero corporate or partisan bias guides our news coverage.'}
            </li>
            <li>
              <strong>{lang === 'hi' ? 'द्विभाषी प्रतिबद्धता:' : 'Bilingual Equity:'}</strong>{' '}
              {lang === 'hi'
                ? 'हिन्दी और अंग्रेजी दोनों भाषाओं में समान गुणवत्ता और गंभीरता के साथ समाचार प्रस्तुत करना।'
                : 'Equal journalistic rigor across Hindi and English publications.'}
            </li>
          </ul>

          <h2>{lang === 'hi' ? 'नेतृत्व एवं संपादकीय मंडल' : 'Editorial Leadership'}</h2>
          <p>
            {lang === 'hi'
              ? 'राष्ट्र मंथन का नेतृत्व अनुभवी पत्रकारों, पूर्व राजनयिकों, रक्षा विशेषज्ञों और आर्थिक विश्लेषकों के मार्गदर्शन में होता है। हमारा ब्यूरो नई दिल्ली और लखनऊ में स्थित है तथा देश भर में जमीनी संवाददाताओं का व्यापक नेटवर्क सक्रिय है।'
              : 'Our newsroom is helmed by veteran correspondents and policy analysts with bureaus in New Delhi and Lucknow, supported by seasoned field journalists across India.'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;

