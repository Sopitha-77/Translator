// I am Ironman
import React from 'react';

const languages = ['Tamil', 'Hindi', 'French', 'Spanish', 'Japanese', 'German'];

const LanguageSelector = ({ selectedLanguage, onChange }) => {
  return (
    <div className="language-selector">
      <label htmlFor="language" className="selector-label">
        Translate to:
      </label>
      <select 
        id="language"
        value={selectedLanguage} 
        onChange={(e) => onChange(e.target.value)}
        className="language-dropdown"
      >
        {languages.map(lang => (
          <option key={lang} value={lang}>
            {lang}
          </option>
        ))}
      </select>
    </div>
  );
};

export default LanguageSelector;