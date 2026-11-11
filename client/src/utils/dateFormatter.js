const hindiDays = ['रविवार', 'सोमवार', 'मंगलवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार'];
const hindiMonths = [
  'जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून',
  'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'
];

const englishDays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const englishMonths = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

/**
 * Format today's date for Masthead
 */
export const formatCurrentDate = (lang = 'hi') => {
  const d = new Date();
  const dayName = lang === 'hi' ? hindiDays[d.getDay()] : englishDays[d.getDay()];
  const monthName = lang === 'hi' ? hindiMonths[d.getMonth()] : englishMonths[d.getMonth()];
  const dateNum = d.getDate();
  const year = d.getFullYear();

  if (lang === 'hi') {
    return `${dayName}, ${dateNum} ${monthName} ${year}`;
  }
  return `${dayName}, ${monthName} ${dateNum}, ${year}`;
};

/**
 * Format article publication date
 */
export const formatArticleDate = (dateString, lang = 'hi') => {
  if (!dateString) return '';
  const d = new Date(dateString);
  if (isNaN(d.getTime())) return '';

  const dayName = lang === 'hi' ? hindiDays[d.getDay()] : englishDays[d.getDay()];
  const monthName = lang === 'hi' ? hindiMonths[d.getMonth()] : englishMonths[d.getMonth()];
  const dateNum = d.getDate();
  const year = d.getFullYear();

  let hours = d.getHours();
  const minutes = d.getMinutes().toString().padStart(2, '0');
  const ampm = hours >= 12 ? (lang === 'hi' ? 'अपराह्न' : 'PM') : (lang === 'hi' ? 'पूर्वाह्न' : 'AM');
  hours = hours % 12 || 12;

  if (lang === 'hi') {
    return `${dateNum} ${monthName} ${year}, ${hours}:${minutes} ${ampm} IST`;
  }
  return `${monthName} ${dateNum}, ${year} | ${hours}:${minutes} ${ampm} IST`;
};

/**
 * Relative time: "2 hours ago" / "2 घंटे पहले"
 */
export const formatRelativeTime = (dateString, lang = 'hi') => {
  if (!dateString) return '';
  const d = new Date(dateString);
  const now = new Date();
  const diffSec = Math.floor((now - d) / 1000);

  if (diffSec < 60) {
    return lang === 'hi' ? 'अभी-अभी' : 'Just now';
  }
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) {
    return lang === 'hi' ? `${diffMin} मिनट पहले` : `${diffMin}m ago`;
  }
  const diffHours = Math.floor(diffMin / 60);
  if (diffHours < 24) {
    return lang === 'hi' ? `${diffHours} घंटे पहले` : `${diffHours}h ago`;
  }
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays <= 7) {
    return lang === 'hi' ? `${diffDays} दिन पहले` : `${diffDays}d ago`;
  }

  return formatArticleDate(dateString, lang);
};

