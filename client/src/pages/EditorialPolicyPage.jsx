import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ShieldCheck, BookOpen, AlertCircle } from 'lucide-react';

const EditorialPolicyPage = () => {
  const { lang } = useLanguage();

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in pb-16">
      <div className="bg-white border border-rm-border p-6 sm:p-10 shadow-sm border-l-4 border-l-rm-red">
        <span className="text-xs font-bold text-rm-red uppercase tracking-widest block mb-1">
          {lang === 'hi' ? 'संपादकीय संहिता' : 'Editorial Code'}
        </span>
        <h1 className="text-3xl sm:text-4xl font-serif font-black text-rm-ink mb-4">
          {lang === 'hi' ? 'राष्ट्र मंथन संपादकीय नीति एवं आचार संहिता' : 'Editorial Policy & Code of Journalistic Ethics'}
        </h1>

        <div className="editorial-content space-y-4 text-sm sm:text-base leading-relaxed text-rm-ink">
          <p>
            {lang === 'hi'
              ? 'राष्ट्र मंथन स्वतंत्र, निष्पक्ष और तथ्य-आधारित पत्रकारिता के उच्चतम मानकों का पालन करने के लिए प्रतिबद्ध है। हमारी संपादकीय नीति प्रेस काउंसिल ऑफ इंडिया (PCI) के पत्रकारिता आचरण सिद्धांतों और अंतरराष्ट्रीय तथ्य-जांच मानकों पर आधारित है।'
              : 'RastraManthan operates under an uncompromising commitment to verified factual reporting, constitutional fairness, and public accountability. Our editorial standards reflect the best practices of independent journalism and international verification benchmarks.'}
          </p>

          <h2>{lang === 'hi' ? '1. सत्यापन और दोहरे स्रोत का नियम' : '1. Corroboration & Verification'}</h2>
          <p>
            {lang === 'hi'
              ? 'किसी भी अप्रमाणित दावे, अफवाह या सोशल मीडिया पोस्ट को बिना दोहरे स्वतंत्र स्रोतों से पुष्टि किए प्रकाशित नहीं किया जाता। संवेदनशील दावों में सरकारी अभिलेखों, अदालती दस्तावेजों या आधिकारिक बयानों का संदर्भ अनिवार्य है।'
              : 'Unverified hearsay, viral social media claims, or speculative allegations are never published without direct multi-source corroboration from official records or eyewitness field reporting.'}
          </p>

          <h2>{lang === 'hi' ? '2. निष्पक्षता और सभी पक्षों की बात' : '2. Fairness & Right of Reply'}</h2>
          <p>
            {lang === 'hi'
              ? 'जब भी किसी व्यक्ति, संस्था या राजनीतिक दल के विरुद्ध आरोप प्रकाशित किए जाते हैं, तो संबंधित पक्ष को अपना दृष्टिकोण रखने का निष्पक्ष और पर्याप्त अवसर दिया जाता है।'
              : 'Whenever critical allegations are made against any individual, public figure, or institution, a reasonable and documented opportunity to respond is always extended.'}
          </p>

          <h2>{lang === 'hi' ? '3. हितों का टकराव (Conflict of Interest)' : '3. Conflict of Interest'}</h2>
          <p>
            {lang === 'hi'
              ? 'हमारे पत्रकार और संपादक किसी भी व्यावसायिक उपहार, वित्तीय लाभ या राजनीतिक दल की प्रत्यक्ष सदस्यता स्वीकार नहीं कर सकते। संपादकीय और विज्ञापन सामग्री के बीच स्पष्ट विभाजन रखा जाता है।'
              : 'Editorial independence is strictly decoupled from corporate advertising. Journalists and editors do not accept monetary gratuities or hold active political affiliations.'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default EditorialPolicyPage;

