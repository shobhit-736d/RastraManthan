import React from 'react';
import { useLanguage } from '../../context/LanguageContext';

const FontSizeControls = ({ fontSize = 'normal', onChange }) => {
  const { t } = useLanguage();

  return (
    <div className="flex items-center gap-1 text-xs text-rm-muted bg-white border border-rm-border px-2 py-1 rounded">
      <span className="text-[11px] font-medium mr-1">{t('article.fontResize')}:</span>
      <button
        onClick={() => onChange('small')}
        className={`px-1.5 py-0.5 rounded text-[11px] font-bold ${
          fontSize === 'small' ? 'bg-rm-red text-white' : 'hover:bg-rm-bg text-rm-ink'
        }`}
        title="Small font"
      >
        A-
      </button>
      <button
        onClick={() => onChange('normal')}
        className={`px-1.5 py-0.5 rounded text-xs font-bold ${
          fontSize === 'normal' ? 'bg-rm-red text-white' : 'hover:bg-rm-bg text-rm-ink'
        }`}
        title="Normal font"
      >
        A
      </button>
      <button
        onClick={() => onChange('large')}
        className={`px-1.5 py-0.5 rounded text-sm font-bold ${
          fontSize === 'large' ? 'bg-rm-red text-white' : 'hover:bg-rm-bg text-rm-ink'
        }`}
        title="Large font"
      >
        A+
      </button>
    </div>
  );
};

export default FontSizeControls;

