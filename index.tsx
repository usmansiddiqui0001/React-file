import React, { useState, useEffect, useCallback, useMemo } from 'react';
import ReactDOM from 'react-dom/client';
import { GoogleGenAI } from "@google/genai";

// --- Types ---
enum Language {
  English = 'English',
  Hindi = 'Hindi',
  Bengali = 'Bengali',
  Marathi = 'Marathi',
  Telugu = 'Telugu',
  Tamil = 'Tamil',
  Gujarati = 'Gujarati',
  Urdu = 'Urdu',
  Kannada = 'Kannada',
  Odia = 'Odia',
  Bhojpuri = 'Bhojpuri',
}

// --- Utility Functions ---
const getLanguageFontClass = (language: Language): string => {
  switch (language) {
    case Language.Hindi:
    case Language.Marathi:
    case Language.Bhojpuri:
      return 'font-devanagari';
    case Language.Bengali:
      return 'font-bengali';
    case Language.Telugu:
      return 'font-telugu';
    case Language.Tamil:
      return 'font-tamil';
    case Language.Gujarati:
      return 'font-gujarati';
    case Language.Urdu:
      return 'font-urdu';
    case Language.Kannada:
      return 'font-kannada';
    case Language.Odia:
      return 'font-odia';
    default:
      return '';
  }
};

const getLanguageBcp47Code = (language: Language): string | null => {
    switch (language) {
        case Language.English:
            return 'en-US';
        case Language.Hindi:
            return 'hi-IN';
        case Language.Bengali:
            return 'bn-IN';
        case Language.Marathi:
            return 'mr-IN';
        case Language.Telugu:
            return 'te-IN';
        case Language.Tamil:
            return 'ta-IN';
        case Language.Gujarati:
            return 'gu-IN';
        case Language.Urdu:
            return 'ur-IN';
        case Language.Kannada:
            return 'kn-IN';
        case Language.Odia:
            return 'or-IN';
        case Language.Bhojpuri:
            return 'bho-IN';
        default:
            return null;
    }
};

// --- Gemini Service ---
if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const translateText = async (text: string, sourceLanguage: Language, targetLanguage: Language): Promise<string> => {
  const model = 'gemini-2.5-flash';
  const prompt = `
    You are an expert translator specializing in Indian languages for a rural, non-technical audience.
    Your task is to translate the following ${sourceLanguage} text into ${targetLanguage}.
    Use simple, common, and respectful words. Avoid slang, complex vocabulary, and overly formal language.
    The translation must be accurate and easily understandable by someone with basic literacy.
    Do not add any extra explanations, just provide the translated text.

    ${sourceLanguage} text: "${text}"

    Translation to ${targetLanguage}:
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });
    return response.text.trim();
  } catch (error) {
    console.error(`Error translating from ${sourceLanguage} to ${targetLanguage}:`, error);
    throw new Error(`Failed to get a valid translation from the AI model. Original error: ${error}`);
  }
};

// --- Icon Components ---
type IconProps = { className?: string; };

const MicIcon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line>
  </svg>
);
const StopCircleIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"></circle><rect x="9" y="9" width="6" height="6"></rect></svg>
);
const CopyIcon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
  </svg>
);
const CheckIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="20 6 9 17 4 12"></polyline></svg>
);
const Volume2Icon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
  </svg>
);
const TranslateIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M5 12h14"></path><path d="M12 5v14"></path><path d="m18 7-5-5-5 5"></path><path d="m6 17 5 5 5-5"></path><path d="M21.2 12a8.9 8.9 0 0 0-5.2-7.4"></path><path d="M2.8 12a8.9 8.9 0 0 1 5.2-7.4"></path><path d="M12 21.2a8.9 8.9 0 0 0 7.4-5.2"></path><path d="M12 2.8a8.9 8.9 0 0 1-7.4 5.2"></path></svg>
);
const SwitchIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polyline points="15 3 21 3 21 9"></polyline><polyline points="9 21 3 21 3 15"></polyline><line x1="21" y1="3" x2="3" y2="21"></line></svg>
);
const AlertTriangleIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
);

// --- UI Components ---

const Header: React.FC = () => (
  <header className="text-center">
    <div className="flex items-center justify-center gap-3">
      <TranslateIcon className="w-10 h-10 text-orange-500" />
      <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
        Sahayata <span className="text-orange-500">Translator</span>
      </h1>
    </div>
    <p className="mt-3 text-lg text-gray-600 max-w-2xl mx-auto">
      Your friendly voice and text translator for major Indian languages.
    </p>
  </header>
);

interface LanguageControlsProps {
  sourceLanguage: Language;
  targetLanguage: Language;
  onSourceChange: (language: Language) => void;
  onTargetChange: (language: Language) => void;
  onSwap: () => void;
}
const LanguageControls: React.FC<LanguageControlsProps> = ({ sourceLanguage, targetLanguage, onSourceChange, onTargetChange, onSwap }) => {
  const LANGUAGES = Object.values(Language);
  const LanguageDropdown: React.FC<{id: string; value: Language; onChange: (language: Language) => void;}> = ({ id, value, onChange }) => (
    <div className="relative w-full">
      <select id={id} value={value} onChange={(e) => onChange(e.target.value as Language)} className="w-full appearance-none bg-white border-2 border-gray-200 text-gray-700 py-3 px-4 pr-8 rounded-full leading-tight focus:outline-none focus:bg-white focus:border-orange-400 focus:ring-2 focus:ring-orange-300">
        {LANGUAGES.map((lang) => (<option key={lang} value={lang}>{lang}</option>))}
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
      </div>
    </div>
  );
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="w-full sm:w-5/12"><LanguageDropdown id="source-lang" value={sourceLanguage} onChange={onSourceChange} /></div>
      <div className="flex-shrink-0">
        <button onClick={onSwap} className="p-3 rounded-full bg-gray-100 hover:bg-orange-100 text-orange-500 hover:rotate-180 transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-orange-400" aria-label="Swap languages">
          <SwitchIcon className="w-6 h-6" />
        </button>
      </div>
      <div className="w-full sm:w-5/12"><LanguageDropdown id="target-lang" value={targetLanguage} onChange={onTargetChange} /></div>
    </div>
  );
};

interface InputAreaProps {
  text: string; language: Language; onTextChange: (text: string) => void; onMicClick: () => void; isRecording: boolean; isMicSupported: boolean;
}
const InputArea: React.FC<InputAreaProps> = ({ text, language, onTextChange, onMicClick, isRecording, isMicSupported }) => (
  <div className="relative">
    <label htmlFor="input-text" className="block text-md font-semibold text-gray-600 mb-2">{language} Input</label>
    <textarea id="input-text" value={text} onChange={(e) => onTextChange(e.target.value)} placeholder={`Type or use the mic to enter ${language} text...`} className="w-full h-36 p-4 pr-16 border-2 border-gray-200 rounded-xl bg-white focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition-shadow duration-200 shadow-sm resize-none" lang={language} dir={language === Language.Urdu ? 'rtl' : 'ltr'} />
    {isMicSupported && (
      <button onClick={onMicClick} className={`absolute top-10 right-3 p-3 rounded-full transition-colors duration-300 ${isRecording ? 'bg-red-500 text-white animate-pulse' : 'bg-gray-100 hover:bg-orange-100 text-orange-500'}`} aria-label={isRecording ? 'Stop recording' : 'Start recording'}>
        {isRecording ? <StopCircleIcon className="w-6 h-6" /> : <MicIcon className="w-6 h-6" />}
      </button>
    )}
  </div>
);

interface OutputAreaProps { text: string; language: Language; isLoading: boolean; }
const OutputArea: React.FC<OutputAreaProps> = ({ text, language, isLoading }) => {
  const [isCopied, setIsCopied] = useState(false);
  const ttsLangCode = useMemo(() => getLanguageBcp47Code(language), [language]);
  const [isTTSSupported, setIsTTSSupported] = useState(false);

  useEffect(() => {
    if (ttsLangCode && 'speechSynthesis' in window) {
      const checkVoices = () => {
        const voices = window.speechSynthesis.getVoices();
        if (voices.length > 0) setIsTTSSupported(voices.some(voice => voice.lang === ttsLangCode || voice.lang.startsWith(`${ttsLangCode.split('-')[0]}-`)));
      };
      checkVoices();
      window.speechSynthesis.onvoiceschanged = checkVoices;
      return () => { window.speechSynthesis.onvoiceschanged = null; }
    } else {
      setIsTTSSupported(false);
    }
  }, [ttsLangCode]);

  const handleCopy = () => {
    if(!text) return;
    navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleSpeak = () => {
    if (!isTTSSupported || !text) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = ttsLangCode!;
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="relative">
      <label htmlFor="output-text" className="block text-md font-semibold text-gray-600 mb-2">{language} Output</label>
      <div id="output-text" className={`w-full h-36 p-4 border-2 border-gray-200 rounded-xl bg-gray-50/80 transition-shadow duration-200 shadow-inner overflow-y-auto ${getLanguageFontClass(language)}`} dir={language === Language.Urdu ? 'rtl' : 'ltr'}>
        {isLoading ? (<div className="flex items-center justify-center h-full"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div></div>) : (<p className="text-xl whitespace-pre-wrap">{text || 'Translation will appear here...'}</p>)}
      </div>
      {!isLoading && text && (
        <div className="absolute top-10 right-3 flex flex-col gap-2">
          <button onClick={handleCopy} className="p-2 rounded-full bg-gray-100 hover:bg-green-100 text-gray-600 hover:text-green-600 transition-colors" aria-label="Copy text">
            {isCopied ? <CheckIcon className="w-5 h-5 text-green-600" /> : <CopyIcon className="w-5 h-5" />}
          </button>
          {isTTSSupported && (<button onClick={handleSpeak} className="p-2 rounded-full bg-gray-100 hover:bg-blue-100 text-gray-600 hover:text-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed" aria-label="Speak text"><Volume2Icon className="w-5 h-5" /></button>)}
        </div>
      )}
    </div>
  );
};

// --- Main App Component ---
const App: React.FC = () => {
  const [inputText, setInputText] = useState<string>("Please take this medicine after food.");
  const [translatedText, setTranslatedText] = useState<string>("");
  const [sourceLanguage, setSourceLanguage] = useState<Language>(Language.English);
  const [targetLanguage, setTargetLanguage] = useState<Language>(Language.Hindi);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState<boolean>(false);
  
  // @ts-ignore
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  
  const recognition = useMemo(() => {
    if (!SpeechRecognition) return null;
    const rec = new SpeechRecognition();
    rec.continuous = false;
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    return rec;
  }, [SpeechRecognition]);

  const handleTranslate = useCallback(async (textToTranslate: string) => {
    if (!textToTranslate.trim()) {
      setTranslatedText("");
      return;
    }
    setIsLoading(true);
    setError(null);
    setTranslatedText("");
    try {
      const result = await translateText(textToTranslate, sourceLanguage, targetLanguage);
      setTranslatedText(result);
    } catch (e: unknown) {
      console.error(e);
      setError("Translation failed. Please check your connection or try again.");
    } finally {
      setIsLoading(false);
    }
  }, [sourceLanguage, targetLanguage]);

  const handleMicClick = () => {
    if (!recognition) {
        setError("Voice recognition is not supported by your browser.");
        return;
    }
    if (isRecording) {
      recognition.stop();
    } else {
      setInputText("");
      setTranslatedText("");
      setError(null);
      recognition.lang = getLanguageBcp47Code(sourceLanguage) || 'en-US';
      recognition.start();
    }
  };
  
  const handleSwapLanguages = () => {
    setSourceLanguage(targetLanguage);
    setTargetLanguage(sourceLanguage);
    const currentInput = inputText;
    setInputText(translatedText);
    setTranslatedText(currentInput);
  };
  
  useEffect(() => {
    handleTranslate(inputText);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!recognition) return;
    recognition.onstart = () => setIsRecording(true);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInputText(transcript);
      handleTranslate(transcript);
    };
    recognition.onerror = (event: any) => setError(`Voice recognition error: ${event.error}.`);
    recognition.onend = () => setIsRecording(false);
    return () => { if (recognition) recognition.stop(); };
  }, [recognition, handleTranslate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-red-50 to-cyan-50 text-gray-800 flex flex-col items-center p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-3xl mx-auto">
        <Header />
        <main className="mt-6 bg-white/70 backdrop-blur-lg rounded-2xl shadow-xl p-6 md:p-8 space-y-6">
          <LanguageControls sourceLanguage={sourceLanguage} targetLanguage={targetLanguage} onSourceChange={(lang) => { setSourceLanguage(lang); setTranslatedText(''); }} onTargetChange={(lang) => { setTargetLanguage(lang); setTranslatedText(''); }} onSwap={handleSwapLanguages} />
          <div className="grid grid-cols-1 gap-6 items-start">
            <InputArea text={inputText} language={sourceLanguage} onTextChange={setInputText} onMicClick={handleMicClick} isRecording={isRecording} isMicSupported={!!recognition} />
            <OutputArea text={translatedText} language={targetLanguage} isLoading={isLoading} />
          </div>
          {error && (<div className="mt-4 flex items-center justify-center p-3 bg-red-100 text-red-700 rounded-lg text-center"><AlertTriangleIcon className="w-5 h-5 mr-2" /> <span className="font-medium">{error}</span></div>)}
          <div className="flex justify-center pt-4">
            <button onClick={() => handleTranslate(inputText)} disabled={isLoading || !inputText.trim()} className="px-8 py-3 bg-orange-500 text-white font-bold rounded-full shadow-lg hover:bg-orange-600 focus:outline-none focus:ring-4 focus:ring-orange-300 transition-all duration-300 ease-in-out disabled:bg-gray-400 disabled:cursor-not-allowed transform hover:scale-105">
              {isLoading ? 'Translating...' : 'Translate'}
            </button>
          </div>
        </main>
      </div>
    </div>
  );
};

// --- React DOM Render ---
const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}
const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
