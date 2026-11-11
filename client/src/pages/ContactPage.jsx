import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { MapPin, Mail, Phone, Shield, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { contactService } from '../services/contactService';

const ContactPage = () => {
  const { lang, t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);

  const adminEmail = 'shobhit.yadav.dev@gmail.com';

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await contactService.submitMessage(formData);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          (lang === 'hi' ? 'संदेश भेजने में त्रुटि हुई। कृपया पुनः प्रयास करें।' : 'Failed to send message. Please try again.')
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in pb-16">
      <div className="bg-white border border-rm-border p-6 sm:p-10 shadow-sm border-l-4 border-l-rm-red">
        <h1 className="text-3xl sm:text-4xl font-serif font-black text-rm-ink mb-2">
          {t('topBar.contact')}
        </h1>
        <p className="text-sm text-rm-muted mb-8 leading-relaxed">
          {lang === 'hi'
            ? 'राष्ट्र मंथन के संपादकीय मंडल, प्रेस विज्ञप्ति डेस्क अथवा विज्ञापन विभाग से संपर्क करें।'
            : 'Get in touch with RastraManthan editorial desk, bureau chiefs, or advertisement team.'}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 pb-8 border-b border-rm-border">
          {/* Bureau Info */}
          <div className="space-y-4 text-xs sm:text-sm text-rm-ink">
            <h3 className="font-serif font-bold text-base text-rm-ink uppercase tracking-wider">
              {lang === 'hi' ? 'मुख्यालय एवं ब्यूरो कार्यालय' : 'Headquarters & Newsroom'}
            </h3>
            <div className="flex items-start gap-3">
              <MapPin size={18} className="text-rm-red shrink-0 mt-0.5" />
              <span>
                <strong>{lang === 'hi' ? 'राष्ट्र मंथन मीडिया भवन' : 'RastraManthan Media Bhawan'}</strong>
                <br />
                प्रेस एन्क्लेव, साकेत, नई दिल्ली - 110017
                <br />
                Press Enclave, Saket, New Delhi - 110017, India
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Phone size={18} className="text-rm-red shrink-0" />
              <span>+91 11 2345 6789 / +91 11 2345 6790</span>
            </div>

            <div className="flex items-center gap-3">
              <Mail size={18} className="text-rm-red shrink-0" />
              <span>{adminEmail} (संपादक / Editorial & Admin)</span>
            </div>

            <div className="flex items-center gap-3">
              <Mail size={18} className="text-rm-red shrink-0" />
              <span>{adminEmail} (विज्ञापन एवं साझेदारी / Business Inquiries)</span>
            </div>
          </div>

          {/* Quick Message Form */}
          <div className="bg-rm-bg p-5 rounded border border-rm-border">
            <h3 className="font-serif font-bold text-base text-rm-ink mb-3">
              {lang === 'hi' ? 'संपादकीय डेस्क को संदेश भेजें' : 'Send an Editorial Inquiry'}
            </h3>
            {submitted ? (
              <div className="p-4 bg-green-50 border border-green-200 text-green-800 text-xs rounded flex flex-col gap-2">
                <div className="flex items-center gap-2 font-bold">
                  <CheckCircle size={16} />
                  <span>
                    {lang === 'hi'
                      ? 'आपका संदेश सफलतापूर्वक सुरक्षित कर लिया गया है।'
                      : 'Your inquiry has been received and saved.'}
                  </span>
                </div>
                <p className="text-muted leading-relaxed">
                  {lang === 'hi'
                    ? 'राष्ट्र मंथन संपादकीय टीम आपके संदेश की समीक्षा करेगी।'
                    : 'The RastraManthan editorial desk has logged your inquiry in our newsroom system.'}
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-2 text-xs font-bold text-rm-red underline self-start"
                >
                  {lang === 'hi' ? 'एक और संदेश भेजें' : 'Send another inquiry'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3 text-xs">
                {error && (
                  <div className="p-2.5 bg-red-50 border border-red-200 text-red-800 rounded flex items-center gap-2">
                    <AlertCircle size={14} className="shrink-0" />
                    <span>{error}</span>
                  </div>
                )}
                <div>
                  <label className="block font-semibold mb-1">{lang === 'hi' ? 'नाम' : 'Name'} *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder={lang === 'hi' ? 'आपका पूरा नाम' : 'Your full name'}
                    className="w-full p-2 border border-rm-border rounded bg-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">{lang === 'hi' ? 'ईमेल' : 'Email'} *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="name@example.com"
                    className="w-full p-2 border border-rm-border rounded bg-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">{lang === 'hi' ? 'विषय' : 'Subject'} *</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder={lang === 'hi' ? 'प्रेस विज्ञप्ति / संपादकीय सुझाव / शिकायत' : 'Editorial Tip / Press Release / Inquiry'}
                    className="w-full p-2 border border-rm-border rounded bg-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">{lang === 'hi' ? 'संदेश' : 'Message'} *</label>
                  <textarea
                    rows="3"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder={lang === 'hi' ? 'अपना विस्तृत संदेश लिखें...' : 'Type your detailed inquiry or editorial tip...'}
                    className="w-full p-2 border border-rm-border rounded bg-white"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-2 bg-rm-red text-white font-bold rounded hover:bg-rm-red-dark transition-colors disabled:opacity-50 flex items-center justify-center gap-1.5"
                >
                  {loading ? (
                    <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  ) : (
                    <>
                      <Send size={14} />
                      <span>{lang === 'hi' ? 'संदेश प्रेषित करें' : 'Send Inquiry'}</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Grievance Redressal Disclosure (IT Rules 2021) */}
        <div id="grievance" className="bg-amber-50/70 border border-amber-200 p-5 rounded text-xs leading-relaxed text-amber-950">
          <div className="flex items-center gap-2 font-bold text-sm text-amber-900 mb-2">
            <Shield size={16} />
            <span>
              {lang === 'hi'
                ? 'शिकायत निवारण अधिकारी (Grievance Redressal Officer)'
                : 'Statutory Grievance Redressal Officer (IT Rules, 2021)'}
            </span>
          </div>
          <p className="mb-2">
            {lang === 'hi'
              ? 'सूचना प्रौद्योगिकी (मध्यवर्ती दिशानिर्देश और डिजिटल मीडिया आचार संहिता) नियम, 2021 के नियम 11 के तहत राष्ट्र मंथन पर प्रकाशित किसी भी सामग्री के संबंध में शिकायत निवारण हेतु:'
              : 'In accordance with Rule 11 of the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021, grievances regarding published content may be addressed to:'}
          </p>
          <div className="space-y-1 font-medium">
            <p><strong>अधिकारी का नाम / Name:</strong> श्री विवेक शरण (Senior Editorial Ombudsman)</p>
            <p><strong>ईमेल / Email:</strong> grievance@rastramanthan.com</p>
            <p><strong>पता / Address:</strong> राष्ट्र मंथन मीडिया भवन, नई दिल्ली - 110017</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;

