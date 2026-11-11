import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const PrivacyPolicyPage = () => {
  const { lang } = useLanguage();

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in pb-16">
      <div className="bg-white border border-rm-border p-6 sm:p-10 shadow-sm border-l-4 border-l-rm-red">
        <h1 className="text-3xl sm:text-4xl font-serif font-black text-rm-ink mb-4">
          {lang === 'hi' ? 'गोपनीयता नीति' : 'Privacy Policy & Data Protection'}
        </h1>
        <p className="text-xs text-rm-muted mb-6">
          {lang === 'hi' ? 'अंतिम अद्यतन: 10 नवंबर 2026' : 'Last Updated: November 10, 2026'}
        </p>

        <div className="editorial-content space-y-4 text-sm sm:text-base leading-relaxed text-rm-ink">
          <p>
            {lang === 'hi'
              ? 'राष्ट्र मंथन डिजिटल मीडिया नेटवर्क हमारे पाठकों की निजता और व्यक्तिगत डेटा की सुरक्षा के लिए डिजिटल व्यक्तिगत डेटा संरक्षण अधिनियम (DPDP Act, 2023) के प्रावधानों के तहत पूरी तरह प्रतिबद्ध है।'
              : 'RastraManthan is committed to safeguarding reader data in compliance with the Digital Personal Data Protection (DPDP) Act, 2023 and international privacy protocols.'}
          </p>

          <h2>{lang === 'hi' ? 'डेटा संकलन एवं उपयोग' : 'Data Collection & Usage'}</h2>
          <p>
            {lang === 'hi'
              ? 'हम केवल वही जानकारी एकत्र करते हैं जो हमारी सेवाएं प्रदान करने (जैसे न्यूज़लेटर सदस्यता, पाठक टिप्पणी) के लिए आवश्यक हो। हम कभी भी किसी तीसरे पक्ष को आपके व्यक्तिगत डेटा का विक्रय नहीं करते।'
              : 'We only collect data strictly necessary to deliver editorial briefings or facilitate reader commentary. We never sell personal subscriber information to third-party commercial aggregators.'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;

