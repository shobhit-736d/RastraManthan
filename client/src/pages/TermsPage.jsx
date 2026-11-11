import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const TermsPage = () => {
  const { lang } = useLanguage();

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in pb-16">
      <div className="bg-white border border-rm-border p-6 sm:p-10 shadow-sm border-l-4 border-l-rm-red">
        <h1 className="text-3xl sm:text-4xl font-serif font-black text-rm-ink mb-4">
          {lang === 'hi' ? 'उपयोग की शर्तें एवं नियम' : 'Terms of Service'}
        </h1>
        <p className="text-xs text-rm-muted mb-6">
          {lang === 'hi' ? 'अंतिम अद्यतन: 10 नवंबर 2026' : 'Last Updated: November 10, 2026'}
        </p>

        <div className="editorial-content space-y-4 text-sm sm:text-base leading-relaxed text-rm-ink">
          <p>
            {lang === 'hi'
              ? 'राष्ट्र मंथन वेबसाइट का उपयोग करने पर आप इन शर्तों और भारतीय कॉपीराइट अधिनियम, 1957 के अधीन आते हैं। हमारी सभी रिपोर्ट, विश्लेषण, चित्र और वीडियो राष्ट्र मंथन की बौद्धिक संपदा हैं।'
              : 'By accessing RastraManthan, users agree to abide by standard intellectual property laws under the Indian Copyright Act, 1957. All dispatches, analytical pieces, and proprietary photography remain the intellectual property of RastraManthan Network.'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default TermsPage;

