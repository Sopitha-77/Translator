// I am Ironman
import React from 'react';
import ThemeToggle from './ThemeToggle';
import SaveDraftButton from './SaveDraftButton';
import ExportButton from './ExportButton';

const Header = ({ 
  onTranslate, 
  translatedText, 
  onSaveDraft,
  showMasalaPacket,
  setShowMasalaPacket 
}) => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="header-left">
          <div className="logo">
            <span className="logo-icon">🌐</span>
            <h1 className="logo-text">Language</h1>
          </div>
        </div>
        
        <div className="header-right">
          <button 
            className="masala-tab"
            onClick={() => setShowMasalaPacket(!showMasalaPacket)}
          >
            <span className="masala-icon">🎁</span>
            <span className="masala-text">Masala Packet</span>
          </button>
          
          <SaveDraftButton onSave={onSaveDraft} />
          
          <button className="translate-btn" onClick={onTranslate}>
            <span className="btn-icon">✨</span>
            <span className="btn-text">Translate</span>
          </button>
          
          <ExportButton translatedText={translatedText} />
          
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};

export default Header;