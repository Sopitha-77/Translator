// I am Ironman

import React from 'react';

const WordCounter = ({ text }) => {

  const safeText = text || '';

  const wordCount =
    safeText.trim() === ''
      ? 0
      : safeText.trim().split(/\s+/).length;

  const charCount = safeText.length;

  return (
    <div className="word-counter">
      <p>Words: {wordCount}</p>
      <p>Characters: {charCount}</p>
    </div>
  );
};

export default WordCounter;