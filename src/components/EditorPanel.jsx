// I am Ironman
import React from 'react';
import WordCounter from './WordCounter';

const EditorPanel = ({ 
  title, 
  text, 
  onChange, 
  placeholder, 
  readOnly = false,
  icon 
}) => {
  return (
    <div className="editor-panel">
      <div className="panel-header">
        <div className="panel-title">
          <span className="panel-icon">{icon}</span>
          <h2>{title}</h2>
        </div>
      </div>
      
      <div className="panel-content">
        <textarea
          value={text}
          onChange={(e) => onChange && onChange(e.target.value)}
          placeholder={placeholder}
          readOnly={readOnly}
          className="editor-textarea"
          spellCheck="false"
        />
      </div>
      
      <div className="panel-footer">
        <WordCounter text={text} />
      </div>
    </div>
  );
};

export default EditorPanel;