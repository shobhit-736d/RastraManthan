import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { copyToClipboard, getShareUrls } from '../../utils/helpers';
import { Share2, Check, Printer, MessageCircle, Twitter, Facebook, Linkedin, Link as LinkIcon } from 'lucide-react';

const ShareBar = ({ title = '', url = window.location.href, className = '' }) => {
  const { lang, t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const shareUrls = getShareUrls(url, title);

  const handleCopy = async () => {
    const ok = await copyToClipboard(url);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className={`flex flex-wrap items-center gap-2 py-3 border-y border-rm-border my-4 ${className}`}>
      <span className="text-xs font-bold uppercase tracking-wider text-rm-ink flex items-center gap-1.5 mr-2">
        <Share2 size={14} className="text-rm-red" />
        <span>{t('article.shareStory')}:</span>
      </span>

      {/* WhatsApp */}
      <a
        href={shareUrls.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-1 px-3 py-1.5 rounded bg-[#25D366] text-white text-xs font-semibold hover:opacity-90 transition-opacity"
        title="Share on WhatsApp"
      >
        <MessageCircle size={14} />
        <span>WhatsApp</span>
      </a>

      {/* Twitter / X */}
      <a
        href={shareUrls.twitter}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-1 px-3 py-1.5 rounded bg-black text-white text-xs font-semibold hover:opacity-90 transition-opacity"
        title="Share on X"
      >
        <Twitter size={14} />
        <span>X / Twitter</span>
      </a>

      {/* Facebook */}
      <a
        href={shareUrls.facebook}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-1 px-2.5 py-1.5 rounded bg-[#1877F2] text-white text-xs font-semibold hover:opacity-90 transition-opacity"
        title="Share on Facebook"
      >
        <Facebook size={14} />
      </a>

      {/* LinkedIn */}
      <a
        href={shareUrls.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-1 px-2.5 py-1.5 rounded bg-[#0A66C2] text-white text-xs font-semibold hover:opacity-90 transition-opacity"
        title="Share on LinkedIn"
      >
        <Linkedin size={14} />
      </a>

      {/* Copy Link */}
      <button
        onClick={handleCopy}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded border border-rm-border bg-white hover:bg-rm-bg text-xs font-medium text-rm-ink transition-colors"
        title="Copy Link"
      >
        {copied ? (
          <>
            <Check size={14} className="text-green-600" />
            <span className="text-green-600 font-semibold">{t('article.linkCopied')}</span>
          </>
        ) : (
          <>
            <LinkIcon size={14} className="text-rm-muted" />
            <span>{t('article.copyLink')}</span>
          </>
        )}
      </button>

      {/* Print Article */}
      <button
        onClick={handlePrint}
        className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded border border-rm-border bg-white hover:bg-rm-bg text-xs font-medium text-rm-ink transition-colors ml-auto"
        title="Print Article"
      >
        <Printer size={14} className="text-rm-muted" />
        <span>{t('article.printArticle')}</span>
      </button>
    </div>
  );
};

export default ShareBar;

