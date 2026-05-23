// I am Ironman
import React, { useState } from 'react';

const SaveDraftButton = ({ onSave }) => {
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    onSave();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <button 
      className={`save-btn ${saved ? 'saved' : ''}`} 
      onClick={handleSave}
    >
      <span className="btn-icon">{saved ? '✓' : '💾'}</span>
      <span className="btn-text">{saved ? 'Saved!' : 'Save Draft'}</span>
    </button>
  );
};

export default SaveDraftButton;