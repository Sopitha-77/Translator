import React, { useState, useEffect } from 'react';
import './App.css';
import './index.css';

const LANGUAGES = [
  { code: "en", name: "English", flag: "🇬🇧", label: "Source — English" },
  { code: "ta", name: "Tamil", flag: "🇮🇳", label: "Target Tamil" },
  { code: "hi", name: "Hindi", flag: "🇮🇳", label: "Target Hindi" },
  { code: "fr", name: "French", flag: "🇫🇷", label: "Target French" },
  { code: "es", name: "Spanish", flag: "🇪🇸", label: "Target Spanish" },
  { code: "ja", name: "Japanese", flag: "🇯🇵", label: "Target Japanese" },
];

const translations = {
  ta: {
    "Ailaysa 2.0 — the fastest way to create, translate, and publish content across 100+ languages.": 
      "Ailaysa 2.0 — 100+ மொழிகளில் உள்ளடக்கத்தை உருவாக்க, மொழிபெயர்க்க மற்றும் வெளியிட வேகமான வழி.",
    "Whether you're a content team of one or a global enterprise, our platform adapts to your workflow. Write once, reach everywhere.": 
      "நீங்கள் ஒரு உள்ளடக்கக் குழுவாக இருந்தாலும் சரி, உலகளாவிய நிறுவனமாக இருந்தாலும் சரி — எங்கள் தளம் உங்கள் பணிப்பாய்வுக்கு ஏற்றவாறு மாறும். ஒருமுறை எழுதுங்கள், எல்லா இடங்களிலும் செல்லுங்கள்.",
    "hello": "வணக்கம்",
    "world": "உலகம்",
    "good": "நல்ல",
    "morning": "காலை",
    "friend": "நண்பர்",
    "welcome": "வரவேற்கிறோம்",
    "love": "அன்பு",
    "food": "உணவு",
  },
  hi: {
    "Ailaysa 2.0 — the fastest way to create, translate, and publish content across 100+ languages.": 
      "Ailaysa 2.0 — 100+ भाषाओं में सामग्री बनाने, अनुवाद करने और प्रकाशित करने का सबसे तेज़ तरीका।",
    "Whether you're a content team of one or a global enterprise, our platform adapts to your workflow. Write once, reach everywhere.": 
      "चाहे आप एक व्यक्ति की सामग्री टीम हों या वैश्विक उद्यम, हमारा प्लेटफ़ॉर्म आपके वर्कफ़्लो के अनुकूल हो जाता है। एक बार लिखें, हर जगह पहुँचें।",
    "hello": "नमस्ते",
    "world": "दुनिया",
    "good": "अच्छा",
    "morning": "सुबह",
    "friend": "दोस्त",
    "welcome": "स्वागत",
    "love": "प्यार",
    "food": "भोजन",
  },
  fr: {
    "Ailaysa 2.0 — the fastest way to create, translate, and publish content across 100+ languages.": 
      "Ailaysa 2.0 — le moyen le plus rapide de créer, traduire et publier du contenu dans plus de 100 langues.",
    "Whether you're a content team of one or a global enterprise, our platform adapts to your workflow. Write once, reach everywhere.": 
      "Que vous soyez une équipe de contenu d'une seule personne ou une entreprise mondiale, notre plateforme s'adapte à votre flux de travail. Écrivez une fois, atteignez partout.",
    "hello": "Bonjour",
    "world": "Monde",
    "good": "Bon",
    "morning": "Matin",
    "friend": "Ami",
    "welcome": "Bienvenue",
    "love": "Amour",
    "food": "Nourriture",
  },
  es: {
    "Ailaysa 2.0 — the fastest way to create, translate, and publish content across 100+ languages.": 
      "Ailaysa 2.0 — la forma más rápida de crear, traducir y publicar contenido en más de 100 idiomas.",
    "Whether you're a content team of one or a global enterprise, our platform adapts to your workflow. Write once, reach everywhere.": 
      "Ya sea que sea un equipo de contenido de una sola persona o una empresa global, nuestra plataforma se adapta a su flujo de trabajo. Escribe una vez, llega a todas partes.",
    "hello": "Hola",
    "world": "Mundo",
    "good": "Bueno",
    "morning": "Mañana",
    "friend": "Amigo",
    "welcome": "Bienvenido",
    "love": "Amor",
    "food": "Comida",
  },
  ja: {
    "Ailaysa 2.0 — the fastest way to create, translate, and publish content across 100+ languages.": 
      "Ailaysa 2.0 — 100以上の言語でコンテンツを作成、翻訳、公開する最速の方法。",
    "Whether you're a content team of one or a global enterprise, our platform adapts to your workflow. Write once, reach everywhere.": 
      "あなたが一人のコンテンツチームであろうと、グローバル企業であろうと、私たちのプラットフォームはあなたのワークフローに適応します。一度書けば、どこにでも届きます。",
    "hello": "こんにちは",
    "world": "世界",
    "good": "良い",
    "morning": "朝",
    "friend": "友達",
    "welcome": "ようこそ",
    "love": "愛",
    "food": "食べ物",
  },
};

const defaultSourceText = `Ailaysa 2.0 — the fastest way to create, translate, and publish content across 100+ languages.

Whether you're a content team of one or a global enterprise, our platform adapts to your workflow. Write once, reach everywhere.`;

const App = () => {
  const [sourceText, setSourceText] = useState(defaultSourceText);
  const [targetText, setTargetText] = useState("");
  const [language, setLanguage] = useState("ta");
  const [darkMode, setDarkMode] = useState(false);
  const [toast, setToast] = useState(null);
  const [activeTab, setActiveTab] = useState("en");

  useEffect(() => {
    translateText(sourceText, language);
  }, [sourceText, language]);

  useEffect(() => {
    const saved = localStorage.getItem("ailaysa_draft");
    if (saved) {
      const data = JSON.parse(saved);
      setSourceText(data.source);
      setTargetText(data.target);
      setLanguage(data.language);
      showToast("📁 Draft restored", "info");
    }
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.body.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    const savedMode = localStorage.getItem('ailaysa_darkmode') === 'true';
    setDarkMode(savedMode);
  }, []);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2500);
  };

  const translateText = (text, lang) => {
    if (!text.trim()) {
      setTargetText("");
      return;
    }

    const dictionary = translations[lang];
    if (!dictionary || lang === 'en') {
      setTargetText(lang === 'en' ? text : "Translation not available for all words");
      return;
    }

    // Try to translate full sentences first
    let translated = text;
    for (const [english, translatedText] of Object.entries(dictionary)) {
      if (text.includes(english)) {
        translated = translated.replace(new RegExp(english, 'g'), translatedText);
      }
    }
    
    // Fallback to word-by-word translation
    if (translated === text) {
      const words = text.split(/(\s+)/);
      const translatedWords = words.map((word) => {
        const cleanWord = word.toLowerCase().replace(/[^\w]/g, "");
        const translatedWord = dictionary[cleanWord];
        if (translatedWord && word.match(/[A-Za-z]/)) {
          return translatedWord;
        }
        return word;
      });
      translated = translatedWords.join("");
    }
    
    setTargetText(translated);
  };

  const saveDraft = () => {
    localStorage.setItem(
      "ailaysa_draft",
      JSON.stringify({
        source: sourceText,
        target: targetText,
        language: language,
      })
    );
    showToast("💾 Draft saved successfully", "success");
  };

  const exportTxt = () => {
    const content = `═══════════════════════════════════
   AILAYSA 2.0 - Bilingual Export
═══════════════════════════════════

📝 SOURCE (${LANGUAGES.find(l => l.code === 'en')?.name}):
${sourceText}

${'─'.repeat(50)}

🌐 TRANSLATED (${LANGUAGES.find(l => l.code === language)?.name}):
${targetText}

${'─'.repeat(50)}
Generated: ${new Date().toLocaleString()}
⚡ Ailaysa Translation Suite
`;

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ailaysa_export_${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("📄 Exported as .txt", "success");
  };

  const exportHtml = () => {
    const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Ailaysa Export</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: system-ui, -apple-system, 'Inter', sans-serif; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); min-height: 100vh; padding: 40px 20px; }
    .container { max-width: 1200px; margin: 0 auto; }
    .header { text-align: center; margin-bottom: 40px; }
    .header h1 { color: white; font-size: 2.5rem; }
    .panel { background: white; border-radius: 24px; padding: 32px; margin-bottom: 24px; }
    .panel h2 { color: #333; margin-bottom: 16px; border-left: 4px solid #f59e0b; padding-left: 16px; }
    .content { line-height: 1.6; color: #555; white-space: pre-wrap; }
    .footer { text-align: center; color: rgba(255,255,255,0.8); margin-top: 40px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header"><h1>📄 Ailaysa Export</h1></div>
    <div class="panel"><h2>📝 Source</h2><div class="content">${sourceText.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div></div>
    <div class="panel"><h2>🌐 Translation</h2><div class="content">${targetText.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div></div>
    <div class="footer"><p>⚡ Ailaysa Translation Suite</p></div>
  </div>
</body>
</html>`;
    
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ailaysa_export_${Date.now()}.html`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("🌐 Exported as HTML", "success");
  };

  const reTranslate = () => {
    translateText(sourceText, language);
    showToast("🔄 Re-translated", "info");
  };

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem('ailaysa_darkmode', newMode);
    showToast(`${newMode ? 'Dark' : 'Light'} mode`, "info");
  };

  const sourceWords = sourceText.trim().split(/\s+/).filter(w => w.length > 0).length;
  const sourceChars = sourceText.length;
  const targetWords = targetText.trim().split(/\s+/).filter(w => w.length > 0).length;
  const targetChars = targetText.length;

  const currentLang = LANGUAGES.find(l => l.code === language);
  const sourceLang = LANGUAGES.find(l => l.code === 'en');

  return (
    <div className="app">
      <div className="container">
        {/* Header */}
        <header className="header">
          <div className="logo-section">
            <div className="logo-icon">🌍</div>
            <div className="logo-text">
              <h1>Ailaysa <span className="version">2.0</span></h1>
              <p>Translate · Create · Publish</p>
            </div>
          </div>
          <div className="header-actions">
            <button className="icon-btn" onClick={toggleDarkMode} title="Toggle theme">
              {darkMode ? "☀️" : "🌙"}
            </button>
            <button className="action-btn outline" onClick={exportTxt}>Export</button>
            <button className="action-btn outline" onClick={saveDraft}>Save draft</button>
          </div>
        </header>

        {/* Language Tabs */}
        <div className="tabs">
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              className={`tab ${activeTab === lang.code ? 'active' : ''}`}
              onClick={() => {
                setActiveTab(lang.code);
                if (lang.code !== 'en') setLanguage(lang.code);
              }}
            >
              <span className="tab-flag">{lang.flag}</span>
              <span className="tab-name">{lang.name}</span>
              <span className="tab-label">{lang.label}</span>
            </button>
          ))}
        </div>

        {/* Editor Grid */}
        <div className="editor-grid">
          {/* Source Editor */}
          <div className="editor-card source">
            <div className="editor-header">
              <div className="editor-title">
                <span className="lang-badge en">EN</span>
                <span className="lang-name">{sourceLang?.name}</span>
                <span className="lang-desc">Source — {sourceLang?.name}</span>
              </div>
              <div className="stats-badge">
                <span>{sourceWords} words</span>
                <span>·</span>
                <span>{sourceChars} chars</span>
              </div>
            </div>
            <textarea
              className="editor-textarea"
              value={sourceText}
              onChange={(e) => setSourceText(e.target.value)}
              placeholder="Type your content here..."
            />
          </div>

          {/* Target Editor */}
          <div className="editor-card target">
            <div className="editor-header">
              <div className="editor-title">
                <span className="lang-badge target-lang">{language.toUpperCase()}</span>
                <span className="lang-name">{currentLang?.name}</span>
                <span className="lang-desc">{currentLang?.label}</span>
              </div>
              <div className="stats-badge">
                <span>{targetWords} words</span>
                <span>·</span>
                <span>{targetChars} chars</span>
              </div>
            </div>
            <textarea
              className="editor-textarea"
              value={targetText}
              onChange={(e) => setTargetText(e.target.value)}
              placeholder="Translation will appear here..."
            />
            <button className="retranslate-btn" onClick={reTranslate}>
              🔄 Re-translate
            </button>
          </div>
        </div>

        {/* Footer Stats */}
        <div className="footer-stats">
          <div className="stat-item">
            <span className="stat-label">Source</span>
            <span className="stat-value">{sourceWords} words · {sourceChars} chars</span>
          </div>
          <div className="stat-divider">→</div>
          <div className="stat-item">
            <span className="stat-label">Translation</span>
            <span className="stat-value">{targetWords} words · {targetChars} chars</span>
          </div>
        </div>

        {/* Toast */}
        {toast && (
          <div className={`toast toast-${toast.type}`}>
            <span>{toast.msg}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;