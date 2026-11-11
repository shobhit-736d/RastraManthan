import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { AlertTriangle } from 'lucide-react';

const CorrectionsPolicyPage = () => {
  const { lang } = useLanguage();

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in pb-16">
      <div className="bg-white border border-rm-border p-6 sm:p-10 shadow-sm border-l-4 border-l-rm-red">
        <span className="text-xs font-bold text-rm-red uppercase tracking-widest block mb-1">
          {lang === 'hi' ? 'संपादकीय शुद्धि नीति' : 'Corrections Protocol'}
        </span>
        <h1 className="text-3xl sm:text-4xl font-serif font-black text-rm-ink mb-4">
          {lang === 'hi' ? 'राष्ट्र मंथन शुद्धि एवं संशोधन नीति' : 'Corrections, Retractions & Updates Policy'}
        </h1>

        <div className="editorial-content space-y-4 text-sm sm:text-base leading-relaxed text-rm-ink">
          <p>
            {lang === 'hi'
              ? 'राष्ट्र मंथन में हम अपनी गलतियों को तुरंत, पारदर्शी रूप से और प्रमुखता से स्वीकार करने में विश्वास रखते हैं। यदि किसी प्रकाशित लेख या वीडियो में कोई तथ्यात्मक त्रुटि पाई जाती है, तो उसे चुपचाप हटाने के बजाय स्पष्ट संपादकीय नोटिस के साथ संशोधित किया जाता है।'
              : 'At RastraManthan, editorial credibility requires transparent accountability. We do not stealthily alter published stories; any factual corrections are explicitly marked with an editorial notice stating what was changed and when.'}
          </p>

          <h2>{lang === 'hi' ? 'संशोधन की श्रेणियां' : 'Classification of Updates'}</h2>
          <ul>
            <li>
              <strong>{lang === 'hi' ? 'तथ्यात्मक शुद्धि (Correction):' : 'Factual Correction:'}</strong>{' '}
              {lang === 'hi'
                ? 'यदि किसी नाम, तारीख, आंकड़े या उद्धरण में अशुद्धि हो तो लेख के शीर्ष पर स्पष्ट नोटिस जोड़ा जाता है।'
                : 'Material inaccuracies in names, dates, data, or attributions are explicitly flagged at the top of the article.'}
            </li>
            <li>
              <strong>{lang === 'hi' ? 'विकासशील समाचार अपडेट (Developing Update):' : 'Developing Updates:'}</strong>{' '}
              {lang === 'hi'
                ? 'चल रही घटनाओं में नए तथ्य सामने आने पर समय-मुहर (Timestamp) के साथ नई जानकारी जोड़ी जाती है।'
                : 'Rapidly unfolding news is updated with distinct chronological timestamps.'}
            </li>
            <li>
              <strong>{lang === 'hi' ? 'त्रुटि की सूचना कैसे दें:' : 'How to Flag an Error:'}</strong>{' '}
              {lang === 'hi'
                ? 'पाठक किसी भी तथ्यात्मक त्रुटि की सूचना corrections@rastramanthan.com पर भेज सकते हैं।'
                : 'Readers can submit factual error queries to corrections@rastramanthan.com.'}
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CorrectionsPolicyPage;

