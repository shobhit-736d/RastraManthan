const fs = require('fs');
const path = require('path');

const CATEGORY_THEMES = {
  national: {
    bgStart: '#1A1D24',
    bgEnd: '#3B1117',
    accent: '#E11D48',
    secondary: '#F59E0B',
    labelEn: 'NATIONAL AFFAIRS',
  },
  politics: {
    bgStart: '#1E1B2E',
    bgEnd: '#4A152B',
    accent: '#D97706',
    secondary: '#FDE68A',
    labelEn: 'GOVERNANCE & POLITY',
  },
  technology: {
    bgStart: '#0F172A',
    bgEnd: '#1E3A8A',
    accent: '#38BDF8',
    secondary: '#818CF8',
    labelEn: 'TECHNOLOGY & INNOVATION',
  },
  business: {
    bgStart: '#062C22',
    bgEnd: '#064E3B',
    accent: '#10B981',
    secondary: '#FBBF24',
    labelEn: 'BUSINESS & ECONOMY',
  },
  sports: {
    bgStart: '#0F291E',
    bgEnd: '#14532D',
    accent: '#22C55E',
    secondary: '#FACC15',
    labelEn: 'SPORTS & ATHLETICS',
  },
  education: {
    bgStart: '#0C243C',
    bgEnd: '#075985',
    accent: '#38BDF8',
    secondary: '#FDBA74',
    labelEn: 'EDUCATION & SKILLS',
  },
  science: {
    bgStart: '#111827',
    bgEnd: '#312E81',
    accent: '#818CF8',
    secondary: '#34D399',
    labelEn: 'SCIENCE & RESEARCH',
  },
  health: {
    bgStart: '#042F2E',
    bgEnd: '#115E59',
    accent: '#2DD4BF',
    secondary: '#A7F3D0',
    labelEn: 'HEALTH & WELLNESS',
  },
  'uttar-pradesh': {
    bgStart: '#2D1606',
    bgEnd: '#7C2D12',
    accent: '#F59E0B',
    secondary: '#FDE047',
    labelEn: 'UTTAR PRADESH',
  },
  international: {
    bgStart: '#0B132B',
    bgEnd: '#1D3557',
    accent: '#60A5FA',
    secondary: '#FBBF24',
    labelEn: 'GLOBAL AFFAIRS',
  },
};

function escapeXml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function getMotifSvg(motifKey, accent, secondary) {
  const motifs = {
    'digital-infra': `
      <g transform="translate(760,150)" stroke="${accent}" stroke-width="3" fill="none">
        <circle cx="170" cy="170" r="140" stroke-opacity="0.25" stroke-dasharray="8 8"/>
        <circle cx="170" cy="170" r="95" stroke-opacity="0.45"/>
        <line x1="70" y1="110" x2="170" y2="170" stroke="${secondary}" stroke-width="2.5"/>
        <line x1="270" y1="110" x2="170" y2="170" stroke="${secondary}" stroke-width="2.5"/>
        <line x1="90" y1="250" x2="170" y2="170" stroke="${secondary}" stroke-width="2.5"/>
        <line x1="250" y1="250" x2="170" y2="170" stroke="${secondary}" stroke-width="2.5"/>
        <rect x="135" y="135" width="70" height="70" rx="12" fill="${accent}" fill-opacity="0.2" stroke="${accent}" stroke-width="3"/>
        <circle cx="70" cy="110" r="16" fill="${secondary}" fill-opacity="0.9"/>
        <circle cx="270" cy="110" r="16" fill="${secondary}" fill-opacity="0.9"/>
        <circle cx="90" cy="250" r="16" fill="${accent}" fill-opacity="0.9"/>
        <circle cx="250" cy="250" r="16" fill="${accent}" fill-opacity="0.9"/>
        <path d="M155 170 h30 M170 155 v30" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
      </g>`,
    'renewable-energy': `
      <g transform="translate(750,145)">
        <circle cx="240" cy="90" r="44" fill="${secondary}" fill-opacity="0.9"/>
        <circle cx="240" cy="90" r="64" fill="none" stroke="${secondary}" stroke-width="2" stroke-dasharray="6 8"/>
        <path d="M120 330 L120 140" stroke="#E5E7EB" stroke-width="6" stroke-linecap="round"/>
        <path d="M120 140 L70 90 M120 140 L185 120 M120 140 L105 205" stroke="${accent}" stroke-width="7" stroke-linecap="round"/>
        <circle cx="120" cy="140" r="10" fill="#FFFFFF"/>
        <polygon points="165,330 215,245 315,245 265,330" fill="${accent}" fill-opacity="0.25" stroke="${accent}" stroke-width="3"/>
        <line x1="190" y1="288" x2="290" y2="288" stroke="${accent}" stroke-width="2"/>
        <line x1="215" y1="245" x2="195" y2="330" stroke="${accent}" stroke-width="2"/>
        <line x1="265" y1="245" x2="245" y2="330" stroke="${accent}" stroke-width="2"/>
      </g>`,
    'smart-cities': `
      <g transform="translate(745,155)" stroke="${accent}" stroke-width="2.5" fill="none">
        <rect x="40" y="130" width="60" height="190" fill="${accent}" fill-opacity="0.16"/>
        <rect x="115" y="70" width="75" height="250" fill="${accent}" fill-opacity="0.24"/>
        <rect x="205" y="105" width="65" height="215" fill="${secondary}" fill-opacity="0.18" stroke="${secondary}"/>
        <rect x="285" y="160" width="55" height="160" fill="${accent}" fill-opacity="0.16"/>
        <line x1="20" y1="320" x2="360" y2="320" stroke="#FFFFFF" stroke-width="3"/>
        <circle cx="152" cy="40" r="12" fill="${secondary}"/>
        <path d="M120 40 Q152 10 184 40" stroke="${secondary}" stroke-width="2.5"/>
        <rect x="133" y="95" width="14" height="14" fill="#FFFFFF" fill-opacity="0.8"/>
        <rect x="158" y="95" width="14" height="14" fill="#FFFFFF" fill-opacity="0.8"/>
        <rect x="133" y="125" width="14" height="14" fill="#FFFFFF" fill-opacity="0.8"/>
        <rect x="158" y="125" width="14" height="14" fill="#FFFFFF" fill-opacity="0.8"/>
      </g>`,
    'startup-ecosystem': `
      <g transform="translate(760,150)">
        <polyline points="30,290 105,235 170,255 245,155 320,85" fill="none" stroke="${secondary}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        <polygon points="320,85 290,90 315,115" fill="${secondary}"/>
        <rect x="50" y="265" width="32" height="55" rx="4" fill="${accent}" fill-opacity="0.5"/>
        <rect x="115" y="215" width="32" height="105" rx="4" fill="${accent}" fill-opacity="0.65"/>
        <rect x="180" y="180" width="32" height="140" rx="4" fill="${accent}" fill-opacity="0.8"/>
        <rect x="245" y="135" width="32" height="185" rx="4" fill="${accent}"/>
        <line x1="20" y1="320" x2="340" y2="320" stroke="#FFFFFF" stroke-opacity="0.5" stroke-width="2"/>
      </g>`,
    'parliament': `
      <g transform="translate(745,160)" stroke="${secondary}" stroke-width="2.5" fill="none">
        <path d="M75 130 A115 95 0 0 1 305 130 Z" fill="${accent}" fill-opacity="0.22"/>
        <rect x="55" y="130" width="270" height="22" fill="${secondary}" fill-opacity="0.25"/>
        <rect x="45" y="152" width="290" height="140" fill="${accent}" fill-opacity="0.14"/>
        <line x1="85" y1="152" x2="85" y2="292" stroke="#FFFFFF" stroke-width="6"/>
        <line x1="135" y1="152" x2="135" y2="292" stroke="#FFFFFF" stroke-width="6"/>
        <line x1="190" y1="152" x2="190" y2="292" stroke="#FFFFFF" stroke-width="6"/>
        <line x1="245" y1="152" x2="245" y2="292" stroke="#FFFFFF" stroke-width="6"/>
        <line x1="295" y1="152" x2="295" y2="292" stroke="#FFFFFF" stroke-width="6"/>
        <rect x="30" y="292" width="320" height="20" fill="${secondary}" fill-opacity="0.4"/>
        <line x1="190" y1="15" x2="190" y2="38" stroke="${secondary}" stroke-width="4"/>
      </g>`,
    'local-governance': `
      <g transform="translate(755,155)" stroke="${accent}" stroke-width="3" fill="none">
        <circle cx="180" cy="165" r="125" stroke-dasharray="10 6" stroke-opacity="0.4"/>
        <rect x="115" y="100" width="130" height="130" rx="14" fill="${accent}" fill-opacity="0.2"/>
        <path d="M145 145 h70 M145 170 h70 M145 195 h45" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
        <circle cx="180" cy="55" r="22" fill="${secondary}" fill-opacity="0.85" stroke="none"/>
        <circle cx="70" cy="220" r="22" fill="${secondary}" fill-opacity="0.85" stroke="none"/>
        <circle cx="290" cy="220" r="22" fill="${secondary}" fill-opacity="0.85" stroke="none"/>
      </g>`,
    'citizen-democracy': `
      <g transform="translate(755,155)">
        <rect x="90" y="150" width="180" height="140" rx="10" fill="${accent}" fill-opacity="0.22" stroke="${accent}" stroke-width="3"/>
        <rect x="135" y="168" width="90" height="10" rx="5" fill="#FFFFFF" fill-opacity="0.8"/>
        <rect x="148" y="85" width="64" height="85" rx="4" fill="${secondary}" fill-opacity="0.9"/>
        <path d="M164 125 L176 138 L198 110" fill="none" stroke="#111827" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="65" cy="115" r="20" fill="#FFFFFF" fill-opacity="0.25"/>
        <circle cx="295" cy="115" r="20" fill="#FFFFFF" fill-opacity="0.25"/>
      </g>`,
    'ai-everyday': `
      <g transform="translate(755,150)" stroke="${accent}" stroke-width="2.5" fill="none">
        <rect x="105" y="90" width="150" height="150" rx="20" fill="${accent}" fill-opacity="0.18"/>
        <rect x="140" y="125" width="80" height="80" rx="12" fill="${secondary}" fill-opacity="0.25" stroke="${secondary}"/>
        <circle cx="180" cy="165" r="18" fill="${secondary}"/>
        <line x1="140" y1="60" x2="140" y2="90"/><line x1="180" y1="50" x2="180" y2="90"/><line x1="220" y1="60" x2="220" y2="90"/>
        <line x1="140" y1="240" x2="140" y2="270"/><line x1="180" y1="240" x2="180" y2="280"/><line x1="220" y1="240" x2="220" y2="270"/>
        <line x1="75" y1="130" x2="105" y2="130"/><line x1="65" y1="165" x2="105" y2="165"/><line x1="75" y1="200" x2="105" y2="200"/>
        <line x1="255" y1="130" x2="285" y2="130"/><line x1="255" y1="165" x2="295" y2="165"/><line x1="255" y1="200" x2="285" y2="200"/>
      </g>`,
    'cybersecurity': `
      <g transform="translate(765,145)">
        <path d="M170 35 L285 80 V170 C285 245 230 295 170 325 C110 295 55 245 55 170 V80 Z" fill="${accent}" fill-opacity="0.2" stroke="${accent}" stroke-width="4"/>
        <rect x="130" y="150" width="80" height="65" rx="8" fill="${secondary}" fill-opacity="0.9"/>
        <path d="M145 150 V128 A25 25 0 0 1 195 128 V150" fill="none" stroke="${secondary}" stroke-width="7"/>
        <circle cx="170" cy="182" r="8" fill="#0F172A"/>
      </g>`,
    'ev-mobility': `
      <g transform="translate(745,165)">
        <rect x="45" y="135" width="250" height="75" rx="22" fill="${accent}" fill-opacity="0.25" stroke="${accent}" stroke-width="3.5"/>
        <path d="M85 135 L125 85 H235 L270 135" fill="${accent}" fill-opacity="0.18" stroke="${accent}" stroke-width="3.5"/>
        <circle cx="105" cy="215" r="28" fill="#0F172A" stroke="${secondary}" stroke-width="5"/>
        <circle cx="235" cy="215" r="28" fill="#0F172A" stroke="${secondary}" stroke-width="5"/>
        <polygon points="180,98 160,132 178,132 168,162 198,125 180,125" fill="${secondary}"/>
      </g>`,
    'small-business': `
      <g transform="translate(755,155)">
        <rect x="65" y="125" width="230" height="170" rx="8" fill="${accent}" fill-opacity="0.18" stroke="${accent}" stroke-width="3"/>
        <path d="M55 125 L80 75 H280 L305 125 Z" fill="${secondary}" fill-opacity="0.85"/>
        <rect x="105" y="175" width="70" height="120" fill="${accent}" fill-opacity="0.35" stroke="#FFFFFF" stroke-width="2"/>
        <rect x="195" y="175" width="75" height="65" fill="#FFFFFF" fill-opacity="0.2" stroke="#FFFFFF" stroke-width="2"/>
        <circle cx="290" cy="70" r="26" fill="${accent}"/>
        <path d="M278 70 h24 M290 58 v24" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round"/>
      </g>`,
    'financial-literacy': `
      <g transform="translate(755,150)">
        <rect x="65" y="75" width="230" height="225" rx="14" fill="${accent}" fill-opacity="0.18" stroke="${accent}" stroke-width="3"/>
        <circle cx="180" cy="145" r="42" fill="${secondary}" fill-opacity="0.25" stroke="${secondary}" stroke-width="3"/>
        <text x="180" y="160" text-anchor="middle" fill="${secondary}" font-family="Georgia,serif" font-size="44" font-weight="bold">₹</text>
        <rect x="100" y="210" width="160" height="14" rx="7" fill="#FFFFFF" fill-opacity="0.7"/>
        <rect x="100" y="240" width="120" height="14" rx="7" fill="${accent}" fill-opacity="0.85"/>
      </g>`,
    'digital-payments': `
      <g transform="translate(755,145)">
        <rect x="105" y="55" width="150" height="260" rx="20" fill="${accent}" fill-opacity="0.2" stroke="${accent}" stroke-width="3.5"/>
        <rect x="135" y="95" width="90" height="90" rx="8" fill="#FFFFFF" fill-opacity="0.9"/>
        <rect x="148" y="108" width="24" height="24" fill="#062C22"/>
        <rect x="188" y="108" width="24" height="24" fill="#062C22"/>
        <rect x="148" y="148" width="24" height="24" fill="#062C22"/>
        <rect x="188" y="148" width="24" height="24" fill="${secondary}"/>
        <path d="M135 235 H225" stroke="${secondary}" stroke-width="6" stroke-linecap="round"/>
        <circle cx="180" cy="275" r="14" fill="${secondary}"/>
      </g>`,
    'sports-infra': `
      <g transform="translate(745,155)">
        <ellipse cx="185" cy="215" rx="145" ry="75" fill="${accent}" fill-opacity="0.2" stroke="${accent}" stroke-width="4"/>
        <ellipse cx="185" cy="215" rx="105" ry="48" fill="none" stroke="${secondary}" stroke-width="3" stroke-dasharray="10 6"/>
        <line x1="75" y1="80" x2="75" y2="155" stroke="#FFFFFF" stroke-width="4"/>
        <line x1="295" y1="80" x2="295" y2="155" stroke="#FFFFFF" stroke-width="4"/>
        <rect x="55" y="65" width="40" height="20" rx="4" fill="${secondary}"/>
        <rect x="275" y="65" width="40" height="20" rx="4" fill="${secondary}"/>
      </g>`,
    'modern-cricket': `
      <g transform="translate(755,150)">
        <circle cx="180" cy="175" r="120" fill="${accent}" fill-opacity="0.16" stroke="${accent}" stroke-width="3"/>
        <line x1="145" y1="115" x2="145" y2="255" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/>
        <line x1="180" y1="115" x2="180" y2="255" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/>
        <line x1="215" y1="115" x2="215" y2="255" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/>
        <line x1="140" y1="113" x2="220" y2="113" stroke="${secondary}" stroke-width="6" stroke-linecap="round"/>
        <circle cx="255" cy="105" r="24" fill="${secondary}"/>
        <path d="M120 80 Q180 40 240 80" fill="none" stroke="${secondary}" stroke-width="2.5" stroke-dasharray="6 6"/>
      </g>`,
    'grassroots-sports': `
      <g transform="translate(755,150)">
        <path d="M130 90 H230 V155 C230 195 205 220 180 225 C155 220 130 195 130 155 Z" fill="${secondary}" fill-opacity="0.85"/>
        <rect x="166" y="225" width="28" height="45" fill="${secondary}"/>
        <rect x="130" y="270" width="100" height="22" rx="4" fill="${accent}"/>
        <path d="M130 110 H95 C95 150 110 170 130 170 M230 110 H265 C265 150 250 170 230 170" fill="none" stroke="${secondary}" stroke-width="6"/>
      </g>`,
    'digital-learning': `
      <g transform="translate(750,150)">
        <rect x="55" y="80" width="250" height="170" rx="12" fill="${accent}" fill-opacity="0.2" stroke="${accent}" stroke-width="4"/>
        <rect x="145" y="250" width="70" height="30" fill="${accent}" fill-opacity="0.6"/>
        <rect x="110" y="280" width="140" height="14" rx="7" fill="${secondary}"/>
        <polygon points="160,130 160,195 215,162" fill="${secondary}"/>
      </g>`,
    'practical-skills': `
      <g transform="translate(755,150)">
        <polygon points="180,65 295,115 180,165 65,115" fill="${secondary}" fill-opacity="0.85"/>
        <path d="M115 140 V205 C115 225 245 225 245 205 V140" fill="${accent}" fill-opacity="0.3" stroke="${accent}" stroke-width="3"/>
        <circle cx="180" cy="260" r="35" fill="none" stroke="${secondary}" stroke-width="6" stroke-dasharray="12 8"/>
        <circle cx="180" cy="260" r="14" fill="${accent}"/>
      </g>`,
    'space-research': `
      <g transform="translate(755,145)">
        <circle cx="180" cy="180" r="130" fill="none" stroke="${accent}" stroke-width="2" stroke-dasharray="8 8"/>
        <ellipse cx="180" cy="180" rx="150" ry="55" transform="rotate(-25 180 180)" fill="none" stroke="${secondary}" stroke-width="3"/>
        <path d="M180 80 C205 120 205 185 195 225 H165 C155 185 155 120 180 80 Z" fill="#FFFFFF" fill-opacity="0.9"/>
        <polygon points="165,200 135,235 165,225" fill="${accent}"/>
        <polygon points="195,200 225,235 195,225" fill="${accent}"/>
        <circle cx="180" cy="145" r="14" fill="${accent}"/>
        <circle cx="70" cy="90" r="5" fill="#FFFFFF"/><circle cx="290" cy="110" r="4" fill="#FFFFFF"/><circle cx="275" cy="260" r="6" fill="${secondary}"/>
      </g>`,
    'climate-innovation': `
      <g transform="translate(755,145)">
        <circle cx="180" cy="175" r="115" fill="${accent}" fill-opacity="0.22" stroke="${accent}" stroke-width="3.5"/>
        <path d="M180 95 C235 115 245 185 180 245 C115 185 125 115 180 95 Z" fill="${secondary}" fill-opacity="0.8"/>
        <line x1="180" y1="125" x2="180" y2="245" stroke="#111827" stroke-width="4" stroke-linecap="round"/>
        <path d="M180 165 L205 145 M180 190 L155 170" stroke="#111827" stroke-width="3.5" stroke-linecap="round"/>
      </g>`,
    'preventive-health': `
      <g transform="translate(755,145)">
        <path d="M180 45 L285 88 V170 C285 240 235 288 180 318 C125 288 75 240 75 170 V88 Z" fill="${accent}" fill-opacity="0.2" stroke="${accent}" stroke-width="4"/>
        <rect x="163" y="125" width="34" height="104" rx="6" fill="${secondary}"/>
        <rect x="128" y="160" width="104" height="34" rx="6" fill="${secondary}"/>
      </g>`,
    'healthy-lifestyle': `
      <g transform="translate(755,150)">
        <circle cx="180" cy="170" r="120" fill="${accent}" fill-opacity="0.18" stroke="${accent}" stroke-width="3"/>
        <polyline points="80,175 130,175 152,120 182,225 208,145 228,175 280,175" fill="none" stroke="${secondary}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      </g>`,
    'up-heritage': `
      <g transform="translate(745,155)">
        <path d="M75 290 V165 C75 100 180 60 180 60 C180 60 285 100 285 165 V290 Z" fill="${accent}" fill-opacity="0.2" stroke="${secondary}" stroke-width="4"/>
        <path d="M125 290 V190 A55 55 0 0 1 235 190 V290 Z" fill="#0F172A" fill-opacity="0.65" stroke="${secondary}" stroke-width="3"/>
        <path d="M40 305 Q110 285 180 305 T320 305" fill="none" stroke="${accent}" stroke-width="5"/>
        <circle cx="180" cy="48" r="14" fill="${secondary}"/>
      </g>`,
    'up-entrepreneurship': `
      <g transform="translate(755,150)">
        <circle cx="155" cy="185" r="75" fill="none" stroke="${accent}" stroke-width="14" stroke-dasharray="24 14"/>
        <circle cx="155" cy="185" r="32" fill="${secondary}" fill-opacity="0.85"/>
        <circle cx="255" cy="115" r="45" fill="none" stroke="${secondary}" stroke-width="10" stroke-dasharray="16 10"/>
        <circle cx="255" cy="115" r="18" fill="${accent}"/>
      </g>`,
    'global-science': `
      <g transform="translate(755,145)" stroke="${accent}" stroke-width="3" fill="none">
        <circle cx="180" cy="175" r="115" fill="${accent}" fill-opacity="0.14"/>
        <ellipse cx="180" cy="175" rx="115" ry="44"/>
        <ellipse cx="180" cy="175" rx="44" ry="115"/>
        <circle cx="180" cy="175" r="16" fill="${secondary}" stroke="none"/>
        <circle cx="85" cy="120" r="12" fill="${secondary}" stroke="none"/>
        <circle cx="275" cy="230" r="12" fill="${secondary}" stroke="none"/>
      </g>`,
    'fallback': `
      <g transform="translate(760,150)" stroke="${accent}" stroke-width="3" fill="none">
        <rect x="70" y="75" width="220" height="190" rx="12" fill="${accent}" fill-opacity="0.16"/>
        <line x1="100" y1="120" x2="260" y2="120" stroke="${secondary}" stroke-width="6"/>
        <line x1="100" y1="155" x2="230" y2="155" stroke="#FFFFFF" stroke-width="4" stroke-opacity="0.8"/>
        <line x1="100" y1="185" x2="245" y2="185" stroke="#FFFFFF" stroke-width="4" stroke-opacity="0.6"/>
        <line x1="100" y1="215" x2="190" y2="215" stroke="#FFFFFF" stroke-width="4" stroke-opacity="0.6"/>
      </g>`,
  };

  return motifs[motifKey] || motifs.fallback;
}

function wrapHeadlineLines(text, maxCharsPerLine = 26) {
  const words = String(text || '').trim().split(/\s+/);
  const lines = [];
  let current = '';
  for (const w of words) {
    if ((current + ' ' + w).trim().length <= maxCharsPerLine) {
      current = (current + ' ' + w).trim();
    } else {
      if (current) lines.push(current);
      current = w;
      if (lines.length === 3) break;
    }
  }
  if (current && lines.length < 4) lines.push(current);
  return lines.slice(0, 4);
}

function buildIllustrationSvg({ categorySlug, motifKey, displayTitle, subtitleLabel, lang }) {
  const theme = CATEGORY_THEMES[categorySlug] || CATEGORY_THEMES.national;
  const lines = wrapHeadlineLines(displayTitle, lang === 'hi' ? 24 : 28);
  const titleTextSvg = lines
    .map(
      (line, idx) =>
        `<text x="84" y="${255 + idx * 54}" fill="#FFFFFF" font-family="Georgia, 'Noto Sans Devanagari', serif" font-size="40" font-weight="700">${escapeXml(line)}</text>`
    )
    .join('\n      ');

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675" role="img" aria-label="${escapeXml(displayTitle)}">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${theme.bgStart}"/>
      <stop offset="100%" stop-color="${theme.bgEnd}"/>
    </linearGradient>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#FFFFFF" stroke-opacity="0.05" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="1200" height="675" fill="url(#bgGrad)"/>
  <rect width="1200" height="675" fill="url(#grid)"/>
  <rect x="0" y="0" width="1200" height="8" fill="#B82025"/>
  <rect x="0" y="667" width="1200" height="8" fill="${theme.accent}"/>

  <!-- Masthead Strip -->
  <rect x="84" y="64" width="1032" height="48" rx="4" fill="#FFFFFF" fill-opacity="0.06" stroke="#FFFFFF" stroke-opacity="0.12"/>
  <text x="104" y="95" fill="#FFFFFF" font-family="Georgia, serif" font-size="20" font-weight="900" letter-spacing="2">RASTRAMANTHAN</text>
  <text x="330" y="94" fill="#CBD5E1" font-family="Arial, sans-serif" font-size="13" font-weight="700" letter-spacing="2">• EDITORIAL ILLUSTRATION</text>
  <rect x="890" y="74" width="210" height="28" rx="3" fill="${theme.accent}"/>
  <text x="995" y="93" text-anchor="middle" fill="#FFFFFF" font-family="Arial, sans-serif" font-size="12" font-weight="800" letter-spacing="1.5">${escapeXml(theme.labelEn)}</text>

  <!-- Main Headline Block -->
  <rect x="84" y="164" width="64" height="5" fill="${theme.secondary}"/>
  ${titleTextSvg}
  <text x="84" y="510" fill="#CBD5E1" font-family="Arial, 'Noto Sans Devanagari', sans-serif" font-size="19">${escapeXml(subtitleLabel)}</text>

  <!-- Footer Credit -->
  <line x1="84" y1="575" x2="660" y2="575" stroke="#FFFFFF" stroke-opacity="0.18"/>
  <text x="84" y="610" fill="#94A3B8" font-family="Arial, sans-serif" font-size="15" font-weight="600">RashtraManthan Editorial Team • Illustrative Feature Graphic (1200×675)</text>

  <!-- Topic Vector Graphic -->
  ${getMotifSvg(motifKey, theme.accent, theme.secondary)}
</svg>`;
}

function buildTeamAvatarSvg() {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400" role="img" aria-label="RashtraManthan Editorial Team">
  <rect width="400" height="400" rx="200" fill="#1A1D24"/>
  <circle cx="200" cy="200" r="184" fill="none" stroke="#B82025" stroke-width="8"/>
  <text x="200" y="218" text-anchor="middle" fill="#FFFFFF" font-family="Georgia, serif" font-size="124" font-weight="900">RM</text>
  <text x="200" y="275" text-anchor="middle" fill="#F59E0B" font-family="Arial, sans-serif" font-size="22" font-weight="700" letter-spacing="3">EDITORIAL</text>
</svg>`;
}

function ensureLocalAssetFiles(articles) {
  const uploadSubDir = path.join(__dirname, '../../uploads/sample-articles');
  if (!fs.existsSync(uploadSubDir)) {
    fs.mkdirSync(uploadSubDir, { recursive: true });
  }

  const fallbackSvg = buildIllustrationSvg({
    categorySlug: 'national',
    motifKey: 'fallback',
    displayTitle: 'RashtraManthan Editorial Desk',
    subtitleLabel: 'Informative Perspectives & Public Affairs',
    lang: 'en',
  });
  const fallbackUploadPath = path.join(uploadSubDir, 'editorial-fallback.svg');
  fs.writeFileSync(fallbackUploadPath, fallbackSvg, 'utf8');

  const publicImagesDir = path.join(__dirname, '../../../client/public/images');
  if (!fs.existsSync(publicImagesDir)) {
    fs.mkdirSync(publicImagesDir, { recursive: true });
  }
  fs.writeFileSync(path.join(publicImagesDir, 'editorial-fallback.svg'), fallbackSvg, 'utf8');

  const avatarPath = path.join(uploadSubDir, 'rastramanthan-editorial-team.svg');
  fs.writeFileSync(avatarPath, buildTeamAvatarSvg(), 'utf8');

  const assetMap = {};
  for (const item of articles) {
    const fileName = `${item.slug}.svg`;
    const fullPath = path.join(uploadSubDir, fileName);
    const svgContent = buildIllustrationSvg({
      categorySlug: item.categorySlug,
      motifKey: item.motifKey,
      displayTitle: item.graphicTitle,
      subtitleLabel: item.graphicSubtitle,
      lang: item.primaryLanguage,
    });
    fs.writeFileSync(fullPath, svgContent, 'utf8');
    assetMap[item.slug] = {
      localPath: fullPath,
      localUrl: `/uploads/sample-articles/${fileName}`,
    };
  }

  return {
    assetMap,
    avatarLocalPath: avatarPath,
    avatarLocalUrl: '/uploads/sample-articles/rastramanthan-editorial-team.svg',
    fallbackLocalUrl: '/uploads/sample-articles/editorial-fallback.svg',
  };
}

module.exports = {
  ensureLocalAssetFiles,
};
