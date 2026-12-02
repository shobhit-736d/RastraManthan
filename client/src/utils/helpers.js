export const slugifyText = (text = '') => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
};

export const stripHtml = (html = '') => {
  const tmp = document.createElement('DIV');
  tmp.innerHTML = html;
  return tmp.textContent || tmp.innerText || '';
};

export const copyToClipboard = async (text) => {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return true;
  } else {
    // Fallback
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    const successful = document.execCommand('copy');
    textArea.remove();
    return successful;
  }
};

export const getShareUrls = (url, title) => {
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  return {
    whatsapp: `https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`,
    twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    email: `mailto:?subject=${encodedTitle}&body=${encodedTitle}%0A%0A${encodedUrl}`,
  };
};

import { resolveMediaUrl } from '../config/env';

export { resolveMediaUrl };

export const FALLBACK_EDITORIAL_IMAGE = '/images/editorial-fallback.svg';

export const getLocalizedArticleField = (translations, lang, field) => {
  const primary = translations?.[lang]?.[field];
  if (primary && String(primary).trim()) return primary;
  const fallbackEn = translations?.en?.[field];
  if (fallbackEn && String(fallbackEn).trim()) return fallbackEn;
  const fallbackHi = translations?.hi?.[field];
  if (fallbackHi && String(fallbackHi).trim()) return fallbackHi;
  return '';
};

export const handleArticleImageError = (event) => {
  const img = event.currentTarget;
  img.onerror = null;
  img.src = FALLBACK_EDITORIAL_IMAGE;
};


